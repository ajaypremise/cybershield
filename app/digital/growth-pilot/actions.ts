"use server";
import {randomUUID} from "node:crypto";
import {growthSchema,eligibility,applicationMessage,type GrowthState} from "@/lib/growth-pilot";
import {sendContactSubmission} from "@/lib/email";
import {requestContext} from "@/lib/request";
import {enforceRateLimit} from "@/lib/rate-limit";
import {auditEvent} from "@/lib/audit";
import {normalizeEmail} from "@/lib/validation";

export async function submitGrowthApplication(_previous:GrowthState,formData:FormData):Promise<GrowthState>{
 const parsed=growthSchema.safeParse(Object.fromEntries(formData));
 if(!parsed.success){
  const errors:Record<string,string>={};
  for(const issue of parsed.error.issues){const key=String(issue.path[0]);if(key!=="website")errors[key]=issue.message;}
  return {status:"invalid",errors};
 }
 const data=parsed.data;
 const eventId=randomUUID();
 const {ip}=await requestContext();
 try{
  await enforceRateLimit("growth-pilot-ip",ip,15,3600);
  await enforceRateLimit("growth-pilot-email",normalizeEmail(data.email),4,3600);
 }catch{return {status:"limited"};}
 const result=eligibility(data);
 if(result!=="qualified")return {status:result==="budget"?"ineligible-budget":"ineligible-criteria",eventId};
 try{
  await sendContactSubmission({name:data.name,email:data.email,phone:data.phone,topic:"Google Ads Growth Pilot",message:applicationMessage(data)});
 }catch{console.error("Growth pilot enquiry delivery failed");return {status:"failed"};}
 try{await auditEvent({action:"PUBLIC_CONTACT_SENT",actorRole:"SYSTEM",ipAddress:ip,targetId:"digital:growth-pilot"});}catch{console.error("Growth pilot enquiry audit unavailable");}
 return {status:"received",eventId};
}

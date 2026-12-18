"use server";
import { z } from "zod";
import { isPrinterBrand,printerServices,printerNeeds } from "@/lib/printer-services";
import {sendContactSubmission} from "@/lib/email";
import {enforceRateLimit} from "@/lib/rate-limit";
import {requestContext} from "@/lib/request";
import {auditEvent} from "@/lib/audit";
const schema=z.object({brand:z.string().refine(isPrinterBrand),name:z.string().trim().min(1).max(160),company:z.string().trim().min(2).max(160),email:z.string().trim().email().max(254),phone:z.string().trim().regex(/^[+\d ()-]{8,40}$/).refine(v=>v.replace(/\D/g,"").length>=8),postcode:z.string().trim().regex(/^\d{4}$/),need:z.enum(printerNeeds),details:z.string().trim().max(2000),consent:z.literal("on"),website:z.string().max(0)});
export async function printerCallback(data:FormData):Promise<"received"|"invalid"|"limited"|"failed">{
 const parsed=schema.safeParse(Object.fromEntries(data));
 if(!parsed.success)return "invalid";
 const v=parsed.data;
 if(!isPrinterBrand(v.brand))return "invalid";
 let ip="unknown";
 try{({ip}=await requestContext());await enforceRateLimit("public-printer-callback",ip,6,3600);await enforceRateLimit("public-printer-email",v.email.toLowerCase(),4,3600);}catch{return "limited";}
 try{await sendContactSubmission({name:v.name,email:v.email,phone:v.phone,topic:"Business printer callback request",message:"Business: "+v.company+"\nBrand: "+printerServices[v.brand].brand+"\nProject: "+v.need+"\nPostcode: "+v.postcode+"\nDetails: "+(v.details||"Not supplied")+"\nSource: /business/printers/"+v.brand});}catch{return "failed";}
 try{await auditEvent({action:"PUBLIC_CONTACT_SENT",actorRole:"SYSTEM",ipAddress:ip,targetId:"printer:"+v.brand});}catch{console.error("Printer enquiry audit unavailable");}
 return "received";
}

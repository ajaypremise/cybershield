"use server";
import {redirect} from "next/navigation";
import {z} from "zod";
import {businessService} from "@/lib/business-services";
import {contactSchema,normalizeEmail} from "@/lib/validation";
import {sendContactSubmission} from "@/lib/email";
import {requestContext} from "@/lib/request";
import {enforceRateLimit} from "@/lib/rate-limit";
import {auditEvent} from "@/lib/audit";
const schema=z.object({company:z.string().trim().min(2).max(160),name:z.string().trim().min(1).max(160),email:z.string().trim().email().max(254),phone:z.string().trim().max(40),service:z.string().max(100),details:z.string().trim().min(10).max(3300),consent:z.literal("on"),website:z.string().max(0)});
export async function businessEnquiry(formData:FormData){
 const fields=schema.safeParse(Object.fromEntries(formData));
 const statusUrl=(status:string)=>"/business/enquire?"+new URLSearchParams({status,...(fields.success&&businessService(fields.data.service)?{service:fields.data.service}:{})});
 if(!fields.success)redirect(statusUrl("invalid"));
 const data=fields.data;
 const selected=businessService(data.service);
 if(!selected&&data.service!=="general")redirect(statusUrl("invalid"));
 const parsed=contactSchema.safeParse({name:data.name,email:data.email,phone:data.phone,topic:"General Enquiry",message:"BUSINESS PROJECT ENQUIRY\nCompany: "+data.company+"\nPhone: "+(data.phone||"Not supplied")+"\nService: "+(selected?.title||"General business project")+"\nRequirements:\n"+data.details,consent:data.consent,website:data.website});
 if(!parsed.success)redirect(statusUrl("invalid"));
 const {ip}=await requestContext();
 try{await enforceRateLimit("public-contact",ip+":"+normalizeEmail(data.email),4,3600);}catch{redirect(statusUrl("limited"));}
 try{await sendContactSubmission(parsed.data);}catch{redirect(statusUrl("failed"));}
 try{await auditEvent({action:"PUBLIC_CONTACT_SENT",actorRole:"SYSTEM",ipAddress:ip,targetId:"business:"+data.service});}catch{console.error("Business enquiry audit unavailable");}
 redirect(statusUrl("received"));
}

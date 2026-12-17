"use server";
import { z } from "zod";
import { productChoices } from "@/lib/product-enquiries";
import { sendContactSubmission } from "@/lib/email";
import { enforceRateLimit } from "@/lib/rate-limit";
import { requestContext } from "@/lib/request";
import { auditEvent } from "@/lib/audit";
const productIds=productChoices.map(p=>p.id);
const schema=z.object({name:z.string().trim().min(1).max(160),email:z.string().trim().email().max(254),phone:z.string().trim().regex(/^[+\d ()-]{8,40}$/).refine(s=>s.replace(/\D/g,"").length>=8),postcode:z.string().trim().regex(/^\d{4}$/),notes:z.string().trim().max(2000),consent:z.literal("on"),website:z.string().max(0)});
const itemsSchema=z.array(z.object({id:z.string().refine(v=>productIds.some(id=>v===id)),quantity:z.number().int().min(1).max(20)})).min(1).max(productChoices.length).refine(items=>new Set(items.map(i=>i.id)).size===items.length);
export async function productEnquiryAction(data:FormData):Promise<"received"|"invalid"|"limited"|"failed">{
 const parsed=schema.safeParse(Object.fromEntries(data));
 let raw:unknown; try { raw=JSON.parse(String(data.get("items")??"")); } catch { raw=null; }
 const items=itemsSchema.safeParse(raw);
 if(!parsed.success||!items.success)return "invalid";
 const p=parsed.data;
 let ip="unknown";
 try{({ip}=await requestContext());await enforceRateLimit("public-product-enquiry",ip,6,3600);await enforceRateLimit("public-product-email",p.email.toLowerCase(),4,3600);}catch{return "limited";}
 const selections=items.data.map(i=>productChoices.find(p=>p.id===i.id)!.name+" × "+i.quantity).join("\n");
 try{await sendContactSubmission({name:p.name,email:p.email,phone:p.phone,topic:"Product quote request",message:"Requested categories:\n"+selections+"\n\nDelivery postcode: "+p.postcode+"\n\nRequirements: "+(p.notes||"Not supplied")+"\n\nCustomer requests a callback to confirm model, availability, AUD price (including applicable GST), delivery and payment options. No payment taken."});}
 catch(error){console.error("Product enquiry delivery failed",error instanceof Error?error.message:"Unknown error");return "failed";}
 try{await auditEvent({action:"PUBLIC_PRODUCT_ENQUIRY_SENT",actorRole:"SYSTEM",ipAddress:ip});}catch{console.error("Product enquiry audit unavailable");}
 return "received";
}

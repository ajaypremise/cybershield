"use server";
import {createHash} from "node:crypto";
import {redirect} from "next/navigation";
import {sendEmail,isDefiniteEmailRejection} from "@/lib/email";
import {prisma} from "@/lib/db";
import {env} from "@/lib/env";
import {validateAdminCsrf,validateAgentCsrf} from "@/lib/auth";
import {verifyPortalToken} from "@/lib/portal-token";
import {enforceRateLimit} from "@/lib/rate-limit";
import {requestContext} from "@/lib/request";
import {getCustomerMessage,isMessageKey} from "@/lib/customer-message-templates";
const route=(role:string,id?:string)=>role==="admin"&&id?`/admin/customers/${id}`:role==="admin"?"/admin/communications":"/portal";
function fail(role:string,message:string,id?:string,record?:string):never{const q=new URLSearchParams({error:message});if(role==="agent"&&record)q.set("record",record);redirect(route(role,id)+"?"+q);}
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function sendCustomerCommunication(form:FormData){
 const role=String(form.get("role")||"");
 if(role!=="admin"&&role!=="agent")throw new Error("Invalid role");
 const session=role==="admin"?await validateAdminCsrf(String(form.get("csrfToken")||"")):await validateAgentCsrf(String(form.get("csrfToken")||""));
 const id=String(form.get("customerId")||"");const record=String(form.get("recordToken")||"");
 if(role==="agent"){const token=verifyPortalToken(String(form.get("recordToken")||""),session.id,"record");if(!token||token.customerId!==id)fail(role,"Customer access expired. Find the customer again.");}
 const customer=await prisma.customer.findUnique({where:{id}});
 if(!customer)fail(role,"Customer not found.");
 if(form.get("confirmSend")!=="yes")fail(role,"Confirm the recipients and permission before sending.",id,record);
 const requestId=String(form.get("idempotencyKey")||"");
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId))fail(role,"Invalid request ID.",id,record);
 let recipients:unknown;
 try{recipients=JSON.parse(String(form.get("recipients")||"[]"));}catch{fail(role,"Invalid recipient list.",id,record);}
 const secondary=String(form.get("secondaryEmail")||"").trim().toLowerCase();
 if(secondary&&(!emailPattern.test(secondary)||secondary.length>320))fail(role,"Invalid secondary email.",id,record);
 const allowed=new Set([customer.email.toLowerCase(),...customer.secondaryEmails.map(e=>e.toLowerCase()),...(secondary?[secondary]:[])]);
 if(!Array.isArray(recipients)||recipients.length<1||recipients.length>10||recipients.some(e=>typeof e!=="string"||!emailPattern.test(e)||!allowed.has(e.toLowerCase())))fail(role,"Choose valid customer email recipients.",id,record);
 const selected=[...new Set((recipients as string[]).map(e=>e.toLowerCase()))];
 const save=form.get("saveSecondary")==="yes";
 if(save&&(!secondary||!selected.includes(secondary)))fail(role,"Select the additional email as a recipient before saving it.",id,record);
 const templateKey=String(form.get("templateKey")||"");
 if(!isMessageKey(templateKey))fail(role,"Select an approved email template.",id,record);
 const template=await getCustomerMessage(templateKey,{customerName:customer.name,customerId:customer.customerId});
 if(form.get("templateVersion")!==template.version)fail(role,"The template or customer details changed. Preview the message again.",id,record);
 const request=await requestContext();
 await enforceRateLimit("customer-communication",`${role}:${session.id}:${request.ip}`,10,3600);
 const reserved=await prisma.$transaction(async tx=>{
 await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${id+":"+templateKey}))::text AS lock_result`;
 const existing=await tx.adminAuditEvent.findFirst({where:{action:"CUSTOMER_EMAIL_REQUEST",metadata:{path:["requestId"],equals:requestId}}});
 if(existing)return false;
 const recent=await tx.adminAuditEvent.findFirst({where:{action:"CUSTOMER_EMAIL_REQUEST",targetId:id,timestamp:{gt:new Date(Date.now()-60000)},metadata:{path:["template"],equals:templateKey}}});
 if(recent)return false;
 const previous=await tx.adminAuditEvent.findFirst({where:{action:"CUSTOMER_EMAIL_REQUEST",targetId:id,metadata:{path:["template"],equals:templateKey}},orderBy:{timestamp:"desc"}});
 const prev=previous?.metadata as {requestId?:string;recipients?:string[]}|null;
 if(prev?.requestId&&prev.recipients?.length){
  const outcomes=await tx.adminAuditEvent.findMany({where:{targetId:id,action:{in:["CUSTOMER_EMAIL_ACCEPTED","CUSTOMER_EMAIL_FAILED"]},metadata:{path:["requestId"],equals:prev.requestId}}});
  const resolved=new Set(outcomes.map(x=>(x.metadata as {recipient?:string}|null)?.recipient));
  if(prev.recipients.some(r=>!resolved.has(r)))return false;
 }
 await tx.adminAuditEvent.create({data:{action:"CUSTOMER_EMAIL_REQUEST",targetId:id,actorRole:role.toUpperCase(),actorName:role==="admin"?"Administrator":"Agent",ipAddress:request.ip,metadata:{requestId,template:templateKey,version:template.version,recipients:selected,status:"ATTEMPTED"}}});
 return true;
 });
 if(!reserved)fail(role,"This email request was already submitted. Check history before trying again.",id,record);

 const accepted:string[]=[];const rejected:string[]=[];const uncertain:string[]=[];
 for(const recipient of selected){
  let providerId:string;
  try{
   providerId=await sendEmail("customer_communication",{from:env("RESEND_FROM_EMAIL"),to:recipient,subject:template.subject,html:template.html,text:template.text},"customer-message/"+requestId+"/"+createHash("sha256").update(recipient).digest("hex"));
  }catch(error){
   if(!isDefiniteEmailRejection(error)){uncertain.push(recipient);console.error("Unconfirmed provider result",{requestId,error});continue;}
   rejected.push(recipient);
   await prisma.adminAuditEvent.create({data:{action:"CUSTOMER_EMAIL_FAILED",targetId:id,actorRole:role.toUpperCase(),metadata:{requestId,recipient,template:templateKey,error:String(error).slice(0,300)}}});
   continue;
  }
  accepted.push(recipient);
  try{
   await prisma.adminAuditEvent.create({data:{action:"CUSTOMER_EMAIL_ACCEPTED",targetId:id,actorRole:role.toUpperCase(),metadata:{requestId,recipient,providerId,template:templateKey,version:template.version}}});
  }catch(error){uncertain.push(recipient);console.error("Customer email accepted but history failed",{requestId,providerId,error});}
 }
 if(save&&secondary&&accepted.includes(secondary)&&secondary!==customer.email.toLowerCase()&&!customer.secondaryEmails.map(e=>e.toLowerCase()).includes(secondary)){
 try{await prisma.customer.update({where:{id},data:{secondaryEmails:{push:secondary}}});}
 catch(error){console.error("Accepted upgrade email but secondary address could not be saved",{customerId:id,requestId,error});rejected.push("secondary-email-save");}
 }
 const msg=uncertain.length?"Some send outcomes are unknown or history updates failed. Do not resend until an administrator checks. Reference: "+requestId:rejected.length?`Accepted for ${accepted.length} recipient(s), failed for ${rejected.length}. Reference: ${requestId}. Check history before retrying.`:`Email accepted for ${accepted.length} recipient(s). Delivery not yet confirmed. Reference: ${requestId}.`;
 const destination=role==="agent"?"/portal?mode=upgrade&record="+encodeURIComponent(String(form.get("recordToken")||"")):route(role,id)+"?";
 redirect(destination+(role==="agent"?"&":"")+`${(rejected.length||uncertain.length)?"error":"success"}=${encodeURIComponent(msg)}`);
}

export async function refreshCustomerEmailStatus(form:FormData){
 const role=String(form.get("role")||"");
 if(role!=="admin"&&role!=="agent")throw new Error("Invalid role");
 const session=role==="admin"?await validateAdminCsrf(String(form.get("csrfToken")||"")):await validateAgentCsrf(String(form.get("csrfToken")||""));
 const id=String(form.get("customerId")||""),record=String(form.get("recordToken")||""),providerId=String(form.get("providerId")||"");
 if(role==="agent"&&verifyPortalToken(record,session.id,"record")?.customerId!==id)fail(role,"Customer access expired.");
 const [event,send]=await Promise.all([
  prisma.adminAuditEvent.findFirst({where:{targetId:id,action:"CUSTOMER_EMAIL_ACCEPTED",metadata:{path:["providerId"],equals:providerId}}}),
  prisma.confirmationSend.findFirst({where:{customerId:id,resendEmailId:providerId}})
 ]);
 if(!providerId||(!event&&!send))fail(role,"Email record not found.",id,record);
 const request=await requestContext();
 await enforceRateLimit("customer-email-status",session.id+":"+request.ip,30,900);
 let status:string;
 try{
  const {Resend}=await import("resend");
  const result=await new Resend(env("RESEND_API_KEY")).emails.get(providerId);
  if(result.error||!result.data)throw new Error("Provider status unavailable");
  status=result.data.last_event;
  await prisma.adminAuditEvent.create({data:{action:"CUSTOMER_EMAIL_STATUS_READ",targetId:id,actorRole:role.toUpperCase(),metadata:{providerId,status}}});
 }catch{fail(role,"Delivery status unavailable. The email has not been resent.",id,record);}
 const q=new URLSearchParams({success:"Provider status: "+status});
 if(role==="agent")q.set("record",record);
 redirect(route(role,id)+"?"+q);
}

"use server";
import { Prisma } from "@prisma/client"; import { redirect } from "next/navigation"; import { validateAgentCsrf } from "@/lib/auth"; import { auditEvent } from "@/lib/audit"; import { createAgreementDraft, issueSigningRequest } from "@/lib/agreement/service"; import { confirmationContent } from "@/lib/confirmation"; import { createCustomer, findExactCustomerMatch } from "@/lib/customer"; import { prisma } from "@/lib/db"; import { EmailDeliveryError, isDefiniteEmailRejection, sendPurchaseConfirmation } from "@/lib/email"; import { maskEmail, maskName, isExactCustomerLookup } from "@/lib/masking"; import { generateCustomerConfirmationPdf } from "@/lib/pdf"; import { createPortalToken, verifyPortalToken } from "@/lib/portal-token"; import { enforceRateLimit } from "@/lib/rate-limit"; import { requestContext } from "@/lib/request"; import { randomPublicId } from "@/lib/crypto"; import { calculateCoverageEnd, SERVICES, EMAIL_TEMPLATE_VERSION, PDF_TEMPLATE_VERSION, AGREEMENT_TEMPLATE_VERSION } from "@/lib/services"; import { exactLookupSchema, normalizeEmail, normalizePhone, adminCustomerSchema, noteSchema, portalConfirmationSchema, portalRecordActionSchema } from "@/lib/validation"; import { logInternalFailure } from "@/lib/internal-log";
function go(message:string,kind:"success"|"error"="success",record?:string,mode?:string):never{
 const query=new URLSearchParams({[kind]:message});
 if(record)query.set("record",record); if(mode)query.set("mode",mode);
 redirect("/portal?"+query.toString());
} async function context(csrf:string){const session=await validateAgentCsrf(csrf),request=await requestContext();return{session,request};}
export async function exactLookupAction(fd:FormData){
 const parsed=exactLookupSchema.safeParse(Object.fromEntries(fd));
 if(!parsed.success)go("Enter an exact customer ID, email or phone.","error");
 const {session,request}=await context(parsed.data.csrfToken);
 await enforceRateLimit("agent-exact-lookup",`${session.id}:${request.ip}`,30,900);
 const q=parsed.data.query.trim(),phone=normalizePhone(q);
 const isPhone=!q.includes("@")&&/^[+0-9() .-]+$/.test(q)&&Boolean(phone);
 if(!isExactCustomerLookup(q)&&!isPhone)go("Enter an exact customer ID, email or phone.","error");
 const customer=await prisma.customer.findFirst({where:q.includes("@")?{normalizedEmail:normalizeEmail(q)}:isPhone?{normalizedPhone:phone}:{customerId:q.toUpperCase()}});
 await auditEvent({action:"AGENT_EXACT_LOOKUP",targetId:customer?.id,actorRole:"AGENT",ipAddress:request.ip,success:Boolean(customer),metadata:{lookupType:q.includes("@")?"email":isPhone?"phone":"customer_id"}});
 if(!customer)go("No matching customer was found.","error");
 redirect("/portal?record="+encodeURIComponent(createPortalToken(customer.id,session.id,"record")));
}

export async function addCustomerAction(fd:FormData){
 const schema=adminCustomerSchema.omit({customerId:true}).refine(d=>Boolean(d.phone&&normalizePhone(d.phone)),{message:"Enter a valid phone number"});
 const parsed=schema.safeParse(Object.fromEntries(fd));
 if(!parsed.success)go(parsed.error.issues[0]?.message||"Check the customer details.","error",undefined,"new");
 const d=parsed.data,{session,request}=await context(d.csrfToken);
 await enforceRateLimit("agent-add-customer",`${session.id}:${request.ip}`,20,3600);
 let customer;
 try{
  customer=await findExactCustomerMatch(d.email,d.phone||"");
  if(!customer)customer=await createCustomer({...d,phone:d.phone||""});
 }catch(error){
  logInternalFailure("agent_add_customer",error);
  go("Customer could not be saved. Check for an existing email or phone, or ask an administrator.","error",undefined,"new");
 }
 const token=createPortalToken(customer.id,session.id,"record");
 go("Customer record ready. Verify the details before recording a purchase or sending an email.","success",token);
}
export async function createConfirmationAction(fd:FormData){const parsed=portalConfirmationSchema.safeParse(Object.fromEntries(fd));if(!parsed.success)go(parsed.error.issues[0]?.message||"Invalid confirmation details","error",String(fd.get("reuseToken")||"")||undefined,"sale");const{session,request}=await context(parsed.data.csrfToken);await enforceRateLimit("agent-confirmation",`${session.id}:${request.ip}`,20,3600);const d=parsed.data;if(fd.get("verifiedPurchase")!=="yes")go("Confirm the purchase details before sending.","error",String(fd.get("reuseToken")||"")||undefined,"sale");const verified=d.reuseToken?(verifyPortalToken(d.reuseToken,session.id,"record")||verifyPortalToken(d.reuseToken,session.id,"reuse")):null;
 if(d.reuseToken&&!verified)go("Customer access expired. Find the customer again.","error");
 let customer;
 try{customer=verified?await prisma.customer.findUnique({where:{id:verified.customerId}}):await findExactCustomerMatch(d.email,d.phone);}catch(error){logInternalFailure("purchase_customer_lookup",error);go("Customer identity could not be verified. Ask an administrator.","error");}
 if(verified&&!customer)go("Customer not found.","error");if(customer){const approved=d.reuseToken?(verifyPortalToken(d.reuseToken,session.id,"reuse")||verifyPortalToken(d.reuseToken,session.id,"record")):null;if(!approved||approved.customerId!==customer.id)redirect(`/portal?match=${encodeURIComponent(createPortalToken(customer.id,session.id,"reuse"))}&matchName=${encodeURIComponent(maskName(customer.firstName,customer.lastName))}&matchEmail=${encodeURIComponent(maskEmail(customer.email))}`);/* Keep verified customer identity unchanged on additional purchases. */}else customer=await createCustomer(d);const record=createPortalToken(customer.id,session.id,"record");const existing=await prisma.purchase.findUnique({where:{submissionKey:d.submissionKey}});if(existing)go("This confirmation was already saved. Check purchase history before sending again.","success",record);const start=new Date(`${d.coverageStartDate}T00:00:00Z`),coverageEnd=d.coverageType==="FIXED"?calculateCoverageEnd(start,Number(d.tenureValue),d.tenureUnit!):null,svc=SERVICES[d.serviceType];const saved=await prisma.$transaction(async tx=>{await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${d.submissionKey}))::text AS lock_result`;if(await tx.purchase.findUnique({where:{submissionKey:d.submissionKey}}))return null;const purchase=await tx.purchase.create({data:{customerId:customer.id,tenure:d.coverageType==="LIFETIME"?"Lifetime Coverage":`${d.tenureValue} ${d.tenureUnit?.toLowerCase()}`,salesAmount:new Prisma.Decimal(d.salesAmount),currency:d.currency,saleDate:new Date(`${d.saleDate}T00:00:00Z`),coverageStartDate:start,coverageEndDate:coverageEnd,coverageType:d.coverageType,tenureValue:d.coverageType==="FIXED"?Number(d.tenureValue):null,tenureUnit:d.coverageType==="FIXED"?d.tenureUnit:null,serviceType:d.serviceType,serviceDisplayNameSnapshot:svc.name,serviceSummarySnapshot:svc.summary,emailTemplateVersion:EMAIL_TEMPLATE_VERSION,pdfTemplateVersion:PDF_TEMPLATE_VERSION,agreementTemplateVersion:AGREEMENT_TEMPLATE_VERSION,confirmationNumber:randomPublicId("CSA-CNF",8),legacyReviewRequired:false,agentName:d.agentName,createdByAgentName:d.agentName,lastActionAgentName:d.agentName,primaryIssue:d.primaryIssue,serviceDetails:d.serviceDetails,submissionKey:d.submissionKey}});if(d.internalNotes)await tx.internalNote.create({data:{customerId:customer.id,noteText:d.internalNotes,agentName:d.agentName,source:"AGENT"}});const send=await tx.confirmationSend.create({data:{customerId:customer.id,purchaseId:purchase.id,sendType:"INITIAL",idempotencyKey:d.idempotencyKey,attemptedByAgentName:d.agentName}});return {purchase,send};});if(!saved)go("Purchase already recorded. Check history.","success",record);const {purchase,send}=saved;const content=confirmationContent({...purchase,customer});let pdf:Buffer;try{pdf=await generateCustomerConfirmationPdf(content.pdf);}catch(error){logInternalFailure("confirmation_pdf_generation",error);await prisma.confirmationSend.update({where:{id:send.id},data:{status:"FAILED",providerErrorName:"PdfGenerationError",providerErrorMessage:"PDF generation failed",completedAt:new Date()}});go("The record was saved, but its PDF could not be generated. Retry from purchase history.","error",record);}let emailId:string;try{emailId=await sendPurchaseConfirmation(customer.email,content.email,pdf,send.idempotencyKey);}catch(error){if(!isDefiniteEmailRejection(error)){logInternalFailure("confirmation_send_unknown",error);go("The purchase is saved; email outcome is unknown. Ask an administrator to check before resending.","error",record);}const f=error instanceof Error?error:new Error("Email failed");await prisma.confirmationSend.update({where:{id:send.id},data:{status:"FAILED",providerErrorName:f.name,providerErrorMessage:f.message,providerErrorStatusCode:error instanceof EmailDeliveryError?error.statusCode:undefined,completedAt:new Date()}});await prisma.purchase.update({where:{id:purchase.id},data:{status:"DELIVERY_FAILED"}});go("The purchase was saved, but email sending failed. Check history before retrying.","error",record);}try{await prisma.$transaction([prisma.confirmationSend.update({where:{id:send.id},data:{status:"SENT",resendEmailId:emailId,completedAt:new Date()}}),prisma.purchase.update({where:{id:purchase.id},data:{status:"SENT",confirmationSentAt:new Date(),resendEmailId:emailId}})]);}catch(error){logInternalFailure("confirmation_success_database_update",error);go("The email provider accepted the message, but history could not be updated. Do not resend until an administrator checks.","error",record);}await auditEvent({action:"CONFIRMATION_SENT",targetId:purchase.id,actorRole:"AGENT",actorName:d.agentName,ipAddress:request.ip,metadata:{serviceType:d.serviceType,resendEmailId:emailId}});go(`${svc.name} confirmation accepted for ${customer.customerId}. Delivery not yet confirmed.`,"success",record);}
export async function resendConfirmationAction(fd:FormData){
 const p=portalRecordActionSchema.safeParse(Object.fromEntries(fd));
 if(!p.success)go("Invalid request","error");
 const {session}=await context(p.data.csrfToken),token=verifyPortalToken(p.data.recordToken,session.id,"record");
 if(!token)go("The record access has expired.","error");
 const record=p.data.recordToken;
 const purchaseId=String(fd.get("purchaseId")||"");
 const purchase=await prisma.purchase.findFirst({where:{id:purchaseId,customerId:token.customerId},include:{customer:true}});
 if(!purchase)go("The selected purchase was not found.","error",record);
 if(purchase.legacyReviewRequired||!purchase.serviceType||!purchase.confirmationNumber||!purchase.coverageType||!purchase.coverageStartDate)go("This purchase requires administrator review before resending.","error",record);
 const customer=purchase.customer,choice=String(fd.get("recipientChoice")||"registered");
 const alternate=String(fd.get("alternateRecipient")||"").trim().toLowerCase();
 if(choice!=="registered"&&choice!=="alternate")go("Invalid recipient choice.","error",record);
 if(choice==="alternate"&&(fd.get("recipientConfirmed")!=="yes"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alternate)||alternate.length>320))go("Enter a valid alternate email and confirm permission.","error",record);
 const recipient=choice==="alternate"?alternate:customer.email;
 const send=await prisma.$transaction(async tx=>{
  await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${purchase.id}))::text AS lock_result`;
  const existing=await tx.confirmationSend.findFirst({where:{OR:[{idempotencyKey:p.data.idempotencyKey},{purchaseId:purchase.id,status:"PENDING"},{purchaseId:purchase.id,createdAt:{gt:new Date(Date.now()-60000)}}]}});
  if(existing)return null;
  return tx.confirmationSend.create({data:{customerId:customer.id,purchaseId:purchase.id,sendType:"RESEND",idempotencyKey:p.data.idempotencyKey,attemptedByAgentName:p.data.agentName}});
 });
 if(!send)go("A send is pending or was recently attempted. Check history before trying again.","error",record);
 let emailId:string;
 let started=false;
 try{
  const content=confirmationContent(purchase);
  const pdf=await generateCustomerConfirmationPdf(content.pdf);
  started=true;
  emailId=await sendPurchaseConfirmation(recipient,content.email,pdf,send.idempotencyKey);
 }catch(error){
  if(started&&!isDefiniteEmailRejection(error)){logInternalFailure("confirmation_resend_unknown",error);go("Email outcome is unknown. Ask an administrator to check before resending.","error",record);}
  const f=error instanceof Error?error:new Error("Send failed");
  await prisma.confirmationSend.update({where:{id:send.id},data:{status:"FAILED",providerErrorName:f.name,providerErrorMessage:f.message,completedAt:new Date()}});
  go("Email could not be sent. Reference: "+send.id,"error",record);
 }
 try{
  await prisma.confirmationSend.update({where:{id:send.id},data:{status:"SENT",resendEmailId:emailId,completedAt:new Date()}});
  await auditEvent({action:"CONFIRMATION_RESENT",targetId:purchase.id,actorRole:"AGENT",actorName:p.data.agentName,metadata:{recipientType:choice,recipient,providerMessageId:emailId}});
  if(choice==="alternate"&&fd.get("saveAlternateEmail")==="yes"&&alternate!==customer.email.toLowerCase()&&!customer.secondaryEmails.map(e=>e.toLowerCase()).includes(alternate))await prisma.customer.update({where:{id:customer.id},data:{secondaryEmails:{push:alternate}}});
 }catch(error){
  logInternalFailure("resend_confirmation_history",error);
  go("Email provider accepted the message but a history update failed. Do not resend until checked.","error",record);
 }
 go("Confirmation accepted by the email provider. Delivery not yet confirmed.","success",record);
}
export async function sendAgreementAction(fd:FormData){const p=portalRecordActionSchema.safeParse(Object.fromEntries(fd));if(!p.success)go("Invalid request","error");const{session}=await context(p.data.csrfToken),token=verifyPortalToken(p.data.recordToken,session.id,"record");if(!token)go("The record access has expired.","error");const purchase=await prisma.purchase.findFirst({where:{customerId:token.customerId},orderBy:{createdAt:"desc"}});if(!purchase||purchase.legacyReviewRequired)go("This sale requires administrator review.","error");let a=await prisma.agreement.findFirst({where:{purchaseId:purchase.id,status:{not:"VOID"}},orderBy:{createdAt:"desc"}});if(!a)a=await createAgreementDraft(purchase.id,p.data.agentName);const recent=await prisma.agreementSend.findFirst({where:{agreementId:a.id,createdAt:{gt:new Date(Date.now()-30000)}}});if(recent)go("An agreement email was attempted recently.","error");const send=await prisma.agreementSend.create({data:{customerId:token.customerId,agreementId:a.id,sendType:a.sentAt?"RESEND":"INITIAL",idempotencyKey:p.data.idempotencyKey,attemptedByAgentName:p.data.agentName}});try{const result=await issueSigningRequest(a.id,a.sentAt?"RESENT":"SENT",p.data.agentName);await prisma.agreementSend.update({where:{id:send.id},data:{status:"SENT",resendEmailId:result.resendEmailId,completedAt:new Date()}});}catch(error){const f=error instanceof Error?error:new Error("Send failed");await prisma.agreementSend.update({where:{id:send.id},data:{status:"FAILED",providerErrorName:f.name,providerErrorMessage:f.message,completedAt:new Date()}});go("The agreement invitation could not be sent.","error",p.data.recordToken);}go("Agreement invitation accepted by email provider.","success",p.data.recordToken);}
export async function addAgentNoteAction(fd:FormData){const p=noteSchema.safeParse(Object.fromEntries(fd));if(!p.success||!p.data.recordToken)go("Invalid note","error");const session=await validateAgentCsrf(p.data.csrfToken),token=verifyPortalToken(p.data.recordToken,session.id,"record");if(!token)go("The record access has expired.","error");await prisma.internalNote.create({data:{customerId:token.customerId,noteText:p.data.noteText,agentName:p.data.agentName,source:"AGENT"}});go("Internal note added.");}

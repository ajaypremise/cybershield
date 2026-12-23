import {getServiceHtmlOverride,renderServiceHtml} from "@/lib/service-html-overrides";
import {getPurchasePresentation} from "@/lib/purchase-template-settings";
import {SERVICES} from "@/lib/services";
import { Resend } from "resend"; import { env } from "@/lib/env"; import { PurchaseConfirmationEmail, purchaseConfirmationText, type PurchaseEmailProps } from "@/components/email/PurchaseConfirmationEmail"; import { SigningRequestEmail, signingRequestText, type SigningEmailProps } from "@/components/email/SigningRequestEmail"; import { SignedAgreementEmail } from "@/components/email/SignedAgreementEmail";
import { STAFF_EMAIL_TEMPLATES, type StaffEmailTemplateId } from "@/lib/staff-email-templates";
function client(){return new Resend(env("RESEND_API_KEY"));} type Failure={name:string;message:string;statusCode?:number};
export class EmailDeliveryError extends Error { statusCode?:number; constructor(e:Failure){super(e.message);this.name=e.name;this.statusCode=e.statusCode;} }
export function isDefiniteEmailRejection(error:unknown){return error instanceof EmailDeliveryError&&typeof error.statusCode==="number"&&error.statusCode>=400&&error.statusCode<500&&error.statusCode!==408;}
export class CompletedAgreementDeliveryError extends Error { constructor(readonly customerId:string|null,readonly internalId:string|null){super("One or more signed agreement emails could not be sent");} }
function details(error:unknown):Failure { const x=error&&typeof error==="object"?error as {name?:unknown;message?:unknown;statusCode?:unknown}:{}; return {name:typeof x.name==="string"?x.name:"ResendError",message:typeof x.message==="string"?x.message:"Email provider did not return a message ID",statusCode:typeof x.statusCode==="number"?x.statusCode:undefined}; }
export async function sendEmail(operation:string,input:Parameters<Resend["emails"]["send"]>[0], idempotencyKey?:string){try{const{data,error}=await (idempotencyKey?client().emails.send(input,{idempotencyKey}):client().emails.send(input));if(error||!data?.id){const f=details(error);console.error("Resend email send failed",{operation,error:f});throw new EmailDeliveryError(f);}console.info("Resend email sent",{operation,emailId:data.id});return data.id;}catch(error){if(error instanceof EmailDeliveryError)throw error;const f=details(error);console.error("Resend email send failed",{operation,error:f});throw new EmailDeliveryError(f);}}
export function confirmationSubject(p:PurchaseEmailProps){return `Your CyberShield ${p.serviceName} Confirmation — ${p.customerId}`;}
export async function sendPurchaseConfirmation(to:string,p:PurchaseEmailProps,pdf:Buffer,idempotencyKey?:string){const service=(Object.keys(SERVICES) as Array<keyof typeof SERVICES>).find(k=>SERVICES[k].name===p.serviceName);const presentation=service?await getPurchasePresentation(service):null;const html=service&&!presentation?await getServiceHtmlOverride(service):null;if(presentation)p={...p,intro:presentation.intro};const fields={customerName:p.customerName,customerId:p.customerId,confirmationNumber:p.confirmationNumber,serviceName:p.serviceName,address:p.address,saleDate:p.saleDate,coverageStart:p.coverageStart,coverageDuration:p.coverageDuration,amount:p.amount,agentName:p.agentName||"CyberShield Support Team"};const content=html?{html:renderServiceHtml(html,fields)}:{react:<PurchaseConfirmationEmail {...p}/>};return sendEmail("purchase_confirmation",{from:env("RESEND_FROM_EMAIL"),to,subject:confirmationSubject(p),...content,text:purchaseConfirmationText(p),attachments:[{filename:`CyberShield-${p.confirmationNumber}.pdf`,content:pdf}]},idempotencyKey);}
export function sendSigningRequest(to:string,p:SigningEmailProps){return sendEmail("agreement_invitation",{from:env("RESEND_FROM_EMAIL"),to,subject:"Action required: Review and sign your CyberShield Agreement",react:<SigningRequestEmail {...p}/>,text:signingRequestText(p)});}
export function sendContactSubmission(p:{name:string;email:string;phone?:string;customerId?:string;topic:string;message:string}){return sendEmail("public_contact",{from:env("RESEND_FROM_EMAIL"),to:env("CONTACT_RECIPIENT_EMAIL"),replyTo:p.email,subject:`CyberShield website enquiry — ${p.topic}`,text:`Name: ${p.name}\nEmail: ${p.email}\nPhone: ${p.phone||"Not supplied"}\nCustomer ID: ${p.customerId||"Not supplied"}\nTopic: ${p.topic}\n\n${p.message}`});}
export async function sendCompletedAgreement(input:{customerEmail:string;customerName:string;agreementNumber:string;pdf:Buffer}){const attachments=[{filename:`CyberShield-Agreement-${input.agreementNumber}.pdf`,content:input.pdf}];const [customer,internal]=await Promise.allSettled([sendEmail("signed_agreement_customer",{from:env("RESEND_FROM_EMAIL"),to:input.customerEmail,subject:`Your signed CyberShield Agreement — ${input.agreementNumber}`,react:<SignedAgreementEmail customerName={input.customerName} agreementNumber={input.agreementNumber}/>,text:`Your signed CyberShield Agreement ${input.agreementNumber} is attached.`,attachments}),sendEmail("signed_agreement_internal",{from:env("RESEND_FROM_EMAIL"),to:env("CYBERSHIELD_INTERNAL_EMAIL"),subject:`CyberShield Agreement Signed — ${input.agreementNumber}`,react:<SignedAgreementEmail customerName={input.customerName} agreementNumber={input.agreementNumber} internal/>,text:`Agreement ${input.agreementNumber} has been signed.`,attachments})]);const customerId=customer.status==="fulfilled"?customer.value:null,internalId=internal.status==="fulfilled"?internal.value:null;if(!customerId||!internalId)throw new CompletedAgreementDeliveryError(customerId,internalId);return{customerId,internalId};}
export function sendStaffTemplateEmail(
  to: string,
  templateId: StaffEmailTemplateId,
  name: string,
  company?: string
) {
  const template = STAFF_EMAIL_TEMPLATES[templateId];

  return sendEmail("staff_template_email", {
    from: env("RESEND_FROM_EMAIL"),
    to,
    subject: template.subject,
    text: template.body(name, company),
  });
}

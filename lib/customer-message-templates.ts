import { createHash } from "node:crypto";
import { prisma } from "@/lib/db";
import { escapeHtml, firewallPlainText, getFirewallTemplate, renderFirewallHtml } from "@/lib/firewall-template-settings";

export const MESSAGE_KEYS = ["FIREWALL_6", "SERVICE_UPDATE", "SERVICE_FOLLOWUP"] as const;
export type MessageKey = (typeof MESSAGE_KEYS)[number];
export type MessageDetails = {customerName:string; customerId:string};
export type MessagePreview = {key:MessageKey; label:string; subject:string; html:string; text:string; version:string};
export const MESSAGE_LABELS:Record<MessageKey,string> = {
 FIREWALL_6:"Firewall 6.0 review",
 SERVICE_UPDATE:"Service / upgrade discussion",
 SERVICE_FOLLOWUP:"Customer service follow-up"
};
export const DEFAULT_MESSAGES:Record<MessageKey,{subject:string;body:string}> = {
 FIREWALL_6:{subject:"CyberShield Firewall 6.0 review",body:"If you have asked about Firewall 6.0, our team can discuss whether it is available and suitable for your existing service. We can explain compatibility, costs and limitations before you decide.\n\nNo upgrade or payment has been authorised. Please reply if you would like to arrange a discussion."},
 SERVICE_UPDATE:{subject:"Your CyberShield service enquiry",body:"Thank you for your interest in discussing your CyberShield service. We can review your existing service and explain any available options, costs and compatibility before you decide.\n\nNo purchase, upgrade or change has been made. Please reply if you would like to arrange a discussion."},
 SERVICE_FOLLOWUP:{subject:"Following up on your CyberShield service",body:"We are following up on your recent enquiry or service conversation. If you need help or have questions about your existing service, please reply to this email.\n\nNo action or payment is required."}
};

export function isMessageKey(key:string):key is MessageKey {
 return (MESSAGE_KEYS as readonly string[]).includes(key);
}
export function renderMessageBody(subject:string,body:string,details:MessageDetails) {
 const name=escapeHtml(details.customerName),id=escapeHtml(details.customerId);
 const paragraphs=body.trim().split(/\n\s*\n/).map(p=>`<p style="font-size:16px;line-height:1.65;color:#334155;margin:0 0 18px">${escapeHtml(p).replace(/\n/g,"<br>")}</p>`).join("");
 const html=`<!doctype html><html lang="en-AU"><body style="margin:0;background:#f0f4f8;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f0f4f8"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;border:1px solid #dce3ec;border-radius:12px"><tr><td style="background:#0b1c35;padding:24px 28px;border-top:4px solid #39c9f6"><img src="https://www.cybershieldau.com.au/cybershield-logo.png" alt="CyberShield" width="190" style="display:block;max-width:100%"></td></tr><tr><td style="padding:28px"><h1 style="font-size:25px;color:#0b1c35;margin:0 0 24px">${escapeHtml(subject)}</h1><p style="font-size:16px;line-height:1.6;color:#334155">Dear ${name},</p>${paragraphs}<p style="font-size:16px;color:#334155">Kind regards,<br><strong>CyberShield Customer Service</strong></p><p style="padding:14px;background:#f0f4f8;color:#475569;font-size:13px">Customer ID: ${id}</p></td></tr><tr><td style="padding:22px 28px;background:#0b1c35;color:#e2e8f0;font-size:13px;line-height:1.6">CyberShield<br>info@cybershieldau.com.au<br>1800 997 002</td></tr></table></td></tr></table></body></html>`;
 return {html,text:`Dear ${details.customerName},\n\n${body}\n\nKind regards,\nCyberShield Customer Service\nCustomer ID: ${details.customerId}\ninfo@cybershieldau.com.au\n1800 997 002`};
}
export async function getPublishedMessage(key:MessageKey) {
 const event=await prisma.adminAuditEvent.findFirst({where:{action:"CUSTOMER_MESSAGE_TEMPLATE_PUBLISHED",metadata:{path:["key"],equals:key}},orderBy:{timestamp:"desc"}});
 const data=event?.metadata as {subject?:unknown;body?:unknown}|null;
 if(typeof data?.subject==="string"&&typeof data.body==="string")return {subject:data.subject,body:data.body};
 return null;
}
export async function getStructuredMessage(key:MessageKey){return await getPublishedMessage(key)||DEFAULT_MESSAGES[key];}
export async function getCustomerMessage(key:MessageKey,details:MessageDetails):Promise<MessagePreview>{
 let content:{subject:string;html:string;text:string};
 const published=await getPublishedMessage(key);
 if(key==="FIREWALL_6"&&!published){
  const t=await getFirewallTemplate();
  content={subject:t.subject,html:renderFirewallHtml(t.html,details),text:firewallPlainText(details,t.html)};
 }else{
  const t=published||DEFAULT_MESSAGES[key];
  content={subject:t.subject,...renderMessageBody(t.subject,t.body,details)};
 }
 const version=createHash("sha256").update(JSON.stringify(content)).digest("hex");
 return {key,label:MESSAGE_LABELS[key],...content,version};
}
export async function getCustomerMessagePreviews(details:MessageDetails) {
 return Promise.all(MESSAGE_KEYS.map(key=>getCustomerMessage(key,details)));
}

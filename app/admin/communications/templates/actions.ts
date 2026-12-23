"use server";
import { redirect } from "next/navigation";
import { validateAdminCsrf } from "@/lib/auth";
import { prisma } from "@/lib/db";
export async function saveServiceTemplate(form:FormData){
 await validateAdminCsrf(String(form.get("csrfToken")||""));
 const service=String(form.get("service")||"");
 const intro=String(form.get("intro")||"").trim();
 if(!["NETWORK_SECURITY","IDENTITY_IP_PROTECTOR"].includes(service)||intro.length>1500) redirect("/admin/communications/templates?error=Invalid%20template");
 await prisma.adminAuditEvent.create({data:{action:"CUSTOMER_TEMPLATE_UPDATED",actorRole:"ADMIN",metadata:{service,intro,version:new Date().toISOString()}}});
 redirect("/admin/communications/templates?success=Template%20saved");
}

export async function saveFirewallTemplate(form:FormData){
 await validateAdminCsrf(String(form.get("csrfToken")||""));
 const subject=String(form.get("subject")||"").trim(),html=String(form.get("html")||"");
 const {validateFirewallHtml}=await import("@/lib/firewall-template-settings");
 if(!subject||subject.length>180||/[\r\n]/.test(subject)||!validateFirewallHtml(html))redirect("/admin/communications/templates?error=Invalid%20Firewall%20template");
 await prisma.adminAuditEvent.create({data:{action:"FIREWALL_TEMPLATE_UPDATED",actorRole:"ADMIN",metadata:{subject,html,version:new Date().toISOString()}}});
 redirect("/admin/communications/templates?success=Firewall%20template%20saved");
}

export async function saveServiceHtml(form:FormData){
 await validateAdminCsrf(String(form.get("csrfToken")||""));
 const service=String(form.get("service")||""),html=String(form.get("html")||"");
 const {validateFirewallHtml}=await import("@/lib/firewall-template-settings");
 if(!["NETWORK_SECURITY","IDENTITY_IP_PROTECTOR"].includes(service)||!validateFirewallHtml(html))redirect("/admin/communications/templates?error=Invalid%20service%20HTML");
 await prisma.adminAuditEvent.create({data:{action:"SERVICE_HTML_UPDATED",actorRole:"ADMIN",metadata:{service,html,version:new Date().toISOString()}}});
 redirect("/admin/communications/templates?success=Service%20HTML%20saved");
}

export async function publishMessageTemplate(form:FormData){
 await validateAdminCsrf(String(form.get("csrfToken")||""));
 const key=String(form.get("key")||""),subject=String(form.get("subject")||"").trim(),body=String(form.get("body")||"").trim();
 if(!["FIREWALL_6","SERVICE_UPDATE","SERVICE_FOLLOWUP"].includes(key)||!subject||subject.length>180||/[\r\n]/.test(subject)||!body||body.length>4000||form.get("approved")!=="yes")redirect("/admin/communications/templates?error=Check%20the%20template%20and%20confirm%20approval");
 await prisma.adminAuditEvent.create({data:{action:"CUSTOMER_MESSAGE_TEMPLATE_PUBLISHED",actorRole:"ADMIN",metadata:{key,subject,body,version:new Date().toISOString()}}});
 redirect("/admin/communications/templates?success=Template%20published");
}
export async function publishPurchasePresentation(form:FormData){
 await validateAdminCsrf(String(form.get("csrfToken")||""));
 const service=String(form.get("service")||""),intro=String(form.get("intro")||"").trim();
 if(!["NETWORK_SECURITY","IDENTITY_IP_PROTECTOR"].includes(service)||intro.length>1000||form.get("approved")!=="yes")redirect("/admin/communications/templates?error=Check%20the%20confirmation%20message");
 await prisma.adminAuditEvent.create({data:{action:"PURCHASE_PRESENTATION_PUBLISHED",actorRole:"ADMIN",metadata:{service,intro}}});
 redirect("/admin/communications/templates?success=Purchase%20template%20published");
}

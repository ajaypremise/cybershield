import Link from "next/link";
import {MessageTemplateEditor} from "@/components/internal/MessageTemplateEditor";
import {getStructuredMessage,MESSAGE_LABELS} from "@/lib/customer-message-templates";
import {PurchaseTemplateEditor} from "@/components/internal/PurchaseTemplateEditor";
import {getPurchasePresentation} from "@/lib/purchase-template-settings";
import { SERVICES } from "@/lib/services";
import { requireAdmin } from "@/lib/auth";
import { InternalShell } from "@/components/internal/InternalShell";
import { adminLogoutAction } from "@/app/admin/login/actions";
import { getFirewallTemplate } from "@/lib/firewall-template-settings";
import {getServiceHtmlOverride} from "@/lib/service-html-overrides";
export default async function TemplatePage({searchParams}:{searchParams:Promise<{success?:string;error?:string}>}){
 const session=await requireAdmin();const params=await searchParams;const firewall=await getFirewallTemplate();
 const services=[{id:"NETWORK_SECURITY",name:"Network Security"},{id:"IDENTITY_IP_PROTECTOR",name:"Identity & IP Protector"}] as const;
 const overrides=await Promise.all(services.map(s=>getServiceHtmlOverride(s.id)));
 const presentations=await Promise.all(services.map(s=>getPurchasePresentation(s.id)));
 const messageKeys=["FIREWALL_6","SERVICE_UPDATE","SERVICE_FOLLOWUP"] as const; const messages=await Promise.all(messageKeys.map(getStructuredMessage));
 return <InternalShell role="Administrator" logoutAction={adminLogoutAction}>
 <Link href="/admin/communications">← Communications</Link><p className="internal-eyebrow">Administrator only</p><h1>Customer email templates</h1>
 <p className="internal-lead">Manage approved customer emails. Published changes apply only to future sends.</p>
 {params.success&&<div className="internal-alert success">{params.success}</div>}{params.error&&<div className="internal-alert error">{params.error}</div>}
 {messageKeys.map((key,i)=><MessageTemplateEditor key={key} templateKey={key} label={MESSAGE_LABELS[key]} subject={messages[i].subject} body={messages[i].body} csrfToken={session.csrfToken}/>)}
 <details className="internal-card" style={{padding:"1.5rem",marginTop:20}}><summary>Previously saved Firewall HTML (read-only)</summary><p>Publishing the visual Firewall template above supersedes the old HTML for future sends. Historical versions remain stored.</p><p>{firewall.subject} · {firewall.version}</p><iframe title="Legacy Firewall email preview" sandbox="" srcDoc={firewall.html.replaceAll("{{customerName}}","Example Customer").replaceAll("{{customerId}}","CS-2026-000042")} style={{width:"100%",height:440,border:"1px solid #dce3ec"}}/></details>
 {services.map((s,i)=><PurchaseTemplateEditor key={s.id} service={s.id} label={SERVICES[s.id].name} intro={presentations[i]?.intro||""} csrfToken={session.csrfToken} legacy={Boolean(overrides[i]&&!presentations[i])}/>)}
 </InternalShell>;
}

"use server";
import { redirect } from "next/navigation";
import { auditEvent } from "@/lib/audit";
import { sendContactSubmission } from "@/lib/email";
import { enforceRateLimit } from "@/lib/rate-limit";
import { requestContext } from "@/lib/request";
import { contactSchema, normalizeEmail } from "@/lib/validation";
import { guideSlug } from "@/lib/guide-content";
import { publishedGuide } from "@/lib/guide-store";
export async function contactAction(formData: FormData) {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  const source=guideSlug.safeParse(formData.get("guideSource"));
  const resultUrl=(status:string)=>"/contact?"+new URLSearchParams({status,...(source.success?{from:source.data}:{})}).toString();
  if (!parsed.success) redirect(resultUrl("invalid"));
  if (parsed.data.website) redirect(resultUrl("received"));
  const { ip } = await requestContext();
  await enforceRateLimit("public-contact", `${ip}:${normalizeEmail(parsed.data.email)}`, 4, 60 * 60);
  // Attribution is optional; source lookup must not prevent the normal contact form from working.
  let targetId: string | undefined;
  if(source.success){try{if(await publishedGuide(source.data))targetId="guide:"+source.data;}catch{console.error("Guide attribution unavailable");}}
  try { await sendContactSubmission(parsed.data); await auditEvent({ action: "PUBLIC_CONTACT_SENT", actorRole: "SYSTEM", ipAddress: ip, targetId }); }
  catch (error) { console.error("Contact form delivery failed", error instanceof Error ? error.message : "Unknown error"); await auditEvent({ action: "PUBLIC_CONTACT_FAILED", actorRole: "SYSTEM", ipAddress: ip, success: false }); redirect(resultUrl("failed")); }
  redirect(resultUrl("received"));
}

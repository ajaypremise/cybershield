"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { validateAdminCsrf } from "@/lib/auth";
import { guideSlug, guideSchema, checkGuide } from "@/lib/guide-content";
import { allPublishedGuides, draftGuide, publishedGuide, publishGuideSnapshot, saveGuideDraft, withdrawGuide } from "@/lib/guide-store";
function field(form: FormData, name: string) { return String(form.get(name) || "").trim(); }
function entries(form:FormData, prefix:string, count:number) {
 return Array.from({length:count},(_,i)=>({title:field(form,prefix+"Title"+i),body:field(form,prefix+"Body"+i)})).filter(x=>x.title||x.body);
}
function location(slug:string, status?:string){return "/admin/guides?"+new URLSearchParams({...(slug?{slug}:{}),...(status?{status}:{})}).toString();}
function refresh(slug:string){revalidatePath("/");revalidatePath("/guides");revalidatePath("/guides/"+slug);revalidatePath("/sitemap.xml");revalidatePath("/admin/guides");}
export async function saveDraftAction(form:FormData){
 await validateAdminCsrf(field(form,"csrfToken"));
 const slug=field(form,"slug");
 const diagram=Array.from({length:3},(_,i)=>field(form,"diagram"+i));
 const referral=field(form,"referral");
 const guide=guideSchema.safeParse({
   ...(diagram.some(Boolean)?{diagram}:{}),...(referral?{referral}:{}),
   slug,title:field(form,"title"),seoTitle:field(form,"seoTitle"),description:field(form,"description"),
   summary:field(form,"summary"),audience:field(form,"audience"),category:field(form,"category"),
   steps:entries(form,"step",8),faqs:entries(form,"faq",6),
   sources:Array.from({length:5},(_,i)=>({title:field(form,"sourceTitle"+i),url:field(form,"sourceUrl"+i)})).filter(x=>x.title||x.url)
 });
 if(!guide.success) redirect(location(guideSlug.safeParse(slug).success?slug:"","Invalid "+guide.error.issues[0].path.join(".")+": "+guide.error.issues[0].message));
 const existing=await draftGuide(slug);
 if((existing?.version||"")!==field(form,"version")) redirect(location(slug,"This page already exists or changed. Reload and review before saving."));
 // A saved draft never changes the public page.
 await saveGuideDraft(guide.data);
 refresh(slug);
 redirect(location(slug,"Draft saved"));
}
export async function publishAction(form:FormData){
 await validateAdminCsrf(field(form,"csrfToken"));
 const slug=guideSlug.safeParse(field(form,"slug"));
 if(!slug.success) redirect("/admin/guides");
 const draft=await draftGuide(slug.data);
 if(!draft||draft.version!==field(form,"version")) redirect(location(slug.data,"Draft changed. Review the latest preview."));
 if(field(form,"reviewed")!=="on") redirect(location(slug.data,"Confirm accuracy and review the sources before publishing."));
 const issues=checkGuide(draft.guide);
 const published=await allPublishedGuides();
 const normalized=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
 for(const item of published){
   if(item.guide.slug===slug.data) continue;
   if(normalized(item.guide.seoTitle)===normalized(draft.guide.seoTitle)||normalized(item.guide.title)===normalized(draft.guide.title)||normalized(item.guide.steps.map(x=>x.body).join(" "))===normalized(draft.guide.steps.map(x=>x.body).join(" "))) issues.push("A similar published page already exists. Give this guide a distinct purpose.");
 }
 if(issues.length) redirect(location(slug.data,issues[0]));
 await publishGuideSnapshot(draft.guide);
 refresh(slug.data);
 redirect(location(slug.data,"Published"));
}
export async function withdrawAction(form:FormData){
 await validateAdminCsrf(field(form,"csrfToken"));
 const slug=guideSlug.safeParse(field(form,"slug"));
 if(!slug.success) redirect("/admin/guides");
 const item=await publishedGuide(slug.data);
 if(!item||item.version!==field(form,"version")) redirect(location(slug.data,"Published page changed. Reload."));
 // Preserve the content for later restoration if it did not yet have a draft.
 const draft=await draftGuide(slug.data);
 if(!draft || draft.version===item.version) await saveGuideDraft(item.guide);
 await withdrawGuide(slug.data);
 refresh(slug.data);
 redirect(location(slug.data,"Unpublished"));
}

import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { InternalShell } from "@/components/internal/InternalShell";
import { adminLogoutAction } from "@/app/admin/login/actions";
import { allDraftSlugs, draftGuide, publishedGuide, allPublishedGuides } from "@/lib/guide-store";
import { guideSlug, checkGuide, guideCategories } from "@/lib/guide-content";
import { prisma } from "@/lib/db";
import { publishAction, saveDraftAction, withdrawAction } from "./actions";
export const metadata:Metadata={title:"Page studio",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{slug?:string;status?:string}>}){
 const session=await requireAdmin(); const params=await searchParams;
 const slug=guideSlug.safeParse(params.slug).success?params.slug!:"";
 const [slugs,published,draft,live,counts]=await Promise.all([
   allDraftSlugs(),allPublishedGuides(),slug?draftGuide(slug):null,slug?publishedGuide(slug):null,
   prisma.adminAuditEvent.groupBy({by:["targetId"],where:{action:"PUBLIC_CONTACT_SENT",targetId:{startsWith:"guide:"}},_count:{_all:true}})
 ]);
 const d=draft?.guide;
 const input=(label:string,name:string,value:string,max:number,required=true)=><label>{label}<input name={name} defaultValue={value} maxLength={max} required={required}/></label>;
 const area=(label:string,name:string,value:string,max:number,required=true)=><label>{label}<textarea name={name} defaultValue={value} maxLength={max} rows={3} required={required}/></label>;
 return <InternalShell role="Administrator" logoutAction={adminLogoutAction}>
  <p className="internal-eyebrow">Website content</p><h1>Page studio</h1>
  <p className="internal-lead">Create useful, individually indexable resource pages. Drafts are private until intentionally published. Editing a draft does not change the live version.</p>
  {params.status&&<div role="status" className="internal-alert">{params.status}</div>}
  <div className="guide-admin-grid"><section className="internal-card" style={{padding:"1.2rem"}}>
   <h2>Pages</h2><p>{published.length} published · {slugs.length} total</p>
   <Link className="internal-primary" href="/admin/guides">New page</Link>
   <ul className="guide-admin-list">{slugs.map(s=><li key={s}><Link href={"/admin/guides?slug="+s}>{s.replace(/-/g," ")}</Link><small>{published.some(p=>p.guide.slug===s)?"Published":"Draft"} · {counts.find(c=>c.targetId==="guide:"+s)?._count._all??0} sent enquiries</small></li>)}</ul>
   <Link href="/guides" target="_blank" rel="noopener noreferrer">Open public guide directory ↗</Link>
  </section>
  <section className="internal-card" style={{padding:"1.5rem"}}>
   <h2>{d?"Edit page draft":"Create a page"}</h2>
   {draft&&<p>{live?"Live version exists. Changes require a new publish.":"Not publicly available."} · <Link href={"/admin/guides/preview/"+d?.slug} target="_blank" rel="noopener noreferrer">Private preview ↗</Link>{live&&<> · <Link href={"/guides/"+d?.slug} target="_blank" rel="noopener noreferrer">View live ↗</Link></>}</p>}
   <form className="internal-form" action={saveDraftAction} key={draft?.version??slug??"new"}>
    <input type="hidden" name="csrfToken" value={session.csrfToken}/><input type="hidden" name="version" value={draft?.version??""}/>
    <label>URL slug (cannot be renamed after creation)<input name="slug" defaultValue={d?.slug??slug} maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" minLength={3} required readOnly={!!d}/></label>
    {input("Page heading","title",d?.title??"",100)}
    {input("Google title (before brand suffix)","seoTitle",d?.seoTitle??"",65)}
    {area("Search result description (70–165 characters)","description",d?.description??"",165)}
    {area("Opening summary","summary",d?.summary??"",600)}
    <label>Audience<select name="audience" defaultValue={d?.audience??"Business"}>{["Home","Business","Home and business"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Category<select name="category" defaultValue={d?.category??"Account security"}>{guideCategories.map(x=><option key={x}>{x}</option>)}</select></label>
    <h3>Practical steps (at least three)</h3>
    {Array.from({length:8},(_,i)=><details key={i} open={i<3||!!d?.steps[i]}><summary>Step {i+1}</summary>{input("Heading","stepTitle"+i,d?.steps[i]?.title??"",120,i<3)}{area("Instructions","stepBody"+i,d?.steps[i]?.body??"",1200,i<3)}</details>)}
    <h3>Frequently asked questions (at least two)</h3>
    {Array.from({length:6},(_,i)=><details key={i} open={i<2||!!d?.faqs[i]}><summary>Question {i+1}</summary>{input("Question","faqTitle"+i,d?.faqs[i]?.title??"",120,i<2)}{area("Answer","faqBody"+i,d?.faqs[i]?.body??"",1200,i<2)}</details>)}
    <h3>Optional diagram and referral</h3>{Array.from({length:3},(_,i)=>input("Diagram label "+(i+1),"diagram"+i,d?.diagram?.[i]??"",80,false))}{area("When to contact the official provider","referral",d?.referral??"",400,false)}
    <h3>Reliable references (at least one)</h3>
    {Array.from({length:5},(_,i)=><details key={i} open={i===0||!!d?.sources[i]}><summary>Source {i+1}</summary>{input("Source name","sourceTitle"+i,d?.sources[i]?.title??"",120,i===0)}<label>HTTPS source URL<input name={"sourceUrl"+i} type="url" defaultValue={d?.sources[i]?.url??""} maxLength={500} required={i===0}/></label></details>)}
    <button type="submit" className="internal-primary">Save draft</button>
   </form>
   {draft&&<div className="guide-publish"><h3>Publish the saved draft</h3>{checkGuide(draft.guide).map(issue=><p key={issue}>{issue}</p>)}<form action={publishAction} className="internal-form"><input type="hidden" name="csrfToken" value={session.csrfToken}/><input type="hidden" name="slug" value={draft.guide.slug}/><input type="hidden" name="version" value={draft.version}/><label className="guide-review"><input type="checkbox" name="reviewed" required/> I reviewed the saved page and sources; its claims and instructions are accurate and relevant to visitors.</label><button className="internal-primary" disabled={checkGuide(draft.guide).length>0}>Publish page</button></form>{live&&<form action={withdrawAction} style={{marginTop:"1rem"}}><input type="hidden" name="csrfToken" value={session.csrfToken}/><input type="hidden" name="slug" value={draft.guide.slug}/><input type="hidden" name="version" value={live.version}/><button className="internal-secondary">Unpublish (keep draft)</button></form>}</div>}
  </section></div>
 </InternalShell>;
}

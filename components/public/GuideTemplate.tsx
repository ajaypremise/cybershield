import Link from "next/link";
import { ArrowRight, BookOpen, Phone, ShieldCheck } from "lucide-react";
import { Breadcrumbs, FAQAccordion, PageHero, SectionHeading, SiteShell } from "@/components/public/SiteShell";
import type { Guide } from "@/lib/guide-content";

export function GuideTemplate({ guide, related = [], preview = false }: { guide: Guide; related?: Guide[]; preview?: boolean }) {
 const path = "/guides/" + guide.slug;
 const contact = "/contact?from=" + encodeURIComponent(guide.slug);
 return <SiteShell>
  {preview && <div className="public-wrap" style={{padding:"1rem",background:"#fef3c7",color:"#78350f"}}>Private preview — not published by this action.</div>}
  <PageHero eyebrow={guide.category + " · " + guide.audience} title={guide.title} copy={guide.summary}>
   <div className="button-row"><Link className="button-primary" href="#checklist">View checklist<ArrowRight size={17}/></Link>{!preview && <Link className="button-secondary" href={contact}>Contact CyberShield</Link>}</div>
  </PageHero>
  <Breadcrumbs items={[[ "Home", "/" ], ["Guides", "/guides"], [guide.title, path]]}/>
  <section className="public-section light-section no-top" id="checklist"><div className="public-wrap guide-grid">
    <article><SectionHeading eyebrow="Practical guidance" title="What to review"/>
     <ol className="guide-steps">{guide.steps.map((step,i)=><li key={i}><span className="guide-number">{i+1}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}</ol>
     <h2>Common questions</h2><FAQAccordion items={guide.faqs.map(item=>({question:item.title,answer:item.body}))}/>
     <h2 style={{marginTop:"2rem"}}>Further reading</h2><ul className="guide-sources">{guide.sources.map((source,i)=><li key={i}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul>
    </article>
    <aside className="contact-panel guide-aside"><ShieldCheck size={30}/><h2>Need guidance?</h2><p>CyberShield is an independent service provider. Discuss your actual needs; scope and pricing are agreed before any work.</p>{!preview && <><Link className="button-primary" href={contact}>Send an enquiry<ArrowRight size={17}/></Link><a href="tel:+61468258207"><Phone size={18}/>+61 468 258 207</a></>}<small>Never share passwords or recovery codes. This guide is information, not a device scan.</small></aside>
  </div></section>
  {related.length>0 && <section className="public-section light-section"><div className="public-wrap"><SectionHeading eyebrow="More resources" title="Related guides"/><div className="guide-cards">{related.map(item=><Link key={item.slug} href={"/guides/"+item.slug} className="feature-card"><BookOpen size={23}/><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></div></section>}
 </SiteShell>;
}

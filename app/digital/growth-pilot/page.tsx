import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import {ArrowDown,ArrowRight,ArrowUpRight,Check,CheckCircle2,ClipboardCheck,Crosshair,FileSearch,Handshake,LineChart,LockKeyhole,Phone,ShieldCheck,Target,Wallet} from "lucide-react";
import {getIndustry,industries} from "@/lib/growth-pilot";
import Application from "./Application";
import {GrowthClickTracking} from "./Tracking";
import s from "./pilot.module.css";
const canonical="/digital/growth-pilot";
const title="Google Ads Growth Pilot for Australian Businesses";
const description="Apply for 15 days of Google Ads management with zero management fees. Five selected established Australian businesses per round. Minimum A$1,500 monthly ad budget.";
export const metadata:Metadata={
 title,description,alternates:{canonical},openGraph:{title:title+" | CyberShield Digital",description,url:canonical,type:"website",siteName:"CyberShield Australia",locale:"en_AU",images:[{url:"/digital/growth-pilot/opengraph-image",width:1200,height:630,alt:"CyberShield Digital Google Ads Growth Pilot"}]},twitter:{card:"summary_large_image",title,description,images:["/digital/growth-pilot/opengraph-image"]}
};
const inclusions=[
 {icon:FileSearch,title:"Account audit",text:"Identify inefficiencies and opportunities where an existing Google Ads account is available."},
 {icon:Target,title:"Campaign setup",text:"Keyword research, campaign structure, ad creation and targeting tailored to your business."},
 {icon:Crosshair,title:"Conversion tracking",text:"Review and configure agreed tracking for calls, enquiries and relevant conversions."},
 {icon:LineChart,title:"15-day management",text:"Monitor and optimise your campaigns, then receive a performance summary."}
];
const criteria=["Established Australian business","Business owner or authorised decision-maker","Capacity to handle additional customer enquiries","Minimum A$1,500 monthly advertising budget","Ready to start within 30 days"];
const steps=[
 {icon:ClipboardCheck,title:"Apply",text:"Submit your business application."},
 {icon:Handshake,title:"Consultation",text:"Attend a short business consultation."},
 {icon:Target,title:"Launch & optimise",text:"We assess your account, then launch or optimise your campaign."},
 {icon:LineChart,title:"Review & decide",text:"Complete your 15-day pilot and decide whether to continue."}
];
const faqs=[
 ["Is the pilot genuinely free?","Yes. Management fees are waived for the 15-day pilot, including the agreed audit, setup or optimisation, tracking review and campaign management. Advertising spend is separate."],
 ["Who pays for advertising?","You pay advertising expenditure directly through your own Google Ads account. A minimum monthly advertising budget of A$1,500 is required; the actual pilot spend is agreed with you."],
 ["Can I apply if I have never used Google Ads?","Yes. Established Australian businesses can apply without an existing Google Ads account. If selected, we can help you set up your campaign."],
 ["What happens after 15 days?","We provide a performance summary and you decide whether to continue. The ongoing management fee and scope will be disclosed in writing before enrolment; there is no obligation to continue after the pilot."],
 ["Will I retain ownership of my advertising account?","Yes. You retain ownership and control of your Google Ads account and pay Google directly for advertising. We work with agreed access permissions."],
 ["Do you guarantee leads or sales?","No. Results depend on demand, competition, advertising budget, your offer, lead handling and other factors. We do not guarantee leads, sales or profitability."],
 ["Why are only five businesses selected?","We voluntarily limit each pilot round to five selected businesses so we can dedicate attention to their campaigns. Applications are assessed individually and not all are accepted."],
 ["Can I stop after the trial?","Yes. There is no lock-in contract and no obligation to continue. We will coordinate the handover or removal of our management access with you."]
];
export default async function Page({searchParams}:{searchParams:Promise<{industry?:string|string[]}>}){
 const selected=getIndustry((await searchParams).industry);
 const variant=selected?.id||"general";
 const heroImage=selected?.image||"other";
 return <div className={s.page}>
 <a className={s.skip} href="#main">Skip to content</a>
 <Script id="cybershield-gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag("js",new Date());if(!document.querySelector('script[src*="gtm.js?id=GTM-WK59F4RQ"]')){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=GTM-WK59F4RQ";document.head.appendChild(s);}`}</Script>
 <GrowthClickTracking industry={variant}/>
 <header className={s.header}><div className={s.wrap}><Link className={s.brand} href="/" aria-label="CyberShield Australia home"><Image src="/cybershield-logo.png" width={170} height={45} alt="CyberShield Australia" priority/><span>Digital</span></Link><nav aria-label="Growth pilot"><a href="#included">The pilot</a><a href="#eligibility">Eligibility</a><a href="#faq">FAQs</a></nav><a className={s.headerCall} href="tel:+61480811159" data-growth-cta="header_call"><Phone size={17}/> <span>0480 811 159</span></a></div></header>
 <main id="main">
 <section className={s.hero}><div className={s.wrap+" "+s.heroGrid}>
 <div className={s.heroText}><p className={s.kicker}><span/> CyberShield Digital / Growth Pilot</p>
 <h1 className={selected?s.industryHeadline:undefined}>{selected?<>15 Days of Google Ads Management for {selected.heading}.</>:<>15 Days of Google Ads Management.</>}<em>Zero Management Fees.</em></h1>
 <p className={s.lead}>We’re selecting five established Australian {selected?selected.heading:"businesses"} for our introductory Google Ads Growth Pilot.</p>
 {selected&&<p className={s.industryCopy}>{selected.description}</p>}
 <ul className={s.heroChecks}>{["Complimentary Google Ads audit","Free campaign setup or optimisation","15 days of dedicated campaign management","No lock-in contract"].map(item=><li key={item}><Check size={18}/>{item}</li>)}</ul>
 <div className={s.actions}><a className={s.primary} href="#apply" data-growth-cta="hero_apply">Apply for Selection<ArrowRight size={19}/></a><a className={s.secondary} href="tel:+61480811159" data-growth-cta="hero_call"><Phone size={18}/> Speak With Our Team</a></div>
 <p className={s.disclaimer}><strong>Minimum A$1,500 monthly ad budget.</strong> Advertising spend is paid separately by you.</p>
 </div>
 <div className={s.heroVisual}><Image src={"/growth-pilot/"+heroImage+".webp"} alt={selected?selected.name+" illustrative work environment":"Illustrative local Australian service business"} fill priority sizes="(max-width: 800px) 95vw, 46vw" className={s.heroPhoto}/><div className={s.visualShade}/><div className={s.visualCaption}><span>Built for established businesses</span><strong>{selected?.name||"Local services. Real growth goals."}</strong><small>Illustrative industry photography</small></div><div className={s.roundCard}><span>Introductory pilot round</span><strong>5 <small>businesses</small></strong><p>Selected applications only.</p></div></div>
 </div></section>
 <div className={s.trustBar}><div className={s.wrap}><span><ShieldCheck size={22}/> Australian registered business</span><span><Wallet size={22}/> Your ad spend, paid directly to Google</span><span><LockKeyhole size={22}/> You retain account ownership</span></div></div>
 <section className={s.section} id="included"><div className={s.wrap}><div className={s.sectionHeading}><p className={s.kicker}>The pilot</p><h2>Purposeful setup. Dedicated management.</h2><p>Four practical components designed around the services you offer and the customers you want to reach.</p></div><div className={s.cards}>{inclusions.map(({icon:Icon,title,text})=><article className={s.card} key={title}><div className={s.icon}><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section id="eligibility" className={s.band}><div className={s.wrap+" "+s.split}><div><p className={s.kicker}>Who qualifies?</p><h2>Built for businesses ready to grow.</h2><p>We want this pilot to be useful for business owners who can act on new demand. Not every application will be accepted.</p><a className={s.textLink} href="#apply" data-growth-cta="eligibility_apply">Check your eligibility <ArrowDown size={18}/></a></div><div className={s.qualification}>{criteria.map(item=><div key={item}><CheckCircle2 size={23}/><span>{item}</span></div>)}</div></div></section>
 <section className={s.section}><div className={s.wrap}><div className={s.sectionHeading}><p className={s.kicker}>How it works</p><h2>From application to a clear decision.</h2></div><ol className={s.steps}>{steps.map(({icon:Icon,title,text},i)=><li key={title}><div className={s.stepTop}><div className={s.icon}><Icon size={23}/></div><span>{String(i+1).padStart(2,"0")}</span></div><h3>{title}</h3><p>{text}</p></li>)}</ol><div className={s.note}><Check size={19}/> Your 15-day management period begins when campaign management starts—not when you apply.</div></div></section>
 <section className={s.limit}><div className={s.wrap+" "+s.limitInner}><div className={s.limitNumber}>5<span>businesses per round</span></div><div><p className={s.kicker}>A deliberately small pilot</p><h2>Dedicated attention, not a volume offer.</h2><p>We voluntarily limit each round to five selected businesses so we can give every campaign dedicated attention. We assess each application for fit before accepting it.</p><a href="#apply" className={s.textLink} data-growth-cta="limit_apply">Apply for selection <ArrowRight size={18}/></a></div></div></section>
 <section className={s.section}><div className={s.wrap}><div className={s.sectionHeading}><p className={s.kicker}>Industries</p><h2>For businesses that serve their local area.</h2><p>These are examples of industries we welcome into the pilot, not claims of previous client results.</p></div><div className={s.industryGrid}>{industries.map(x=><Link href={canonical+"?industry="+x.id} key={x.id} className={s.industryCard}><div className={s.industryPhoto}><Image src={"/growth-pilot/"+x.image+".webp"} alt={x.name+" illustrative setting"} fill sizes="(max-width: 540px) 90vw, (max-width: 850px) 45vw, 30vw"/></div><div><h3>{x.name}</h3><ArrowUpRight size={19}/></div></Link>)}</div></div></section>
 <section className={s.band}><div className={s.wrap+" "+s.split}><div><p className={s.kicker}>Clear terms. Clear ownership.</p><h2>Your account. Your decision.</h2><p>CyberShield Digital is a service of CYBERSHIELD PTY LIMITED, an Australian registered company. We work with your business on agreed scope and access.</p><div className={s.registration}><strong>CYBERSHIELD PTY LIMITED</strong><span>ABN <a href="https://abr.business.gov.au/ABN/View?abn=67672789409" target="_blank" rel="noopener noreferrer">67 672 789 409 <ArrowUpRight size={13}/></a> · ACN 672 789 409</span><span>Registered office locality: Wollstonecraft NSW 2065</span><Link href="/contact">View business contact details <ArrowUpRight size={14}/></Link></div></div><div className={s.qualification}>{["You retain ownership and control of your Google Ads account.","Advertising payments go directly through your account.","Management fees are waived for 15 days; ad spend is separate.","Ongoing management fees and scope are disclosed before enrolment.","No obligation to continue and no lock-in contract.","No guaranteed leads, sales or profitability."].map(item=><div key={item}><CheckCircle2 size={22}/><span>{item}</span></div>)}</div></div></section>
 <section className={s.section+" "+s.applySection} id="apply"><div className={s.wrap+" "+s.applyGrid}><div className={s.applyIntro}><p className={s.kicker}>Applications</p><h2>Let’s find out if your business is a fit.</h2><p>Complete the form and we’ll review your application. Selection is not automatic, and you do not need to make a payment to apply.</p><div className={s.applyFacts}><div><strong>A$1,500+</strong><span>Minimum monthly ad budget</span></div><div><strong>15 days</strong><span>Zero management fees</span></div></div><a href="tel:+61480811159" className={s.secondary} data-growth-cta="application_call"><Phone size={18}/> 0480 811 159</a></div><Application industry={selected?.id}/></div></section>
 <section id="faq" className={s.band}><div className={s.wrap+" "+s.faqGrid}><div><p className={s.kicker}>Questions?</p><h2>Know exactly what to expect.</h2><p>Speak with our team if you have a question about eligibility or the pilot terms.</p><a className={s.textLink} href="tel:+61480811159" data-growth-cta="faq_call">Speak with our team <ArrowRight size={18}/></a></div><div className={s.faq}>{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
 </main>
 <footer className={s.footer}><div className={s.wrap}><div><Link className={s.brand} href="/"><Image src="/cybershield-logo.png" width={155} height={40} alt="CyberShield Australia"/><span>Digital</span></Link><p>CYBERSHIELD PTY LIMITED<br/>ABN 67 672 789 409 · ACN 672 789 409</p><p>Melbourne contact: 121 Collins St, Melbourne VIC 3000<br/>Registered office locality: Wollstonecraft NSW 2065</p></div><div><a href="tel:+61480811159" data-growth-cta="footer_call">0480 811 159</a><a href="mailto:info@cybershieldau.com.au">info@cybershieldau.com.au</a><Link href="/privacy">Privacy policy</Link><Link href="/terms">Website terms</Link><Link href="/business">CyberShield business services</Link></div></div></footer>
 <div className={s.mobileBar}><a href="tel:+61480811159" className={s.secondary} data-growth-cta="mobile_call"><Phone size={17}/> Call</a><a href="#apply" className={s.primary} data-growth-cta="mobile_apply">Apply for Selection <ArrowRight size={17}/></a></div>
 </div>;
}

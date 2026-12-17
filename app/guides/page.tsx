import { Breadcrumbs, PageHero, SiteShell, SectionHeading } from "@/components/public/SiteShell";
import { GuideDirectory } from "@/components/public/GuideDirectory";
import { GuidePicker } from "@/components/public/GuidePicker";
import { groupGuides } from "@/lib/guide-groups";
import { allPublishedGuides } from "@/lib/guide-store";
import { publicMetadata } from "@/lib/public-metadata";
export const dynamic="force-dynamic";
export const metadata=publicMetadata("IT and Cybersecurity Help Centre","Browse practical guides and interactive checklists for Wi-Fi, computers, printers, streaming, network security and online privacy.","/guides");
export default async function Page(){const guides=(await allPublishedGuides()).map(item=>item.guide);return <SiteShell><PageHero eyebrow="CyberShield help centre" title="Technology guides and checklists" copy="Plain-English resources to help you understand your devices, accounts and security settings. Choose a topic and follow its practical steps."/><Breadcrumbs items={[["Home","/"],["Guides","/guides"]]}/><section className="public-section cs-light no-top"><div className="public-wrap"><GuidePicker directory={groupGuides(guides).map(({group,guides})=>({group,guides:guides.map(({slug,title})=>({slug,title}))}))}/></div></section><section className="public-section cs-soft"><div className="public-wrap"><SectionHeading eyebrow="All guides" title="Browse by topic"/><GuideDirectory guides={guides}/></div></section></SiteShell>;}

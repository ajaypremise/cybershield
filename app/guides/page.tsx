import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Breadcrumbs, PageHero, SiteShell } from "@/components/public/SiteShell";
import { allPublishedGuides } from "@/lib/guide-store";
import { publicMetadata } from "@/lib/public-metadata";
export const dynamic = "force-dynamic";
export const metadata = publicMetadata("Cybersecurity Guides & Checklists","Browse practical cybersecurity guides and checklists for Australian homes and businesses.","/guides");
export default async function Page(){const guides=await allPublishedGuides();return <SiteShell><PageHero eyebrow="CyberShield resources" title="Cybersecurity guides and checklists" copy="Plain-English resources to help you understand security settings, accounts and devices."/><Breadcrumbs items={[[ "Home", "/" ],["Guides","/guides"]]}/><section className="public-section light-section no-top"><div className="public-wrap guide-cards">{guides.map(({guide})=><Link href={"/guides/"+guide.slug} key={guide.slug} className="feature-card"><BookOpen size={26}/><p className="eyebrow">{guide.category}</p><h2>{guide.title}</h2><p>{guide.description}</p></Link>)}{guides.length===0&&<p>No guides are published yet.</p>}</div></section></SiteShell>;}

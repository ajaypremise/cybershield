import Link from "next/link";
import { ArrowRight, Wifi, Monitor, Printer, Tv, ShieldCheck, LockKeyhole } from "lucide-react";
import { groupGuides, type GuideGroup } from "@/lib/guide-groups";
import type { Guide } from "@/lib/guide-content";
const icons:Record<GuideGroup,typeof Wifi>={"Wi-Fi & Internet":Wifi,"Computers & Devices":Monitor,"Printers":Printer,"Smart TV & Streaming":Tv,"Network security":ShieldCheck,"Accounts & Privacy":LockKeyhole};
export function GuideDirectory({guides}:{guides:Guide[]}){
 const directory=groupGuides(guides);
 return <div className="cs-directory">{directory.map(({group,guides})=>{const Icon=icons[group];return <section className="cs-directory-card" key={group}><div className="cs-directory-heading"><span className="cs-icon"><Icon size={22}/></span><h3>{group}</h3></div><ul>{guides.map(guide=><li key={guide.slug}><Link href={"/guides/"+guide.slug}>{guide.title}<ArrowRight size={16} aria-hidden/></Link></li>)}</ul></section>})}{directory.length===0&&<p>Our guides are temporarily unavailable. <Link href="/contact">Contact us</Link> if you need information.</p>}</div>;
}

import type {ReactNode} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,Phone} from "lucide-react";
import s from "./digital.module.css";

type NavItem={label:string;href:string};
type Cta={label:string;href:string;tracking?:string};
type ShellProps={children:ReactNode;beforeHeader?:ReactNode;navLabel?:string;nav?:NavItem[];mobileApply?:Cta;tracking?:{headerCall?:string;footerCall?:string;mobileCall?:string}};
export function DigitalShell({children,beforeHeader,navLabel="Digital services",nav=[],mobileApply,tracking}:ShellProps){
 return <>
 <a className={s.skip} href="#main">Skip to content</a>
 {beforeHeader}
  <header className={s.header}><div className={s.wrap}><Link className={s.brand} href="/" aria-label="CyberShield Australia home"><Image src="/cybershield-logo.png" width={170} height={45} alt="CyberShield Australia" priority/><span>Digital</span></Link><nav aria-label={navLabel}>{nav.map(item=><a key={item.href} href={item.href}>{item.label}</a>)}</nav><a className={s.headerCall} href="tel:+61480811159" data-growth-cta={tracking?.headerCall}><Phone size={17}/> <span>0480 811 159</span></a></div></header>
 <main id="main">{children}</main>
  <footer className={s.footer}><div className={s.wrap}><div><Link className={s.brand} href="/"><Image src="/cybershield-logo.png" width={155} height={40} alt="CyberShield Australia"/><span>Digital</span></Link><p>CYBERSHIELD PTY LIMITED<br/>ABN 67 672 789 409 · ACN 672 789 409</p><p>Melbourne contact: 121 Collins St, Melbourne VIC 3000<br/>Registered office locality: Wollstonecraft NSW 2065</p></div><div><a href="tel:+61480811159" data-growth-cta={tracking?.footerCall}>0480 811 159</a><a href="mailto:info@cybershieldau.com.au">info@cybershieldau.com.au</a><Link href="/privacy">Privacy policy</Link><Link href="/terms">Website terms</Link><Link href="/business">CyberShield business services</Link></div></div></footer>
 {mobileApply&&<div className={s.mobileBar}><a href="tel:+61480811159" className={s.secondary} data-growth-cta={tracking?.mobileCall}><Phone size={17}/> Call</a><a href={mobileApply.href} className={s.primary} data-growth-cta={mobileApply.tracking}>{mobileApply.label}  <ArrowRight size={17}/></a></div>}
 </>;
}

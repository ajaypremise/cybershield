"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Wifi, Monitor, Printer, Tv, ShieldCheck, LockKeyhole } from "lucide-react";
import type { GuideGroup } from "@/lib/guide-groups";
type Group={group:GuideGroup;guides:{slug:string;title:string}[]};
const icons:Record<GuideGroup,typeof Wifi>={"Wi-Fi & Internet":Wifi,"Computers & Devices":Monitor,"Printers":Printer,"Smart TV & Streaming":Tv,"Network security":ShieldCheck,"Accounts & Privacy":LockKeyhole};
export function GuidePicker({directory}:{directory:Group[]}){
 const [selected,setSelected]=useState<GuideGroup|null>(null);
 const current=directory.find(item=>item.group===selected);
 return <div className="cs-picker"><div className="cs-picker-grid">{directory.map(({group})=>{const Icon=icons[group];return <button type="button" key={group} aria-pressed={selected===group} aria-controls="cs-picker-options" onClick={()=>setSelected(group)}><span className="cs-icon"><Icon size={24}/></span><strong>{group}</strong><ArrowRight size={16} aria-hidden/></button>})}</div><div id="cs-picker-options" aria-live="polite">{current&&<div className="cs-picker-options"><h3>{current.group}: choose your topic</h3><div>{current.guides.map(guide=><Link key={guide.slug} href={"/guides/"+guide.slug}>{guide.title}<ArrowRight size={16}/></Link>)}</div></div>}</div></div>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { guideSlug } from "@/lib/guide-content";
import { allPublishedGuides, publishedGuide } from "@/lib/guide-store";
import { guideGroup } from "@/lib/guide-groups";
import { publicMetadata } from "@/lib/public-metadata";
import { GuideTemplate } from "@/components/public/GuideTemplate";
export const dynamic = "force-dynamic";
const lookup = cache(async (slug: string) => guideSlug.safeParse(slug).success ? publishedGuide(slug) : null);
type Props = { params: Promise<{slug:string}> };
export async function generateMetadata({params}:Props):Promise<Metadata> {
 const {slug}=await params; const item=await lookup(slug);
 if (!item) return {title:"Guide not found",robots:{index:false,follow:false}};
 return publicMetadata(item.guide.seoTitle,item.guide.description,"/guides/"+slug);
}
export default async function Page({params}:Props){
 const {slug}=await params; const item=await lookup(slug); if(!item) notFound();
 const related=(await allPublishedGuides()).filter(x=>x.guide.slug!==slug).sort((a,b)=>Number(guideGroup(b.guide.category)===guideGroup(item.guide.category))-Number(guideGroup(a.guide.category)===guideGroup(item.guide.category))).slice(0,3).map(x=>x.guide);
 const url="https://www.cybershieldau.com.au/guides/"+slug;
 const structured={"@context":"https://schema.org","@type":"WebPage","@id":url+"#webpage",url,name:item.guide.title,description:item.guide.description,inLanguage:"en-AU",dateModified:item.updatedAt.toISOString(),isPartOf:{"@id":"https://www.cybershieldau.com.au/#website"},publisher:{"@id":"https://www.cybershieldau.com.au/#organization"}};
 return <><GuideTemplate guide={item.guide} related={related}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/></>;
}

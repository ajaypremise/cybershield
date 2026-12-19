import { businessServices } from "@/lib/business-services";
import type { MetadataRoute } from "next";
import { allPublishedGuides } from "@/lib/guide-store";
export const dynamic="force-dynamic";
const origin="https://www.cybershieldau.com.au";
const paths=["/","/business","/digital/growth-pilot","/business/printers/hp","/business/printers/canon",...businessServices.map(s=>"/business/"+s.slug),"/services","/services/network-security","/services/identity-ip-protector","/how-it-works","/about","/contact","/privacy","/terms","/service-terms","/guides","/products"];
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const fixed:MetadataRoute.Sitemap=paths.map(path=>({url:origin+path}));
 try { const guides=await allPublishedGuides();return [...fixed,...guides.map(item=>({url:origin+"/guides/"+item.guide.slug,lastModified:item.updatedAt}))]; }
 catch(error){console.error("Unable to load guide sitemap entries",error instanceof Error?error.message:"Unknown error");return fixed;}
}

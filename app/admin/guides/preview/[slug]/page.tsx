import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { draftGuide } from "@/lib/guide-store";
import { guideSlug } from "@/lib/guide-content";
import { GuideTemplate } from "@/components/public/GuideTemplate";
export const metadata:Metadata={title:"Private page preview",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string}>}){await requireAdmin();const {slug}=await params;if(!guideSlug.safeParse(slug).success)notFound();const item=await draftGuide(slug);if(!item)notFound();return <GuideTemplate guide={item.guide} preview/>;}

import {prisma} from "@/lib/db";
import type {ServiceType} from "@prisma/client";
export async function getPurchasePresentation(service:ServiceType){
 const event=await prisma.adminAuditEvent.findFirst({where:{action:"PURCHASE_PRESENTATION_PUBLISHED",metadata:{path:["service"],equals:service}},orderBy:{timestamp:"desc"}});
 const value=event?.metadata as {intro?:unknown}|null;
 return typeof value?.intro==="string"?{intro:value.intro}:null;
}

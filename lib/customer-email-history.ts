import {prisma} from "@/lib/db";

export type HistoryRow={id:string;kind:string;recipient:string;status:string;providerId?:string;date:string};
export async function getCustomerEmailHistory(customerId:string):Promise<HistoryRow[]>{
 const [events,sends]=await Promise.all([
  prisma.adminAuditEvent.findMany({where:{targetId:customerId,action:{in:["CUSTOMER_EMAIL_REQUEST","CUSTOMER_EMAIL_ACCEPTED","CUSTOMER_EMAIL_FAILED","CUSTOMER_EMAIL_STATUS_READ"]}},orderBy:{timestamp:"desc"},take:200}),
  prisma.confirmationSend.findMany({where:{customerId},include:{purchase:true},orderBy:{createdAt:"desc"},take:50})
 ]);
 const rows:HistoryRow[]=[];
 const states=new Map<string,string>();
 const finished=new Set<string>();
 for(const e of events){
  const m=e.metadata as {requestId?:string;recipient?:string;providerId?:string;template?:string;status?:string}|null;
  if(e.action==="CUSTOMER_EMAIL_STATUS_READ"&&m?.providerId&&m.status&&!states.has(m.providerId))states.set(m.providerId,m.status);
  if(e.action==="CUSTOMER_EMAIL_ACCEPTED"||e.action==="CUSTOMER_EMAIL_FAILED"){
   if(m?.requestId&&m.recipient)finished.add(m.requestId+":"+m.recipient);
   rows.push({id:e.id,kind:m?.template||"Customer message",recipient:m?.recipient||"Recorded recipient",status:e.action==="CUSTOMER_EMAIL_ACCEPTED"?"Accepted by provider":"Failed – check before retrying",providerId:m?.providerId,date:e.timestamp.toISOString()});
  }
 }
 for(const e of events){
  if(e.action!=="CUSTOMER_EMAIL_REQUEST")continue;
  const m=e.metadata as {requestId?:string;recipients?:string[];template?:string}|null;
  for(const recipient of m?.recipients||[]){
   if(finished.has(m?.requestId+":"+recipient))continue;
   rows.push({id:e.id+":"+recipient,kind:m?.template||"Customer message",recipient,status:"Pending / outcome unknown",date:e.timestamp.toISOString()});
  }
 }
 for(const s of sends)rows.push({id:s.id,kind:(s.purchase.serviceDisplayNameSnapshot||"Purchase confirmation"),recipient:"Purchase recipient",status:s.status==="SENT"?"Accepted by provider":s.status==="FAILED"?"Failed – check before retrying":"Pending / outcome unknown",providerId:s.resendEmailId||undefined,date:s.createdAt.toISOString()});
 return rows.map(r=>({...r,status:r.providerId?states.get(r.providerId)||r.status:r.status})).sort((a,b)=>b.date.localeCompare(a.date));
}

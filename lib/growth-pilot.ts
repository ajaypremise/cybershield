import {z} from "zod";

export const industries = [
 {id:"epoxy",name:"Epoxy flooring",heading:"epoxy flooring businesses",image:"epoxy",description:"Reach people researching new garage floors, coatings and specialist finishes."},
 {id:"garage-doors",name:"Garage door installation",heading:"garage door businesses",image:"garage-doors",description:"Reach local property owners looking for garage door installations and replacements."},
 {id:"roofing",name:"Roofing",heading:"roofing businesses",image:"roofing",description:"Reach property owners researching roofing projects and roof replacements."},
 {id:"concrete",name:"Concrete resurfacing",heading:"concrete resurfacing businesses",image:"concrete",description:"Reach customers considering resurfacing and decorative concrete projects."},
 {id:"home-improvement",name:"Home improvement",heading:"home improvement businesses",image:"home-improvement",description:"Reach local customers researching improvements and renovation projects."},
 {id:"other",name:"Other local service businesses",heading:"local service businesses",image:"other",description:"Reach customers searching for services in your local area."}
] as const;
export type Industry = (typeof industries)[number];
export function getIndustry(value:unknown):Industry|undefined {
 return typeof value==="string" ? industries.find(item=>item.id===value) : undefined;
}
export const budgets=[
 {id:"below",label:"Below A$1,500"},
 {id:"1500-3000",label:"A$1,500–A$3,000"},
 {id:"3000-5000",label:"A$3,000–A$5,000"},
 {id:"5000+",label:"Above A$5,000"}
] as const;
const yesNo=z.enum(["yes","no"]);
const short=(max:number)=>z.string().trim().min(1).max(max);
export const growthSchema=z.object({
 name:short(160),company:short(160),
 businessWebsite:z.string().trim().max(300).refine(value=>{if(!value)return true;try{const url=new URL(/^https?:\/\//i.test(value)?value:"https://"+value);return ["http:","https:"].includes(url.protocol)&&url.hostname.includes(".")&&!url.username&&!url.password;}catch{return false;}},"Enter a valid website address"),
 email:z.string().trim().email().max(254),
 phone:z.string().trim().max(40).refine(value=>/^(?:\+61|61|0)[23478]\d{8}$/.test(value.replace(/[\s().-]/g,"")),"Enter a valid Australian phone number"),
 industry:z.string().refine(value=>!!getIndustry(value),"Choose an industry"),
 area:short(160),running:yesNo,budget:z.enum(["below","1500-3000","3000-5000","5000+"]),ready:yesNo,
 established:yesNo,decisionMaker:yesNo,capacity:yesNo,consent:z.literal("on"),website:z.string().max(0)
});
export type GrowthApplication=z.infer<typeof growthSchema>;
export function eligibility(data:GrowthApplication) {
 if(data.budget==="below")return "budget";
 if(data.ready!=="yes"||data.established!=="yes"||data.decisionMaker!=="yes"||data.capacity!=="yes")return "criteria";
 return "qualified";
}
export function applicationMessage(data:GrowthApplication){
 return ["GOOGLE ADS GROWTH PILOT — QUALIFIED APPLICATION","Company: "+data.company,"Website: "+(data.businessWebsite||"Not supplied"),"Industry: "+getIndustry(data.industry)?.name,"City / service area: "+data.area,"Currently running Google Ads: "+data.running,"Monthly advertising budget: "+budgets.find(x=>x.id===data.budget)?.label,"Ready within 30 days: Yes","Established Australian business: Yes","Authorised decision-maker: Yes","Can handle additional enquiries: Yes","Contact and privacy acknowledgement: Yes","Source: CyberShield Digital growth pilot website"].join("\n");
}
export type GrowthState={status:"idle"|"invalid"|"ineligible-budget"|"ineligible-criteria"|"limited"|"failed"|"received";eventId?:string;errors?:Record<string,string>};

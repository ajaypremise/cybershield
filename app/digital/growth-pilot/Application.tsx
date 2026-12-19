"use client";
import {startTransition,useActionState,useEffect,useRef} from "react";
import Link from "next/link";
import {ArrowRight,CheckCircle2,LockKeyhole} from "lucide-react";
import {industries,budgets,type GrowthState} from "@/lib/growth-pilot";
import {submitGrowthApplication} from "./actions";
import {trackGrowth} from "./Tracking";
import s from "../digital.module.css";
const initial:GrowthState={status:"idle"};
const messages:Partial<Record<GrowthState["status"],string>>={
 invalid:"Please check the highlighted fields and try again.",
 "ineligible-budget":"Thank you for your interest. This pilot requires a minimum A$1,500 monthly advertising budget. You are welcome to apply again when your budget is ready.",
 "ineligible-criteria":"Thank you for your interest. This round is for established Australian businesses with an authorised decision-maker, capacity for new enquiries and readiness to start within 30 days. You are welcome to reapply when the criteria are met.",
 limited:"Too many attempts. Please try again later or contact our team.",
 failed:"We couldn’t deliver your application. Please try again later or contact our team directly."
};
export default function Application({industry}:{industry?:string}){
 const [state,action,pending]=useActionState(submitGrowthApplication,initial);
 const seen=useRef<string|null>(null);
 const resultRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(state.status!=="idle")resultRef.current?.focus();
  if(!state.eventId||seen.current===state.eventId)return;
  seen.current=state.eventId;
  if(state.status==="received")trackGrowth("growth_pilot_qualified_application",{event_id:state.eventId,industry_variant:industry||"general"});
  else if(state.status.startsWith("ineligible"))trackGrowth("growth_pilot_ineligible_application",{event_id:state.eventId,reason:state.status==="ineligible-budget"?"budget":"criteria",industry_variant:industry||"general"});
 },[state,industry]);
 const error=(name:string)=>state.errors?.[name]?<small className={s.fieldError}>{state.errors[name]}</small>:null;
 function binary(name:string,label:string){return <label>{label}<select name={name} defaultValue="" required aria-invalid={!!state.errors?.[name]}><option value="" disabled>Select an option</option><option value="yes">Yes</option><option value="no">No</option></select>{error(name)}</label>}
 return <div className={s.formCard}>
 {state.status==="received"?<div className={s.success} ref={resultRef} tabIndex={-1} role="status"><CheckCircle2 size={44}/><h3>Application received.</h3><p>Thank you for applying. Our team will assess your application and contact you about the next steps. This is not confirmation of selection.</p><a href="tel:+61480811159" data-growth-cta="success_call">Speak with our team · 0480 811 159</a></div>:<form action={action} onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);startTransition(()=>action(data));}} className={s.form}>
 <h3>Apply for selection</h3><p>Tell us about your business. No payment is required to apply.</p>
 <div className={s.honeypot} aria-hidden="true"><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
 <div className={s.formGrid}>
 <label>Full name<input required name="name" autoComplete="name" maxLength={160} aria-invalid={!!state.errors?.name}/>{error("name")}</label>
 <label>Business name<input required name="company" autoComplete="organization" maxLength={160} aria-invalid={!!state.errors?.company}/>{error("company")}</label>
 <label className={s.full}>Business website <span>(if available)</span><input name="businessWebsite" autoComplete="url" placeholder="yourbusiness.com.au" maxLength={300} aria-invalid={!!state.errors?.businessWebsite}/>{error("businessWebsite")}</label>
 <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254} aria-invalid={!!state.errors?.email}/>{error("email")}</label>
 <label>Australian phone<input required name="phone" type="tel" autoComplete="tel" placeholder="04XX XXX XXX" maxLength={40} aria-invalid={!!state.errors?.phone}/>{error("phone")}</label>
 <label>Industry<select required name="industry" defaultValue={industry||""} aria-invalid={!!state.errors?.industry}><option value="" disabled>Select industry</option>{industries.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>{error("industry")}</label>
 <label>City / service area<input required name="area" autoComplete="address-level2" placeholder="e.g. Brisbane" maxLength={160} aria-invalid={!!state.errors?.area}/>{error("area")}</label>
 {binary("running","Currently running Google Ads?")}
 <label>Monthly advertising budget<select name="budget" defaultValue="" required aria-invalid={!!state.errors?.budget}><option value="" disabled>Select budget</option>{budgets.map(x=><option value={x.id} key={x.id}>{x.label}</option>)}</select>{error("budget")}</label>
 {binary("ready","Can you start within 30 days?")}
 {binary("established","Established Australian business?")}
 {binary("decisionMaker","Owner or authorised decision-maker?")}
 {binary("capacity","Can you handle extra enquiries?")}
 </div>
 <label className={s.consent}><input type="checkbox" name="consent" required/><span>I consent to being contacted about this application and acknowledge the <Link href="/privacy">privacy policy</Link>.</span></label>{error("consent")}
 {messages[state.status]&&<div className={s.formMessage} ref={resultRef} role="status" tabIndex={-1}>{messages[state.status]}</div>}
 <button type="submit" className={s.primary} disabled={pending}>{pending?"Submitting…":"Submit application"}<ArrowRight size={19}/></button>
 <p className={s.secure}><LockKeyhole size={15}/> Your details are used to assess and respond to your application.</p>
 </form>}
 </div>;
}

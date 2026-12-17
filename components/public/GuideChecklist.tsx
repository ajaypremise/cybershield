"use client";
import { useState } from "react";
import type { Guide } from "@/lib/guide-content";
export function GuideChecklist({steps}:{steps:Guide["steps"]}){
 const [completed,setCompleted]=useState<number[]>([]);
 return <div className="cs-checklist"><div className="cs-progress" aria-hidden>{steps.map((_,i)=><span key={i} className={completed.includes(i)?"done":""}/>)}</div><p className="cs-count" aria-live="polite">{completed.length} of {steps.length} completed</p><ol className="guide-steps">{steps.map((step,i)=><li key={i} className={completed.includes(i)?"checked":""}><input type="checkbox" id={"guide-step-"+i} checked={completed.includes(i)} onChange={e=>setCompleted(old=>e.target.checked?[...old,i]:old.filter(value=>value!==i))}/><div><h3><label htmlFor={"guide-step-"+i}>{step.title}</label></h3><p>{step.body}</p></div></li>)}</ol><p className="cs-check-result" role="status">{completed.length===steps.length?"All steps marked complete. If your issue is resolved, you do not need further assistance.":"Use the official instructions for your exact device or account. This checklist does not scan or diagnose your device."}</p></div>;
}

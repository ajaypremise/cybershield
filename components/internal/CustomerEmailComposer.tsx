"use client";
import {useEffect,useState} from "react";
import {sendCustomerCommunication} from "@/app/communications/actions";
import type {MessagePreview} from "@/lib/customer-message-templates";
type Props={role:"admin"|"agent";csrfToken:string;customerId:string;customerPublicId:string;customerName:string;customerEmail:string;secondaryEmails?:string[];recordToken?:string;introductions?:Record<string,string>;previews:MessagePreview[]};
export function CustomerEmailComposer(p:Props){
 const [key,setKey]=useState("");
 const [selected,setSelected]=useState<string[]>([p.customerEmail]);
 const [extra,setExtra]=useState("");
 const [confirmed,setConfirmed]=useState(false);
 const [busy,setBusy]=useState(false);
 const [requestId,setRequestId]=useState("");
 const [save,setSave]=useState(false);
 useEffect(()=>setRequestId(crypto.randomUUID()),[]);
 const preview=p.previews.find(x=>x.key===key);
 const toggle=(e:string)=>{setSelected(s=>s.includes(e)?s.filter(x=>x!==e):[...s,e]);setConfirmed(false);};
 const changeExtra=(next:string)=>{const prior=extra;setExtra(next.trim().toLowerCase());setSelected(current=>current.filter(x=>x!==prior));setConfirmed(false);setSave(false);};
 const invalidExtra=Boolean(extra&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(extra));
 return <section className="internal-card" style={{padding:"1.5rem",marginTop:"1.25rem"}}><h2>Send customer email</h2><p>Choose an approved template for {p.customerPublicId}. Review the message and verify the recipient before sending.</p>
 <form action={sendCustomerCommunication} className="internal-form" onSubmit={e=>{if(!confirmed||busy||!selected.length||invalidExtra||!requestId||!preview){e.preventDefault();return;}setBusy(true);}}>
 <input type="hidden" name="role" value={p.role}/><input type="hidden" name="csrfToken" value={p.csrfToken}/><input type="hidden" name="customerId" value={p.customerId}/><input type="hidden" name="recordToken" value={p.recordToken||""}/><input type="hidden" name="idempotencyKey" value={requestId}/><input type="hidden" name="confirmSend" value={confirmed?"yes":"no"}/><input type="hidden" name="templateVersion" value={preview?.version||""}/>
 <label>Email template<select name="templateKey" value={key} required onChange={e=>{setKey(e.target.value);setConfirmed(false);}}><option value="">Choose an email</option>{p.previews.map(x=><option key={x.key} value={x.key}>{x.label}</option>)}</select></label>
 {preview&&<><h3>Preview</h3><p><strong>Subject:</strong> {preview.subject}</p><iframe title="Personalised email preview" sandbox="" srcDoc={preview.html} style={{width:"100%",height:440,border:"1px solid #dce3ec",background:"#fff",borderRadius:8}}/><details><summary>Plain text version</summary><p style={{whiteSpace:"pre-wrap"}}>{preview.text}</p></details></>}
 <h3>Recipients</h3>{[...new Set([p.customerEmail,...(p.secondaryEmails||[])])].map((email,i)=><label key={email}><input type="checkbox" checked={selected.includes(email)} onChange={()=>toggle(email)}/>{i===0?"Registered":"Secondary"}: {email}</label>)}
 <label>Additional email (optional)<input type="email" value={extra} onChange={e=>changeExtra(e.target.value)} placeholder="name@example.com"/></label>
 {invalidExtra&&<p role="alert">Enter a valid additional email address.</p>}
 {extra&&<><label><input type="checkbox" checked={selected.includes(extra)} onChange={()=>toggle(extra)}/> Include {extra} as recipient</label><label><input type="checkbox" checked={save} onChange={e=>setSave(e.target.checked)}/> Save as secondary email</label></>}
 <input type="hidden" name="recipients" value={JSON.stringify(selected)}/><input type="hidden" name="secondaryEmail" value={extra}/><input type="hidden" name="saveSecondary" value={save?"yes":"no"}/>
 <label><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I verified customer permission, the recipients and the accuracy of this message.</label>
 <button className="internal-primary" disabled={!preview||!confirmed||busy||!selected.length||!requestId||invalidExtra}>{busy?"Sending…":"Send email"}</button></form></section>;
}

"use client";
import { useState } from "react";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag } from "lucide-react";
import { productChoices } from "@/lib/product-enquiries";
import { productEnquiryAction } from "@/app/products/actions";
export function ProductCatalogue(){
 const [status,setStatus]=useState<string>();
 const [pending,setPending]=useState(false);
 const [quantities,setQuantities]=useState<Record<string,number>>({});
 const [category,setCategory]=useState("All");
 const items=productChoices.filter(p=>quantities[p.id]>0).map(p=>({id:p.id,quantity:quantities[p.id]}));
 const count=items.reduce((sum,item)=>sum+item.quantity,0);
 const change=(id:string,by:number)=>setQuantities(prev=>({...prev,[id]:Math.min(20,Math.max(0,(prev[id]||0)+by))}));
 return <><div className="product-filter" aria-label="Product categories">{["All","Printers","Laptops","Networking","Accessories"].map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><a className="cs-request-jump" href="#request"><ShoppingBag size={18}/>Your request ({count})<ArrowRight size={16}/></a>
 <div className="cs-product-layout"><div className="cs-product-grid">{productChoices.filter(p=>category==="All"||p.category===category).map(p=>{const q=quantities[p.id]||0;return <article className="cs-product-card" key={p.id}><div className="cs-product-image"><Image src={"/products/category-"+p.image+".webp"} alt={"Illustrative "+p.name} width={508} height={508} sizes="(max-width: 700px) 45vw, 300px"/></div><div className="cs-product-copy"><small>{p.category}</small><h2>{p.name}</h2><p>{p.description}</p><p>{p.detail}</p><strong>Quote on request</strong><div className="cs-product-actions">{q>0?<div className="quantity-control"><button type="button" onClick={()=>change(p.id,-1)} aria-label={"Remove one "+p.name}><Minus size={17}/></button><output aria-label={p.name+" quantity"}>{q}</output><button type="button" disabled={q>=20} onClick={()=>change(p.id,1)} aria-label={"Add one "+p.name}><Plus size={17}/></button></div>:<button type="button" className="cs-outline" onClick={()=>change(p.id,1)}>Add to request<Plus size={17}/></button>}</div></div></article>})}</div>
 <aside className="cs-product-request" id="request"><div className="cs-request-title"><ShoppingBag size={22}/><h2>Your quote request</h2><span aria-live="polite">{count}</span></div>
 {status==="received"?<div className="cs-request-success" role="status"><CheckCircle2 size={32}/><h3>Thank you — request received</h3><p>Our team will contact you to confirm the product, availability, total price and delivery. If you decide to proceed, we will arrange a payment link. No payment has been taken.</p><button type="button" className="cs-outline" onClick={()=>{setStatus(undefined);setQuantities({})}}>Start another request</button></div>:<>
 {status==="invalid"&&<p className="form-error" role="alert">Please select your items and check your contact details again.</p>}{status==="limited"&&<p className="form-error" role="alert">We could not accept another request right now. Please try later or call us.</p>}{status==="failed"&&<p className="form-error" role="alert">Your request could not be sent. Please try again or contact CyberShield.</p>}
 <p>Select the products you are interested in. We confirm exact models and pricing before purchase.</p>
 {items.length?<ul className="request-items">{items.map(i=><li key={i.id}><span>{productChoices.find(p=>p.id===i.id)?.name}</span><strong>× {i.quantity}</strong></li>)}</ul>:<p className="cs-check-result">Your request is empty. Add a product to begin.</p>}
 <form className="public-form" onSubmit={async event=>{event.preventDefault();if(pending||!items.length)return;const data=new FormData(event.currentTarget);setPending(true);setStatus(undefined);try{setStatus(await productEnquiryAction(data));}catch{setStatus("failed")}finally{setPending(false)}}}><input type="hidden" name="items" value={JSON.stringify(items)}/><input name="website" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden="true"/>
 <label>Name<input required name="name" autoComplete="name" maxLength={160}/></label><label>Email<input name="email" type="email" required autoComplete="email" maxLength={254}/></label><label>Phone<input name="phone" type="tel" required autoComplete="tel" minLength={8} maxLength={40}/></label><label>Australian delivery postcode<input name="postcode" required inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{4}" maxLength={4}/></label>
 <label>Preferred make, model or requirements (optional)<textarea name="notes" rows={3} maxLength={2000} placeholder="Tell us what you need. Please don't send passwords or payment details."/></label>
 <label className="checkbox"><input name="consent" required type="checkbox"/><span>I agree to be contacted about this request and have read the <Link href="/privacy">privacy policy</Link>.</span></label>
 <button type="submit" className="button-primary" disabled={pending||!items.length}>{pending?"Sending your request…":items.length?"Send quote request":"Add a product to continue"}<ArrowRight size={18}/></button><small>No obligation. No card details or payment collected here.</small>
 </form></>}</aside></div></>
}

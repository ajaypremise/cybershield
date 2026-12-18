"use client";
import {useEffect,useRef,useState} from "react";
import {MessageCircle,ArrowRight} from "lucide-react";
import type {PrinterBrand} from "@/lib/printer-services";

const websiteId="f13b6930-359e-4755-a2e4-d067de9a0e10";
type CrispApi={push:(command:unknown[])=>unknown;is?:(key:string)=>boolean};
type ChatWindow=Window & {$crisp?:CrispApi;CRISP_WEBSITE_ID?:string;dataLayer?:Record<string,unknown>[]};
export function PrinterChat({brand}:{brand:PrinterBrand}){
 const [status,setStatus]=useState<"idle"|"loading"|"failed">("idle");
 const active=useRef(true);
 const requested=useRef(false);
 const timer=useRef<number|undefined>(undefined);
 useEffect(()=>{active.current=true;return()=>{active.current=false;requested.current=false;window.clearTimeout(timer.current);const api=(window as ChatWindow).$crisp;api?.push(["off","chat:opened"]);api?.push(["off","chat:closed"]);api?.push(["do","chat:close"]);api?.push(["do","chat:hide"]);};},[]);
 function openChat(){
  const w=window as ChatWindow;
  const queue:unknown[][]=[];
  const api:CrispApi=w.$crisp??(w.$crisp=queue);
  w.CRISP_WEBSITE_ID=websiteId;
  requested.current=true;
  setStatus("loading");
  const fail=()=>{requested.current=false;window.clearTimeout(timer.current);if(active.current)setStatus("failed");};
  const opened=()=>{if(!active.current||!requested.current){w.$crisp?.push(["do","chat:close"]);w.$crisp?.push(["do","chat:hide"]);return;}requested.current=false;window.clearTimeout(timer.current);setStatus("idle");if(Array.isArray(w.dataLayer))w.dataLayer.push({event:"printer_chat_open",printer_brand:brand});};
  window.clearTimeout(timer.current);
  timer.current=window.setTimeout(fail,16000);
  try{
   api.push(["off","chat:opened"]);
   api.push(["off","chat:closed"]);
   api.push(["on","chat:opened",opened]);
   api.push(["on","chat:closed",()=>{w.$crisp?.push(["do","chat:hide"]);}]);
   api.push(["do","chat:show"]);
   if(api.is?.("chat:opened")){opened();return;}
   api.push(["do","chat:open"]);
   const existing=document.getElementById("cybershield-crisp-script");
   if(existing)return;
   const script=document.createElement("script");
   script.id="cybershield-crisp-script";
   script.src="https://client.crisp.chat/l.js";
   script.async=true;
   script.onerror=()=>{script.remove();fail();};
   document.head.appendChild(script);
  }catch{fail();}
 }
 return <div className="printer-chat-entry"><button type="button" className="printer-chat-action" onClick={openChat} disabled={status==="loading"}><MessageCircle size={19}/><span>{status==="loading"?"Opening chat…":"Chat with our team"}</span><ArrowRight size={17}/></button>{status==="failed"&&<p role="status">Chat could not load. Please <a href="#callback">request a callback</a> or <a href="tel:+61468258207">call us</a>.</p>}</div>;
}

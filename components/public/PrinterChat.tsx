"use client";
import {useEffect,useRef,useState} from "react";
import {MessageCircle,ArrowRight} from "lucide-react";
import type {PrinterBrand} from "@/lib/printer-services";

const embedUrl="https://embed.tawk.to/6a7442579c0be11d45e34348/1ka3t1cke";
type TawkApi={onLoad?:()=>void;onChatMinimized?:()=>void;showWidget?:()=>void;hideWidget?:()=>void;maximize?:()=>void;minimize?:()=>void};
type ChatWindow=Window & {Tawk_API?:TawkApi;Tawk_LoadStart?:Date;dataLayer?:Record<string,unknown>[]};
export function PrinterChat({brand}:{brand:PrinterBrand}){
 const [status,setStatus]=useState<"idle"|"loading"|"failed">("idle");
 const active=useRef(true);
 const requested=useRef(false);
 const timer=useRef<number|undefined>(undefined);
 useEffect(()=>{active.current=true;return()=>{active.current=false;requested.current=false;window.clearTimeout(timer.current);(window as ChatWindow).Tawk_API?.hideWidget?.();};},[]);
 function openChat(){
  const w=window as ChatWindow;
  const api=w.Tawk_API??(w.Tawk_API={});
  requested.current=true;
  const fail=()=>{requested.current=false;window.clearTimeout(timer.current);if(active.current)setStatus("failed");};
  const show=()=>{if(!active.current||!requested.current){api.hideWidget?.();return;}window.clearTimeout(timer.current);try{if(!api.maximize||!api.showWidget){fail();return;}api.showWidget();api.maximize();requested.current=false;setStatus("idle");if(Array.isArray(w.dataLayer))w.dataLayer.push({event:"printer_chat_open",printer_brand:brand});}catch{fail();}};
  api.onChatMinimized=()=>{api.hideWidget?.();};
  if(api.maximize&&api.showWidget){show();return;}
  setStatus("loading");
  api.onLoad=show;
  window.clearTimeout(timer.current);
  timer.current=window.setTimeout(fail,16000);
  const existing=document.getElementById("cybershield-tawk-script");
  if(existing)return;
  w.Tawk_LoadStart=new Date();
  const script=document.createElement("script");
  script.id="cybershield-tawk-script";
  script.async=true;
  script.src=embedUrl;
  script.charset="UTF-8";
  script.setAttribute("crossorigin","*");
  script.onerror=()=>{script.remove();fail();};
  document.head.appendChild(script);
 }
 return <div className="printer-chat-entry"><button type="button" className="printer-chat-action" onClick={openChat} disabled={status==="loading"}><MessageCircle size={19}/><span>{status==="loading"?"Opening chat…":"Chat with our team"}</span><ArrowRight size={17}/></button>{status==="failed"&&<p role="status">Chat could not load. Please <a href="#callback">request a callback</a> or <a href="tel:+61468258207">call us</a>.</p>}</div>;
}

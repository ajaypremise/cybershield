"use client";
import {useEffect} from "react";
type EventName="growth_pilot_cta_click"|"growth_pilot_qualified_application"|"growth_pilot_ineligible_application";
export function trackGrowth(event:EventName,properties:Record<string,string>={}){
 const w=window as Window & {dataLayer?:Array<Record<string,unknown>>};
 w.dataLayer=w.dataLayer||[];
 w.dataLayer.push({event,...properties});
}
export function GrowthClickTracking({industry}:{industry:string}){
 useEffect(()=>{
  const handle=(event:MouseEvent)=>{
   const target=event.target instanceof Element?event.target.closest<HTMLElement>("[data-growth-cta]"):null;
   if(target)trackGrowth("growth_pilot_cta_click",{cta:target.dataset.growthCta||"unknown",industry_variant:industry});
  };
  document.addEventListener("click",handle);
  return ()=>document.removeEventListener("click",handle);
 },[industry]);
 return null;
}

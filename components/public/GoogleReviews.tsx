"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

const listing = "https://maps.app.goo.gl/vtdTqXHNJb9hAexX8?g_st=ic";
const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY?.trim();
const placeId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID?.trim();
type Maps = { importLibrary?: (name: string) => Promise<unknown>; __cybershieldReady?: () => void };
let library: Promise<unknown> | undefined;

function loadPlaces() {
  if (library) return library;
  library = new Promise<unknown>((resolve, reject) => {
    const w = window as Window & { google?: { maps?: Maps } };
    const google = w.google ?? (w.google = {});
    const maps = google.maps ?? (google.maps = {});
    if (maps.importLibrary) {
      maps.importLibrary("places").then(resolve, reject);
      return;
    }
    const script = document.createElement("script");
    const params = new URLSearchParams({key: key!, v: "weekly", loading: "async", callback: "google.maps.__cybershieldReady"});
    const timeout = window.setTimeout(() => reject(new Error("Google Maps timed out")), 15000);
    maps.__cybershieldReady = () => {
      window.clearTimeout(timeout);
      if (!maps.importLibrary) reject(new Error("Google Maps unavailable"));
      else maps.importLibrary("places").then(resolve, reject);
    };
    script.src = "https://maps.googleapis.com/maps/api/js?" + params.toString();
    script.async = true;
    script.onerror = () => { window.clearTimeout(timeout); reject(new Error("Google Maps unavailable")); };
    document.head.append(script);
  });
  return library;
}

export function GoogleReviews() {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [state,setState] = useState<"idle"|"loading"|"ready"|"failed">("idle");
  useEffect(() => {
    if (!key || !placeId || !section.current || !host.current) return;
    const container = host.current;
    let active = true;
    let timer: number | undefined;
    let started = false;
    const start = async () => {
      if (started) return;
      started = true;
      setState("loading");
      try {
        await loadPlaces();
        if (!active) return;
        const details = document.createElement("gmp-place-details");
        const request = document.createElement("gmp-place-details-place-request");
        request.setAttribute("place", placeId);
        details.append(request, ...["gmp-place-name","gmp-place-rating","gmp-place-reviews"].map(tag => document.createElement(tag)));
        details.addEventListener("gmp-load", () => { if (active) { window.clearTimeout(timer); setState("ready"); } });
        details.addEventListener("gmp-error", () => { if (active) { window.clearTimeout(timer); container.replaceChildren(); setState("failed"); } });
        timer = window.setTimeout(() => { if (active) { container.replaceChildren(); setState("failed"); } }, 15000);
        container.replaceChildren(details);
      } catch { if (active) setState("failed"); }
    };
    const observer: IntersectionObserver | null = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer?.disconnect(); void start(); }
    }) : null;
    if (observer) observer.observe(section.current); else void start();
    return () => { active = false; observer?.disconnect(); window.clearTimeout(timer); container.replaceChildren(); };
  }, []);
  return <section className="public-section light-section google-review-section" aria-label="Google reviews" ref={section}><div className="public-wrap google-review-layout">
    <div><p className="eyebrow">Customer feedback</p><h2>CyberShield on Google</h2><p>Read customer experiences on our Google Maps business profile, or share your own experience.</p><a className="google-review-link" href={listing} target="_blank" rel="noopener noreferrer"><MapPin size={19}/> View Google reviews <ArrowUpRight size={17}/></a></div>
    {key && placeId && <div className="google-review-widget"><div ref={host}/>{state==="loading" && <p role="status">Loading Google reviews…</p>}{state==="failed" && <p>Reviews are unavailable here right now. Read them directly on Google Maps.</p>}</div>}
  </div></section>;
}

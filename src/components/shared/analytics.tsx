"use client";

import { useEffect } from "react";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
} from "@/components/layout/cookie-banner";

// GA4 Measurement ID for the "SenSEOza AI digital solutions" web stream.
// A Measurement ID is public (it ships in every page that uses GA4), so it is
// kept here; NEXT_PUBLIC_GA_ID in Vercel overrides it if the stream changes.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-M8BL4D2235";
// Clarity loads only when NEXT_PUBLIC_CLARITY_ID is set in Vercel.
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

let loaded = false;

function loadAnalytics() {
  if (loaded) return;
  loaded = true;

  if (GA_ID) {
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    script.async = true;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    // gtag.js only reads the real `arguments` object from the dataLayer; a
    // plain array (e.g. from rest params) is ignored and no hits are sent.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  if (CLARITY_ID) {
    const script = document.createElement("script");
    script.innerHTML = `
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_ID}");
    `;
    document.head.appendChild(script);
  }
}

/** Loads GA4 and Clarity only after the visitor accepts analytics cookies. */
export function Analytics() {
  useEffect(() => {
    if (localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted") {
      loadAnalytics();
      return;
    }
    const onChange = (event: Event) => {
      if ((event as CustomEvent<string>).detail === "accepted") loadAnalytics();
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
  }, []);

  return null;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

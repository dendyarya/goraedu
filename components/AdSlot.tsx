"use client";

import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One responsive AdSense unit, placed only between sections of long reading pages (study guides, news posts), never
 * inside a practice test, its answer options or a tool's inputs or results. Labeled "Advertisement" and boxed apart
 * from our content. Renders nothing until SITE.adsenseSlotInline is set, and nothing on non-production builds.
 * An unfilled slot collapses (see globals.css), so no empty box is left behind.
 */
export default function AdSlot() {
  const ref = useRef<HTMLModElement>(null);
  const slot = SITE.adsenseSlotInline;
  const on = SITE.indexable && /^\d{6,}$/.test(slot);

  useEffect(() => {
    if (!on || !ref.current || ref.current.getAttribute("data-adsbygoogle-status")) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blocked or script not loaded: the page works the same without it.
    }
  }, [on]);

  if (!on) return null;
  return (
    <aside className="ad-slot my-12 border-y border-line py-4" aria-label="Advertisement">
      <p className="mb-2 text-center text-[0.875rem] text-muted">Advertisement</p>
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={SITE.adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

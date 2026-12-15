"use client";
import { useEffect, type RefObject } from "react";

/* Scroll reveal for a whole page section.
 * Mark elements with data-rv="up | left | right | pop | draw | wipe | grow | tile"
 * (and optionally style={{ "--rv-d": "120ms" }} for a stagger). When an element
 * scrolls into view it gets data-rv-in and plays its entrance once
 * (styles in globals.css › Reveal motion). Until the hook runs nothing is hidden,
 * so the page still reads without JavaScript. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.setAttribute("data-rv-root", "");
    const items = el.querySelectorAll<HTMLElement>("[data-rv]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-rv-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, [root]);
}

"use client";

import { useEffect } from "react";

/* Fades [data-reveal] blocks up as they scroll into view. Content stays visible without JavaScript:
 * the hidden starting state only applies once this has run (html.gt-reveal). */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add("is-in"); else io.observe(el); });
    document.documentElement.classList.add("gt-reveal");
    return () => { io.disconnect(); document.documentElement.classList.remove("gt-reveal"); };
  }, []);
  return null;
}

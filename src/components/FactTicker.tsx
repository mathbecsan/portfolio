"use client";

import { useEffect, useRef } from "react";

const FACTS = [
  "Rising Senior @ Stanford University",
  "Symbolic Systems · HCI / HAI",
  "UX/UI Engineer and Product Designer",
  "From Lambayeque, Peru",
  "AI Enthusiast & Builder",
  "10+ Products Shipped",
  "Open for 2026 Opportunities",
  "Human-Centered Design",
  "Always Seeking Impact",
];

/* A tilted yellow band of quick facts. It drifts on its own and speeds up
   while the page scrolls, in the direction of the scroll. */
export default function FactTicker() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0;
    let boost = 0;
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      const y = window.scrollY;
      boost += (y - lastY) * 0.35;
      lastY = y;
    };
    const tick = () => {
      const half = el.scrollWidth / 2;
      boost *= 0.9;
      x -= 0.6 + boost * 0.1;
      if (half) x = ((x % half) - half) % half; // stay within one copy, either direction
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ft" role="marquee" aria-label={FACTS.join(", ")}>
      <div className="ft__band">
        <div className="ft__track" ref={track} aria-hidden="true">
          {[0, 1].map((rep) => (
            <div className="ft__set" key={rep}>
              {FACTS.map((f) => (
                <span className="ft__item" key={f}>
                  {f}
                  <i>★</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .ft { position: relative; z-index: 3; overflow-x: clip; margin: clamp(-26px, -2vw, -14px) 0; pointer-events: none; }
        .ft__band {
          width: 110%; margin-left: -5%;
          background: #F5C500; border-top: 3px solid #0d0d0d; border-bottom: 3px solid #0d0d0d;
          transform: rotate(-2deg); box-shadow: 0 8px 0 rgba(13,13,13,0.12);
          overflow: hidden;
        }
        .ft__track { display: flex; width: max-content; will-change: transform; }
        .ft__set { display: flex; flex-shrink: 0; }
        .ft__item {
          display: inline-flex; align-items: center; white-space: nowrap;
          font-family: var(--font-geist-sans), sans-serif; font-weight: 800;
          font-size: clamp(13px, 1.35vw, 19px); letter-spacing: 0.06em; text-transform: uppercase;
          color: #0d0d0d; padding: clamp(10px, 1.1vw, 15px) 0;
        }
        .ft__item i { font-style: normal; font-size: 0.95em; margin: 0 clamp(18px, 2.2vw, 34px); }
        @media (prefers-reduced-motion: reduce) { .ft__track { transform: none !important; } }
      `}</style>
    </div>
  );
}

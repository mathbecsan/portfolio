"use client";

import { useEffect, useRef } from "react";
import { MiniGitaFront, MiniGitaTop } from "./MiniGita";

/* Two small decorative scenes, tied to scroll and reversible (they depend only on scroll position).
 * Peek: clip 01 in miniature. I walk past and out of view; Gita holds behind the armchair, peeks, and waits.
 * Exit: clip 06 in miniature. We set off down a corridor; I come back, Gita rolls on out of the frame.
 * Both are aria-hidden and sit beside text, never over it. With reduced motion they hold one still frame. */

function useScrollVar<T extends HTMLElement>(still: number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight || 800;
      // 0 as the scene enters at the bottom, 1 once it's two thirds of the way up the screen
      const p = reduce.matches ? still : Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.67 + r.height * 0.5)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    reduce.addEventListener?.("change", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); reduce.removeEventListener?.("change", on); };
  }, [still]);
  return ref;
}

export function PeekScene() {
  const ref = useScrollVar<HTMLDivElement>(0.7);
  return (
    <div ref={ref} className="ms ms--peek" aria-hidden="true">
      <svg viewBox="0 0 240 150">
        <line x1="0" y1="132" x2="240" y2="132" className="ms__floor" />
        {/* me, walking out of view to the right */}
        <g className="ms__me"><rect x="-7" y="-46" width="14" height="30" rx="5" /><circle cx="0" cy="-54" r="7" /><rect x="-6" y="-17" width="5" height="17" /><rect x="1" y="-17" width="5" height="17" /></g>
        {/* Gita, behind the chair, rising to peek */}
        <g className="ms__peeker"><MiniGitaFront x={92} y={104} size={1.35} /></g>
        <text x="92" y="52" className="ms__q">?</text>
        {/* the armchair, the same red as the lounge */}
        <g className="ms__chair">
          <rect x="54" y="92" width="76" height="34" rx="8" />
          <rect x="46" y="98" width="16" height="30" rx="6" /><rect x="122" y="98" width="16" height="30" rx="6" />
          <rect x="56" y="124" width="6" height="8" /><rect x="122" y="124" width="6" height="8" />
        </g>
        <rect x="196" y="20" width="44" height="112" className="ms__wall" />
      </svg>
      <span className="ms__cap">Out of sight, it waits</span>
      <style>{CSS}</style>
    </div>
  );
}

export function ExitScene() {
  const ref = useScrollVar<HTMLDivElement>(0.85);
  return (
    <div ref={ref} className="ms ms--exit" aria-hidden="true">
      <svg viewBox="0 0 1200 90" preserveAspectRatio="xMidYMid meet">
        <rect x="0" y="12" width="1200" height="66" className="ms__hall" />
        {[150, 390, 630, 870, 1110].map((x) => <rect key={x} x={x} y="12" width="40" height="6" className="ms__lamp" />)}
        <g className="ms__gita2"><MiniGitaTop size={1.5} /></g>
        <g className="ms__me2"><ellipse rx="10" ry="15" className="ms__body" /><circle r="7.5" className="ms__head" /></g>
      </svg>
      <span className="ms__cap ms__cap--exit">Exit with no return</span>
      <style>{CSS}</style>
    </div>
  );
}

const CSS = `
  .ms { --p: 0; position: relative; }
  .ms svg { display: block; width: 100%; height: auto; overflow: visible; }
  .ms__cap { display: block; margin-top: 6px; font: 500 11px var(--font-geist-mono), monospace; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.6; }
  .ms--peek { width: min(240px, 100%); }
  .ms--peek svg { overflow: hidden; }
  .ms__floor { stroke: currentColor; stroke-width: 2; opacity: 0.3; }
  .ms__chair rect { fill: #B7282E; stroke: #0E0F0A; stroke-width: 2; }
  .ms__wall { fill: currentColor; opacity: 0.12; }
  .ms__me { fill: #2A2B24; transform: translate(calc(20px + var(--p) * 200px), 132px); }
  /* Gita stays put. Once I'm nearly behind the wall (p > 0.6) it rises to peek, then holds there. */
  .ms__peeker { transform: translateY(calc(8px - clamp(0, (var(--p) - 0.6) * 3.5, 1) * 30px)); }
  .ms__q { font: 800 22px var(--font-body); fill: var(--bauhaus-red, #E63329); text-anchor: middle; opacity: clamp(0, (var(--p) - 0.82) * 6, 1); }
  .ms--exit { margin-bottom: clamp(24px, 3vw, 40px); }
  .ms__hall { fill: rgba(240,237,230,0.05); stroke: rgba(240,237,230,0.14); stroke-width: 2; }
  .ms__lamp { fill: rgba(240,237,230,0.35); }
  /* We roll right together; after p 0.45 I turn back and walk home, and Gita keeps going, off the edge. */
  .ms__gita2 { transform: translate(calc(60px + var(--p) * 1380px), 45px); }
  .ms__me2 { transform: translate(calc(130px + min(var(--p), 0.45) * 1000px - max(var(--p) - 0.45, 0) * 760px), 45px); }
  .ms__body { fill: #F0EDE6; } .ms__head { fill: #2A2B24; }
  .ms--exit svg { overflow: hidden; }
  .ms__cap--exit { color: var(--gita, #D4E43A); opacity: 0.8; }
`;

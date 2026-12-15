"use client";
import { useEffect, useRef } from "react";

/* ── Bauhaus scroll ornament ────────────────────────────────────────────
 * Shapes pinned to the left and right edges that drift, breathe, orbit and
 * morph with scroll. Some ride down the page as you scroll down; others rise
 * from the bottom and wrap around, so long pages always have shapes moving.
 * Scrolling back up plays everything in reverse.
 *
 * Used on the homepage, /experience, /projects, /blog, /news and /contact.
 *   showAfter    → px of scroll before the shapes fade in
 *   hideOnMobile → hide below 640px (inner pages, where the edges hold text)
 * Styles are written straight to the elements each frame (no React re-render). */

export default function BauhausScrollOrnament({ showAfter = 200, hideOnMobile = false }: { showAfter?: number; hideOnMobile?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (k: string) => el.querySelector<HTMLElement>(`[data-k="${k}"]`)!;
    const n = {
      redCircle: q("redCircle"), yellowSat: q("yellowSat"), blueQuarter: q("blueQuarter"),
      blueBlob: q("blueBlob"), yellowDot: q("yellowDot"), redSat: q("redSat"), ring: q("ring"),
      riseSquare: q("riseSquare"), riseTri: q("riseTri"), fallHalf: q("fallHalf"), riseBars: q("riseBars"),
    };
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}

    let s = window.scrollY, raf = 0;
    const mod = (a: number, b: number) => ((a % b) + b) % b;
    const tick = () => {
      const target = window.scrollY;
      s = reduce ? target : s + (target - s) * 0.07;
      if (Math.abs(target - s) < 0.5) s = target;
      const vh = window.innerHeight;

      el.dataset.on = target >= showAfter ? "1" : "0";

      const pulse = reduce ? 1 : 1 + Math.sin(s / 220) * 0.18;
      const orbit = s * 0.012;
      const ox = Math.cos(orbit) * 26, oy = Math.sin(orbit) * 26;
      const morph = (Math.sin(s / 260) + 1) / 2;

      // Left: big red circle drifts down, spins and breathes; yellow satellite orbits it.
      n.redCircle.style.transform = `translateY(${s * 0.06}px) rotate(${s * 0.12}deg) scale(${pulse})`;
      n.redCircle.style.borderRadius = `${50 - morph * 35}%`;
      n.yellowSat.style.transform = `translate(${ox}px, ${s * 0.06 + oy}px)`;
      // Left: blue quarter circle, slow drift, corner radius breathes.
      n.blueQuarter.style.transform = `translateY(${s * 0.02}px) rotate(${-s * 0.05}deg)`;
      n.blueQuarter.style.borderRadius = `0 ${50 + Math.sin(s / 180) * 50}% 0 0`;
      // Right: blue blob breathes against the red circle; yellow dot morphs circle ↔ diamond.
      n.blueBlob.style.transform = `translateY(${s * 0.05}px) scale(${2 - pulse}) rotate(${s * 0.08}deg)`;
      n.yellowDot.style.transform = `translateY(${s * 0.03}px) scale(${pulse}) rotate(${morph * 45}deg)`;
      n.yellowDot.style.borderRadius = `${50 - morph * 50}%`;
      // Right: ring spins with scroll; red satellite orbits it.
      n.ring.style.transform = `translateY(${s * 0.08}px) rotate(${s * 0.4}deg)`;
      n.redSat.style.transform = `translate(${-ox}px, ${s * 0.08 + oy}px)`;

      // Wrapping travellers: rise from the bottom (or fall from the top) and loop.
      const span = vh + 220;
      n.riseSquare.style.transform = `translateY(${vh - mod(s * 0.32, span)}px) rotate(${s * 0.22}deg)`;
      n.riseTri.style.transform = `translateY(${vh - mod(s * 0.24 + vh * 0.55, span)}px) rotate(${-s * 0.15}deg)`;
      n.fallHalf.style.transform = `translateY(${mod(s * 0.28 + vh * 0.35, span) - 200}px) rotate(${s * 0.18}deg)`;
      n.riseBars.style.transform = `translateY(${vh - mod(s * 0.2 + vh * 0.15, span)}px) scaleY(${0.7 + morph * 0.6})`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [showAfter]);

  return (
    <div ref={root} className={`bso${hideOnMobile ? " bso--hm" : ""}`} data-on="0" aria-hidden="true">
      <style>{BSO_CSS}</style>
      <div className="bso__side bso__side--l">
        <i data-k="redCircle" className="bso__s" style={{ left: "-30%", top: "15%", width: "clamp(80px, 10vw, 140px)", aspectRatio: "1", background: "#E7000B", opacity: 0.82 }} />
        <i data-k="yellowSat" className="bso__s" style={{ left: "calc(-30% + clamp(40px,5vw,70px))", top: "calc(15% + clamp(40px,5vw,70px))", width: "clamp(18px, 2.4vw, 32px)", aspectRatio: "1", borderRadius: "50%", background: "#F0B100", opacity: 0.85 }} />
        <i data-k="blueQuarter" className="bso__s" style={{ left: "-40%", top: "68%", width: "clamp(90px, 12vw, 160px)", aspectRatio: "1", background: "#155DFC", opacity: 0.65 }} />
        <i data-k="riseSquare" className="bso__s" style={{ left: "18%", top: 0, width: "clamp(22px, 2.6vw, 36px)", aspectRatio: "1", border: "3px solid #E7000B", opacity: 0.6 }} />
        <i data-k="fallHalf" className="bso__s" style={{ left: "-12%", top: 0, width: "clamp(50px, 6vw, 84px)", aspectRatio: "2 / 1", borderRadius: "999px 999px 0 0", background: "#F0B100", opacity: 0.7 }} />
      </div>
      <div className="bso__side bso__side--r">
        <i data-k="blueBlob" className="bso__s b-morph" style={{ right: "-20%", top: "10%", width: "clamp(70px, 9vw, 120px)", aspectRatio: "1", background: "#155DFC", opacity: 0.78 }} />
        <i data-k="yellowDot" className="bso__s" style={{ right: "-15%", top: "62%", width: "clamp(60px, 8vw, 110px)", aspectRatio: "1", background: "#F0B100", opacity: 0.72 }} />
        <i data-k="redSat" className="bso__s" style={{ right: "8%", top: "22%", width: "clamp(14px, 1.8vw, 24px)", aspectRatio: "1", borderRadius: "50%", background: "#E7000B", opacity: 0.8 }} />
        <i data-k="ring" className="bso__s" style={{ right: "8%", top: "22%", width: "clamp(28px, 3.5vw, 48px)", aspectRatio: "1", borderRadius: "50%", border: "3px solid #155DFC", opacity: 0.55 }} />
        <i data-k="riseTri" className="bso__s" style={{ right: "22%", top: 0, width: "clamp(30px, 3.6vw, 52px)", aspectRatio: "1", background: "#E7000B", clipPath: "polygon(50% 0, 100% 100%, 0 100%)", opacity: 0.75 }} />
        <i data-k="riseBars" className="bso__s bso__bars" style={{ right: "-6%", top: 0, width: "clamp(36px, 4.4vw, 60px)", height: "clamp(40px, 5vw, 70px)", opacity: 0.6 }} />
      </div>
    </div>
  );
}

const BSO_CSS = `
.bso { position: fixed; inset: 0; pointer-events: none; z-index: 35; opacity: 0; transition: opacity 0.8s ease; }
.bso[data-on="1"] { opacity: 1; }
.bso__side { position: absolute; top: 0; height: 100vh; width: clamp(60px, 8vw, 110px); overflow: hidden; }
.bso__side--l { left: 0; }
.bso__side--r { right: 0; }
.bso__s { position: absolute; display: block; will-change: transform; }
.bso__bars { background: linear-gradient(90deg, #155DFC 0 26%, transparent 26% 37%, #F0B100 37% 63%, transparent 63% 74%, #155DFC 74%); transform-origin: bottom; }
@media (max-width: 639px) { .bso--hm { display: none; } }
`;

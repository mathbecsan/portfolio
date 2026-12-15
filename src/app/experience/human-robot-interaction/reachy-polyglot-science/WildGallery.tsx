"use client";
import { useEffect, useRef } from "react";

/* "In the wild": a mosaic of short silent loops from the sessions.
 * On a mouse, a tile plays while hovered; on touch screens, tiles play while on screen. */
export type WildTile = { src: string; poster: string; caption: string; tag: string; shape?: "wide" | "tall" | "long" };

function Tile({ t }: { t: WildTile }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let reduce = false, hover = true;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      hover = window.matchMedia("(hover: hover)").matches;
    } catch {}
    if (reduce || hover) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.getAttribute("src")) v.src = t.src; v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.4 });
    obs.observe(v);
    return () => obs.disconnect();
  }, [t.src]);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    try { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch {}
    if (!v.getAttribute("src")) v.src = t.src;
    v.play().catch(() => {});
  };
  const stop = () => ref.current?.pause();

  return (
    <figure className={`wg__tile${t.shape ? ` wg__tile--${t.shape}` : ""}`} tabIndex={0}
      onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <video ref={ref} poster={t.poster} muted loop playsInline preload="none" aria-label={t.caption} />
      <span className="wg__tag">{t.tag}</span>
      <span className="wg__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>Play clip</span>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}

export default function WildGallery({ tiles }: { tiles: WildTile[] }) {
  return (
    <div className="wg">
      <style>{WG_CSS}</style>
      {tiles.map((t) => <Tile key={t.src} t={t} />)}
    </div>
  );
}

const WG_CSS = `
  .wg { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: clamp(150px, 15vw, 230px); grid-auto-flow: dense; gap: clamp(10px, 1.2vw, 16px); }
  @media (max-width: 900px) { .wg { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(140px, 30vw, 220px); } }
  .wg__tile { position: relative; margin: 0; overflow: hidden; border-radius: 14px; background: #111; cursor: pointer; isolation: isolate; }
  .wg__tile--wide { grid-column: span 2; grid-row: span 2; }
  .wg__tile--tall { grid-row: span 2; }
  .wg__tile--long { grid-column: span 2; }
  .wg__tile video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.8s cubic-bezier(0.22,1,0.36,1); }
  .wg__tile:hover video, .wg__tile:focus-visible video { transform: scale(1.04); }
  .wg__tile::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.75)); z-index: 1; pointer-events: none; }
  .wg__tag { position: absolute; left: 10px; top: 10px; z-index: 2; padding: 4px 9px; border-radius: 999px; background: rgba(255,253,247,0.92); color: #111;
    font: 800 10.5px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }
  .wg__play { position: absolute; right: 10px; top: 10px; z-index: 2; display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px 4px 6px; border-radius: 999px;
    background: rgba(0,0,0,0.6); color: #fff; font: 700 11px var(--font-body); letter-spacing: 0.06em; transition: opacity 0.25s; }
  .wg__play svg { width: 14px; height: 14px; }
  .wg__tile:hover .wg__play, .wg__tile:focus-visible .wg__play { opacity: 0; }
  @media (hover: none) { .wg__play { display: none; } }
  .wg__tile figcaption { position: absolute; left: 12px; right: 12px; bottom: 10px; z-index: 2; color: #fff; font: 600 13.5px/1.35 var(--font-body); }
  .wg__tile:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) { .wg__tile video { transition: none; } }
`;

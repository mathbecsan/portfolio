"use client";
import { useEffect, useRef, useState } from "react";

/* "In the room": six equal 16:9 loops from the sessions, cut at 720p from the 1080p originals.
 * The grid wipes in tile by tile when it scrolls into view, then every clip plays muted while the
 * grid is on screen. Hovering a tile brings it forward and dims the rest. With reduced motion the
 * tiles show their poster and only play while hovered or focused. */
export type RoomTile = { src: string; poster: string; tag: string; caption: string };

export default function RoomGrid({ tiles }: { tiles: RoomTile[] }) {
  const root = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let r = false;
    try { r = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    setReduce(r);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const vids = root.current?.querySelectorAll("video");
    if (!vids) return;
    vids.forEach((v) => {
      if (inView && !reduce) {
        if (!v.getAttribute("src")) v.src = v.dataset.src ?? "";
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [inView, reduce]);

  const hoverPlay = (v: HTMLVideoElement | null) => {
    if (!v || !reduce) return;
    if (!v.getAttribute("src")) v.src = v.dataset.src ?? "";
    v.play().catch(() => {});
  };

  return (
    <ul ref={root} className="rg" data-in={inView ? "" : undefined}>
      <style>{RG_CSS}</style>
      {tiles.map((t, i) => (
        <li key={t.src} style={{ "--i": i } as React.CSSProperties}>
          <figure
            tabIndex={0}
            onMouseEnter={(e) => hoverPlay(e.currentTarget.querySelector("video"))}
            onFocus={(e) => hoverPlay(e.currentTarget.querySelector("video"))}
            onMouseLeave={(e) => { if (reduce) e.currentTarget.querySelector("video")?.pause(); }}
            onBlur={(e) => { if (reduce) e.currentTarget.querySelector("video")?.pause(); }}
          >
            <video data-src={t.src} poster={t.poster} muted loop playsInline preload="none" aria-label={t.caption} />
            <span className="rg__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <figcaption><b>{t.tag}</b>{t.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

const RG_CSS = `
  .rg { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 18px); }
  @media (max-width: 900px) { .rg { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 540px) { .rg { grid-template-columns: 1fr; } }
  .rg li { clip-path: inset(0 0 100% 0); transform: translateY(18px); opacity: 0;
    transition: clip-path 0.9s cubic-bezier(0.65,0,0.2,1) calc(var(--i) * 90ms), transform 0.9s cubic-bezier(0.22,1,0.36,1) calc(var(--i) * 90ms), opacity 0.5s ease calc(var(--i) * 90ms); }
  .rg[data-in] li { clip-path: inset(0 0 0 0); transform: none; opacity: 1; }
  .rg figure { position: relative; margin: 0; aspect-ratio: 16 / 9; overflow: hidden; background: #111; cursor: pointer; isolation: isolate;
    border: 1px solid rgba(240,237,230,0.16); transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease, filter 0.4s ease, box-shadow 0.4s ease; }
  .rg video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(1.02); transition: transform 1.2s cubic-bezier(0.22,1,0.36,1); }
  .rg figure::after { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 55%, rgba(0,0,0,0.78) 100%); }
  @media (hover: hover) {
    .rg:hover figure { opacity: 0.55; filter: saturate(0.6); }
    .rg li figure:hover, .rg li figure:focus-visible { opacity: 1; filter: none; transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,0,0,0.45), 6px 6px 0 var(--bauhaus-yellow); }
    .rg figure:hover video { transform: scale(1.07); }
  }
  .rg figure:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 3px; }
  .rg__n { position: absolute; left: 12px; top: 10px; z-index: 2; font: 700 12px var(--font-geist-mono), monospace; color: rgba(255,255,255,0.85); letter-spacing: 0.06em; }
  .rg figcaption { position: absolute; left: 14px; right: 14px; bottom: 12px; z-index: 2; display: grid; gap: 4px; color: #fff; font: 600 14px/1.35 var(--font-body); }
  .rg figcaption b { justify-self: start; padding: 3px 8px; background: var(--bauhaus-yellow); color: var(--ink); font: 800 10px var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; }
  @media (prefers-reduced-motion: reduce) {
    .rg li { clip-path: none; transform: none; opacity: 1; transition: none; }
    .rg figure, .rg video { transition: none; }
  }
`;

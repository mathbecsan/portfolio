"use client";

import { useEffect, useRef, useState } from "react";

export type Chapter = { t: number; label: string; note?: string };

/* The final film with a clickable chapter list. Chapters seek and play; the current one is highlighted as it plays. */
export default function FilmPlayer({ src, poster, captions, chapters, title }: {
  src: string; poster: string; captions: string; chapters: Chapter[]; title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(-1);

  useEffect(() => {
    const v = ref.current; if (!v) return;
    const on = () => {
      let i = -1;
      for (let k = 0; k < chapters.length; k++) if (v.currentTime + 0.05 >= chapters[k].t) i = k;
      setNow(v.currentTime > 0 || !v.paused ? i : -1);
    };
    v.addEventListener("timeupdate", on); v.addEventListener("seeked", on);
    return () => { v.removeEventListener("timeupdate", on); v.removeEventListener("seeked", on); };
  }, [chapters]);

  const go = (t: number) => {
    const v = ref.current; if (!v) return;
    v.currentTime = t; void v.play().catch(() => {});
    v.focus({ preventScroll: true });
  };
  const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

  return (
    <div className="gf">
      <div className="gf__screen">
        <video ref={ref} className="gf__video" src={src} poster={poster} controls playsInline preload="none" aria-label={title}>
          <track kind="captions" src={captions} srcLang="en" label="English (sound captions)" />
        </video>
      </div>
      <nav className="gf__chapters" aria-label="Film chapters">
        <ol>
          {chapters.map((c, i) => (
            <li key={c.t}>
              <button type="button" onClick={() => go(c.t)} aria-current={i === now ? "true" : undefined}
                aria-label={`Play from ${fmt(c.t)}: ${c.label}`}>
                <small>{fmt(c.t)}</small><b>{c.label}</b>{c.note ? <span>{c.note}</span> : null}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <style>{`
        .gf { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(240px, 0.75fr); gap: clamp(16px, 2.4vw, 28px); align-items: start; }
        @media (max-width: 900px) { .gf { grid-template-columns: 1fr; } }
        .gf__screen { border: 2px solid var(--gita, #D4E43A); background: #000; box-shadow: 8px 8px 0 var(--bauhaus-red); }
        .gf__video { display: block; width: 100%; aspect-ratio: 16 / 9; background: #000; }
        .gf__video:focus-visible { outline: 3px solid var(--gita, #D4E43A); outline-offset: 3px; }
        .gf__chapters ol { list-style: none; margin: 0; padding: 0; border-top: 2px solid var(--gita, #D4E43A); max-height: min(62vh, 560px); overflow: auto; }
        @media (max-width: 900px) { .gf__chapters ol { max-height: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 480px) { .gf__chapters ol { grid-template-columns: 1fr; } }
        .gf__chapters button { all: unset; box-sizing: border-box; cursor: pointer; display: grid; grid-template-columns: 44px 1fr; column-gap: 10px; width: 100%;
          padding: 10px 10px 10px 8px; border-bottom: 1px solid rgba(240,237,230,0.14); border-left: 4px solid transparent; transition: background 0.15s; }
        .gf__chapters button:hover { background: rgba(240,237,230,0.06); }
        .gf__chapters button:focus-visible { outline: 3px solid var(--gita, #D4E43A); outline-offset: -3px; }
        .gf__chapters button[aria-current="true"] { border-left-color: var(--gita, #D4E43A); background: rgba(212,228,58,0.1); }
        .gf__chapters small { grid-row: span 2; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--gita, #D4E43A); padding-top: 2px; }
        .gf__chapters b { font-family: var(--font-body); font-size: 15px; color: var(--cream); }
        .gf__chapters span { font-family: var(--font-body); font-size: 13px; line-height: 1.45; color: rgba(240,237,230,0.7); }
      `}</style>
    </div>
  );
}

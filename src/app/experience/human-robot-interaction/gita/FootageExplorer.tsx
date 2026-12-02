"use client";

import { useEffect, useRef, useState } from "react";

export type FootageCat = "following" | "obstacles" | "stops" | "bloopers" | "full";
export type FootageItem = {
  v: string; p: string; title: string; cap: string; src: string;
  cats: FootageCat[]; wide?: boolean; sound?: boolean; speed?: string;
};

const FILTERS: { id: "all" | FootageCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "following", label: "Following me" },
  { id: "obstacles", label: "Obstacles" },
  { id: "stops", label: "Stops & mistakes" },
  { id: "bloopers", label: "Bloopers" },
  { id: "full", label: "Whole takes" },
];

/* Every clip from the shoot, filterable. Only one clip plays at a time. */
export default function FootageExplorer({ items, base }: { items: FootageItem[]; base: string }) {
  const [f, setF] = useState<"all" | FootageCat>("all");
  const grid = useRef<HTMLDivElement>(null);
  const shown = f === "all" ? items : items.filter((i) => i.cats.includes(f));
  /* "All" is grouped by each clip's first category, so the library reads in order; a filter shows one flat group. */
  const groups = f === "all"
    ? FILTERS.slice(1).map((x) => ({ id: x.id, label: x.label, items: items.filter((i) => i.cats[0] === x.id) })).filter((g) => g.items.length)
    : [{ id: f, label: FILTERS.find((x) => x.id === f)!.label, items: shown }];
  const count = (id: "all" | FootageCat) => (id === "all" ? items.length : items.filter((i) => i.cats.includes(id)).length);

  useEffect(() => {
    const g = grid.current; if (!g) return;
    const onPlay = (e: Event) => g.querySelectorAll("video").forEach((v) => { if (v !== e.target) v.pause(); });
    g.addEventListener("play", onPlay, true);
    return () => g.removeEventListener("play", onPlay, true);
  }, []);

  return (
    <div className="fx">
      <div className="fx__bar" role="toolbar" aria-label="Filter the footage">
        {FILTERS.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
            {x.label}<span aria-hidden="true">{count(x.id)}</span>
          </button>
        ))}
      </div>
      <p className="fx__status" aria-live="polite">{shown.length} clip{shown.length === 1 ? "" : "s"}{f === "all" ? "" : ` · ${FILTERS.find((x) => x.id === f)?.label}`}</p>
      <div ref={grid}>
        {groups.map((g) => (
          <section key={g.id} className="fx__group" aria-label={g.label}>
            {f === "all" ? <h3 className="fx__h">{g.label} <span>{g.items.length}</span></h3> : null}
            <div className="fx__grid">
              {g.items.map((i) => (
                <figure key={i.v} className={`fx__card${i.wide ? " is-wide" : ""}`}>
                  <video src={`${base}/${i.v}.mp4`} poster={`${base}/${i.p}.jpg`} controls playsInline preload="none" muted={!i.sound} aria-label={i.title} />
                  <figcaption>
                    <span className="fx__meta">{i.src}{i.speed ? ` · ${i.speed}` : ""}{i.sound ? "" : " · no sound"}</span>
                    <b>{i.title}</b>
                    <span>{i.cap}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
      <style>{`
        .fx__bar { display: flex; flex-wrap: wrap; gap: 8px; }
        .fx__bar button { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border: 2px solid var(--ink);
          background: #FFFDF7; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.06em; color: var(--ink); transition: background 0.15s, color 0.15s; }
        .fx__bar button span { font-family: var(--font-geist-mono), monospace; font-size: 11px; font-weight: 500; opacity: 0.65; }
        .fx__bar button:hover { background: #F4F1E8; }
        .fx__bar button[aria-pressed="true"] { background: var(--ink); color: var(--gita, #D4E43A); }
        .fx__bar button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 2px; }
        .fx__status { margin: 14px 0 0; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(31,41,55,0.65); }
        .fx__group + .fx__group { margin-top: clamp(28px, 4vw, 44px); }
        .fx__h { margin: 18px 0 0; padding-top: 10px; border-top: 2px solid var(--ink); font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink); }
        .fx__h span { font-family: var(--font-geist-mono), monospace; font-weight: 500; opacity: 0.6; }
        .fx__grid { margin-top: 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); grid-auto-flow: dense; gap: clamp(12px, 1.6vw, 20px); align-items: start; }
        .fx__card.is-wide { grid-column: span 2; }
        @media (max-width: 520px) { .fx__grid { grid-template-columns: 1fr; } .fx__card.is-wide { grid-column: auto; } }
        .fx__card { border: 2px solid var(--ink); background: #FFFDF7; }
        .fx__card video { display: block; width: 100%; aspect-ratio: 9 / 16; object-fit: cover; background: #000; }
        .fx__card.is-wide video { aspect-ratio: 16 / 9; }
        .fx__card video:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: -3px; }
        .fx__card figcaption { display: grid; gap: 4px; padding: 10px 12px 12px; font-family: var(--font-body); font-size: 13px; line-height: 1.5; color: rgba(31,41,55,0.82); }
        .fx__card b { font-size: 15px; color: var(--ink); }
        .fx__meta { font-family: var(--font-geist-mono), monospace; font-size: 10.5px; letter-spacing: 0.02em; color: rgba(31,41,55,0.55); }
      `}</style>
    </div>
  );
}

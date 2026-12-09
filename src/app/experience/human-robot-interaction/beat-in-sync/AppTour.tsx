"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/* A navigable copy of the Reachoreo web app, made from real screenshots (captured with simulated robots and a
 * recorded dancer as the camera). The tab bar works like the app's own: each tab shows that page, with numbered
 * hotspots that explain what you're looking at. Pages with several frames (the setup wizard, a dance run)
 * get a scrubber, so you can step through the sequence like a flipbook. */

export type Spot = { x: number; y: number; t: string };
export type Frame = { src: string; alt: string; label: string; spots?: Spot[] };
export type TourTab = { id: string; tab: string; n?: number; title: string; d: string; frames: Frame[] };

/** `prefix` keeps ids and #<prefix>-<page> links apart when two tours share a page; `ratio` is the screenshots' aspect. */
export default function AppTour({ tabs, url = "localhost:8080", prefix = "tour", ratio, brand = "Reachoreo", note = "simulated robots" }: {
  tabs: TourTab[]; url?: string; prefix?: string; ratio?: string; brand?: string; note?: string;
}) {
  const [tab, setTabRaw] = useState(0);
  const [f, setF] = useState(0);
  const [spot, setSpot] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const cur = tabs[tab];
  const frame = cur.frames[Math.min(f, cur.frames.length - 1)];
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const setTab = (j: number) => { setTabRaw(j); setF(0); setSpot(null); setPlaying(false); };

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => setF((v) => (v + 1) % cur.frames.length), 1400);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [playing, cur.frames.length]);
  /* preload the frames of the open tab so scrubbing is instant */
  useEffect(() => { cur.frames.forEach((fr) => { const i = new Image(); i.src = fr.src; }); }, [cur]);

  /* links anywhere on the page to #tour-<page id> open that page of the tour and bring the tour into view */
  const root = useRef<HTMLDivElement>(null);
  const openRef = useRef<(id: string) => void>(() => {});
  useEffect(() => { openRef.current = (id: string) => { const j = tabs.findIndex((t) => t.id === id); if (j >= 0) setTab(j); }; });
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.(`a[href^='#${prefix}-']`) as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      openRef.current(a.getAttribute("href")!.slice(prefix.length + 2));
      let reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
      root.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [prefix]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const j = (i + n + tabs.length) % tabs.length;
    setTab(j);
    document.getElementById(`${prefix}-tab-${tabs[j].id}`)?.focus();
  };

  return (
    <div className="at-wrap" ref={root}>
    <nav className="at-jump" aria-label="Pages of the app">
      <span>{tabs.length} pages to explore</span>
      {tabs.map((t, i) => (
        <button key={t.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>{t.tab}</button>
      ))}
    </nav>
    <div className="at">
      <div className="at-win">
        <div className="at-chrome" aria-hidden="true">
          <span className="at-lights"><i /><i /><i /></span>
          <span className="at-url">{url}{cur.id === "home" ? "/" : `/${cur.id}`}</span>
          <span className="at-live">{note}</span>
        </div>
        <div className="at-nav" role="tablist" aria-label="Reachoreo app pages">
          <span className="at-brand" aria-hidden="true"><i />{brand}</span>
          {tabs.map((t, i) => (
            <button key={t.id} id={`${prefix}-tab-${t.id}`} type="button" role="tab" aria-selected={tab === i} aria-controls={`${prefix}-screen`}
              tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => onTabKey(e, i)}>
              {t.n !== undefined && <span className="at-n">{t.n}</span>}{t.tab}
            </button>
          ))}
        </div>
        <div id={`${prefix}-screen`} role="tabpanel" aria-label={cur.title} className="at-screen" style={ratio ? { aspectRatio: ratio } : undefined}>
          <img key={frame.src} src={frame.src} alt={frame.alt} decoding="async" />
          {frame.spots?.map((s, i) => (
            <button key={i} type="button" className={`at-spot ${spot === i ? "is-on" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` } as CSSProperties}
              aria-label={`Note ${i + 1}: ${s.t}`} aria-expanded={spot === i} onClick={() => setSpot(spot === i ? null : i)}>
              {i + 1}
              {spot === i && <span className={`at-tip ${s.x > 60 ? "is-left" : ""}`} role="note">{s.t}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="at-side">
        <p className="at-kicker">{cur.n !== undefined ? `Step ${cur.n}` : "Page"} · {cur.tab}</p>
        <h3 className="at-title">{cur.title}</h3>
        <p className="at-d">{cur.d}</p>
        {frame.spots && frame.spots.length > 0 && (
          <ol className="at-notes">
            {frame.spots.map((s, i) => (
              <li key={i}><button type="button" aria-pressed={spot === i} onClick={() => setSpot(spot === i ? null : i)}><b>{i + 1}</b>{s.t}</button></li>
            ))}
          </ol>
        )}
        {cur.frames.length > 1 && (
          <div className="at-scrub">
            <div className="at-scrub__row">
              <button type="button" className="at-play" onClick={() => setPlaying(!playing)} aria-pressed={playing}>
                {playing ? "❚❚ Pause" : "▶ Play"}
              </button>
              <span className="at-scrub__label">{f + 1} / {cur.frames.length} · {frame.label}</span>
            </div>
            <input type="range" min={0} max={cur.frames.length - 1} step={1} value={f}
              onChange={(e) => { setPlaying(false); setSpot(null); setF(Number(e.target.value)); }}
              aria-label={`Scrub through ${cur.title}`} aria-valuetext={frame.label} />
            <div className="at-ticks" aria-hidden="true">
              {cur.frames.map((fr, i) => <span key={fr.src} className={i <= f ? "on" : ""} />)}
            </div>
          </div>
        )}
        <div className="at-steps">
          <button type="button" disabled={tab === 0} onClick={() => setTab(tab - 1)}>← {tab > 0 ? tabs[tab - 1].tab : "Start"}</button>
          <button type="button" disabled={tab === tabs.length - 1} onClick={() => setTab(tab + 1)}>{tab < tabs.length - 1 ? tabs[tab + 1].tab : "End"} →</button>
        </div>
      </div>
    </div>
    </div>
  );
}

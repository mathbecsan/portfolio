"use client";
import { useState, type ReactNode } from "react";
import { Player } from "./Crew";

/* A night-blue reel: one big player with sound and native controls, and a numbered side list of clips with
 * durations. Below it, a row of extra cards (videos or photos). Picking a clip loads it and plays it. */

export type ReelItem = { id: string; title: string; src: string; poster: string; dur: string; alt: string; vtt?: string; meta?: string; body?: ReactNode };
export type ReelExtra = { title: string; cap: ReactNode; alt: string; src: string; poster?: string; dur?: string };

export function Reel({ title, note, items, extrasTitle, extras, listLabel = "Reaction clips", bare = false }: { title?: ReactNode; note?: ReactNode; items: ReelItem[]; extrasTitle?: ReactNode; extras?: ReelExtra[]; listLabel?: string; bare?: boolean }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const it = items[i];
  return (
    <div className={`rc-reel${bare ? " rc-reel--bare" : ""}`}>
      {title && (
        <div className="rc-reel__top">
          <i aria-hidden="true" />
          <h3>{title}</h3>
          <span aria-hidden="true" />
        </div>
      )}
      <div className="rc-reel__grid">
        <div className="rc-reel__stage">
          <video key={it.id} className="cs-video" src={it.src} poster={it.poster} controls playsInline preload="none" autoPlay={auto} aria-label={it.alt}>
            {it.vtt && <track kind="captions" src={it.vtt} srcLang="en" label="English" default />}
          </video>
          <p className="rc-reel__now" aria-live="polite"><b>{String(i + 1).padStart(2, "0")}</b> {it.title} · {it.dur}{it.meta ? ` · ${it.meta}` : ""}</p>
          {(it.body ?? note) && <div className="rc-reel__note">{it.body ?? note}</div>}
        </div>
        <ol className="rc-reel__list" aria-label={listLabel}>
          {items.map((x, n) => (
            <li key={x.id}>
              <button type="button" aria-pressed={n === i} onClick={() => { setAuto(true); setI(n); }}>
                <span className="rc-reel__thumb">
                  <img src={x.poster} alt="" loading="lazy" decoding="async" />
                  {n === i && <i aria-hidden="true">▶</i>}
                  <em>{x.dur}</em>
                </span>
                <span className="rc-reel__txt"><b>{String(n + 1).padStart(2, "0")}</b>{x.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      {extras && extras.length > 0 && (
        <>
          {extrasTitle && <h4 className="rc-reel__h4">{extrasTitle}</h4>}
          <ul className="rc-reel__extras">
            {extras.map((x) => (
              <li key={x.title}>
                {x.poster
                  ? <Player clip={{ src: x.src, poster: x.poster }} alt={x.alt} label="Play video" className="rc-reel__media" />
                  : <div className="rc-reel__media"><img src={x.src} alt={x.alt} loading="lazy" decoding="async" /></div>}
                <p><b>{x.title}</b>{x.dur && <em>{x.dur}</em>}</p>
                <small>{x.cap}</small>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

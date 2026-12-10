"use client";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import type { Clip } from "./Players";

/* "Four places at Stanford" (light half) beside "In the headset" (dark half).
 * Places: four color blocks in a 2×2 tab list (arrow keys move, Home/End jump); the chosen place shows large
 * below with its name and note. Headset: two clips that wait on their poster until "Play video" is pressed. */

export type Place = { id: string; name: string; bg: string; fg: string; img: string; alt: string; body: ReactNode };
export type HeadsetClip = { title: string; note: string; color: string; clip: Clip; alt: string };

const cv = (o: Record<string, string>) => o as CSSProperties;

function HeadsetVideo({ c }: { c: HeadsetClip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  return (
    <figure className="rc-hs__fig">
      <div className="rc-hs__media">
        <video ref={ref} className="cs-video" src={c.clip.src} poster={c.clip.poster} muted loop playsInline preload="none"
          aria-label={c.alt} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={toggle} />
      </div>
      <figcaption>
        <div><b>{c.title}</b><span>{c.note}</span></div>
        <button type="button" className="rc-hs__play" onClick={toggle} aria-pressed={playing}>
          {playing ? "Pause video" : "Play video"}<i aria-hidden="true">{playing ? "❚❚" : "▶"}</i><span className="rc-sr">: {c.title}</span>
        </button>
      </figcaption>
    </figure>
  );
}

export function PlacesPanel({ places, clips }: { places: Place[]; clips: HeadsetClip[] }) {
  const [i, setI] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + places.length) % places.length; setI(k); tabs.current[k]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 2, ArrowUp: i - 2, Home: 0, End: places.length - 1 };
    if (e.key in map) { e.preventDefault(); go(map[e.key]); }
  };
  const p = places[i];

  return (
    <div className="rc-pp">
      <div className="rc-pp__light">
        <span className="rc-pp__mark" aria-hidden="true"><i /><i /></span>
        <h3 className="rc-pp__h">Four places at Stanford</h3>
        <div className="rc-pp__tabs" role="tablist" aria-label="Places at Stanford" onKeyDown={onKey}>
          {places.map((pl, k) => (
            <button key={pl.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`place-${pl.id}`}
              aria-selected={k === i} aria-controls="place-panel" tabIndex={k === i ? 0 : -1}
              style={cv({ "--bg": pl.bg, "--fg": pl.fg })} onClick={() => setI(k)}>
              {pl.name}
            </button>
          ))}
        </div>
        <div className="rc-pp__panel" id="place-panel" role="tabpanel" aria-labelledby={`place-${p.id}`}>
          <figure className="rc-pp__img"><img key={p.id} src={p.img} alt={p.alt} loading="lazy" decoding="async" /></figure>
          <h4>{p.name}</h4>
          <div className="rc-pp__body">{p.body}</div>
        </div>
        <span className="rc-pp__corner" aria-hidden="true" />
      </div>

      <div className="rc-pp__dark">
        <h3 className="rc-pp__h">In the headset</h3>
        {clips.map((c) => <HeadsetVideo key={c.title} c={c} />)}
      </div>
    </div>
  );
}

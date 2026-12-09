"use client";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Loop, type Clip } from "./Players";

/* "Four places at Stanford" + "In the headset", on a light Bauhaus panel.
 * The four places are colored blocks (a tab list: arrow keys move between them, Home/End jump); the chosen
 * place shows in a framed picture with its name and note beside it. Below, two headset clips with bold captions. */

export type Place = { id: string; name: string; bg: string; fg: string; img: string; alt: string; body: ReactNode };
export type HeadsetClip = { title: string; note: string; color: string; clip: Clip; alt: string };

const cv = (o: Record<string, string>) => o as CSSProperties;

export function PlacesPanel({ places, clips }: { places: Place[]; clips: HeadsetClip[] }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + places.length) % places.length; setI(k); tabs.current[k]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: places.length - 1 };
    if (e.key in map) { e.preventDefault(); go(map[e.key]); }
  };
  const p = places[i];

  return (
    <div className="rc-places">
      <span className="rc-places__sun" aria-hidden="true" />
      <h3 className="rc-places__h">Four places at Stanford</h3>
      <div className="rc-places__grid">
        <div className="rc-places__tabs" role="tablist" aria-label="Places at Stanford" aria-orientation="vertical" onKeyDown={onKey}>
          {places.map((pl, k) => (
            <button key={pl.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`place-${pl.id}`}
              aria-selected={k === i} aria-controls="place-panel" tabIndex={k === i ? 0 : -1}
              style={cv({ "--bg": pl.bg, "--fg": pl.fg })} onClick={() => setI(k)}>
              {pl.name}
            </button>
          ))}
        </div>
        <figure className="rc-places__img" style={{ margin: 0 }}>
          <img key={p.id} src={p.img} alt={p.alt} loading="lazy" decoding="async" />
        </figure>
        <div className="rc-places__copy" id="place-panel" role="tabpanel" aria-labelledby={`place-${p.id}`}>
          <p className="rc-places__n">{String(i + 1).padStart(2, "0")} / {String(places.length).padStart(2, "0")}</p>
          <h4>{p.name}</h4>
          <div className="rc-places__body">{p.body}</div>
          <span className="rc-places__shapes" aria-hidden="true"><i /><i /></span>
        </div>
      </div>

      <div className="rc-headset">
        <h3 className="rc-headset__h">In the{" "}<br />headset<span aria-hidden="true"><i /><i /></span></h3>
        {clips.map((c) => (
          <figure key={c.title} className="rc-headset__fig" style={cv({ "--c": c.color })}>
            <div className="rc-headset__media"><Loop src={c.clip.src} poster={c.clip.poster} label={c.alt} /></div>
            <figcaption><b>{c.title}</b><span>{c.note}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

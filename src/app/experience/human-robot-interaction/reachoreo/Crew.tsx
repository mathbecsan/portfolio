"use client";
import { useRef, useState, type ReactNode } from "react";
import type { Clip } from "./Players";

/* "Companion robots, honest bodies" and "Moods, pause and results" on a light panel.
 * Companions: a stage that waits on its poster until its play button is pressed, and a grid of names that
 * switches it (aria-pressed buttons). "All five" plays the crew preview with its music.
 * Moods: three titled cards; each still plays in place when its button is pressed. */

export type Companion = { id: string; name: string; title: string; body: ReactNode; clip: Clip; alt: string; sound?: boolean; play: string };
export type Card3 = { title: string; cap: string; clip: Clip; alt: string };

export function Player({ clip, alt, sound, label, className }: { clip: Clip; alt: string; sound?: boolean; label: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  return (
    <div className={className}>
      <video ref={ref} className="cs-video" src={clip.src} poster={clip.poster} muted={!sound} loop={!sound} playsInline preload="none"
        aria-label={alt} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onClick={toggle} />
      <button type="button" className="rc-pv" onClick={toggle} aria-pressed={playing}>
        <i aria-hidden="true">{playing ? "❚❚" : "▶"}</i>{label && <span>{playing ? "Pause" : label}</span>}
        {!label && <span className="rc-sr">{playing ? "Pause" : "Play"}: {alt}</span>}
      </button>
    </div>
  );
}

export function CrewPanel({ companions, cards }: { companions: Companion[]; cards: Card3[] }) {
  const [id, setId] = useState(companions[0].id);
  const c = companions.find((x) => x.id === id) ?? companions[0];
  return (
    <div className="rc-crew">
      <h3 className="rc-crew__h"><i aria-hidden="true" />Companion robots, honest bodies</h3>
      <div className="rc-crew__grid">
        <Player key={c.id} clip={c.clip} alt={c.alt} sound={c.sound} label={c.play} className="rc-crew__stage" />
        <div className="rc-crew__copy" aria-live="polite">
          <h4>{c.title}</h4>
          <div className="rc-crew__body">{c.body}</div>
          <ul className="rc-crew__names" aria-label="Choose a companion">
            {companions.map((x) => (
              <li key={x.id}><button type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}</button></li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="rc-crew__h rc-crew__h--sq"><i aria-hidden="true" />Moods, pause and results</h3>
      <ul className="rc-moods">
        {cards.map((k) => (
          <li key={k.title}>
            <div className="rc-moods__box">
              <h4>{k.title}</h4>
              <Player clip={k.clip} alt={k.alt} label="" className="rc-moods__media" />
            </div>
            <p>{k.cap}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";
import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Loop, type Clip } from "./Players";

/* "Four ways to play" and "Eight levels" on one light panel.
 * Modes: a 2×2 grid; "Watch gameplay" unfolds the mode's clip and description inside its cell (a disclosure
 * with aria-expanded, animated by grid rows, instant with reduced motion).
 * Levels: still thumbnails; a click opens one shared player (native <dialog>: Escape closes it, focus returns to
 * the thumbnail) that plays the level's recording with its music. */

export type Mode = { id: string; name: string; line: string; color: string; tag: string; title: string; body: ReactNode; clip: Clip; alt: string };
export type Level = { style: string; song: string; by: string; color: string; sound: Clip; thumb: string; licensed?: boolean };

const cv = (o: Record<string, string>) => o as CSSProperties;

function ModeCell({ md }: { md: Mode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li style={cv({ "--c": md.color })} className={open ? "is-open" : undefined}>
      <h4><i aria-hidden="true" />{md.name}</h4>
      <p>{md.line}</p>
      <button type="button" className="rc-demo" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="rc-demo__ico" aria-hidden="true">{open ? "▲" : "▼"}</span>{open ? "Hide gameplay" : "Watch gameplay"}<span className="rc-sr"> of {md.name}</span>
      </button>
      <div id={id} className="rc-unfold" role="region" aria-label={`${md.name} gameplay`} data-open={open}>
        <div className="rc-unfold__in">
          {open && (
            <>
              <div className="rc-unfold__media"><Loop src={md.clip.src} poster={md.clip.poster} label={md.alt} /></div>
              <p className="rc-unfold__k">{md.tag}</p>
              <h5>{md.title}</h5>
              <div className="rc-unfold__body">{md.body}</div>
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export function PlayPanel({ modes, levels, levelsIntro }: { modes: Mode[]; levels: Level[]; levelsIntro: ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<(Level & { n: number }) | null>(null);
  const open = (l: Level, n: number) => { setCur({ ...l, n }); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  return (
    <div className="rc-play">
      <h3 className="rc-play__h"><i className="rc-play__dot" aria-hidden="true" />Four ways to play</h3>
      <ul className="rc-modes">
        {modes.map((md) => <ModeCell key={md.id} md={md} />)}
      </ul>

      <h3 className="rc-play__h rc-play__h--sq"><i className="rc-play__dot" aria-hidden="true" />Eight levels, eight styles</h3>
      <div className="rc-play__intro">{levelsIntro}</div>
      <ul className="rc-levels">
        {levels.map((l, i) => (
          <li key={l.style} style={cv({ "--c": l.color })}>
            <button type="button" onClick={() => open(l, i + 1)}>
              <span className="rc-levels__img">
                <img src={l.thumb} alt="" loading="lazy" decoding="async" />
                <span className="rc-levels__play" aria-hidden="true">▶</span>
                <span className="rc-levels__tag">♪ Sound</span>
              </span>
              <b>{l.style}</b>
              <span className="rc-levels__song">{l.song}</span>
              <span className="rc-sr"> — play the level with sound</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} className="rc-modal" aria-label={cur ? `${cur.style} level: ${cur.song}` : "Level"} onClose={() => setCur(null)}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {cur && (
          <div className="rc-modal__in" style={cv({ "--c": cur.color })}>
            <div className="rc-modal__media">
              {/* Opened by a click, so the browser allows it to start with sound. */}
              <video className="cs-video" src={cur.sound.src} poster={cur.sound.poster} controls autoPlay playsInline preload="auto"
                aria-label={`${cur.style} level played with the coach and two Reachys, with its music`} />
            </div>
            <div className="rc-modal__copy">
              <p className="rc-modal__k">Level {cur.n} · {cur.style}</p>
              <h3>{cur.song}</h3>
              <p>{cur.song}, by {cur.by}.{cur.licensed ? " A licensed song, used here as part of the game’s documentation." : " Free music, CC BY 4.0."}</p>
              <p>Every beat compares your arms with the coach’s and rates you Excellent, Great, Nice, OK or Miss.</p>
            </div>
            <button type="button" className="rc-modal__x" onClick={close} aria-label="Close">✕</button>
          </div>
        )}
      </dialog>
    </div>
  );
}

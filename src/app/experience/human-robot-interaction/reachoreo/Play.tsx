"use client";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Loop, type Clip } from "./Players";

/* "Four ways to play" and "Eight levels" on one light panel.
 * Modes are a 2×2 grid; levels are a grid of still posters. Nothing autoplays here: "Watch demo" or a level
 * opens one shared modal player (native <dialog>: Escape closes it, focus is trapped and returns to the button). */

export type Mode = { id: string; name: string; line: string; color: string; tag: string; title: string; body: ReactNode; clip: Clip; alt: string };
export type Level = { style: string; song: string; by: string; color: string; clip: Clip; thumb: string; licensed?: boolean };

type Open = { kicker: string; title: string; color: string; body?: ReactNode; clip: Clip; alt: string };

const cv = (o: Record<string, string>) => o as CSSProperties;

export function PlayPanel({ modes, levels, levelsIntro }: { modes: Mode[]; levels: Level[]; levelsIntro: ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<Open | null>(null);
  const open = (o: Open) => { setCur(o); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  return (
    <div className="rc-play">
      <h3 className="rc-play__h"><i className="rc-play__dot" aria-hidden="true" />Four ways to play</h3>
      <ul className="rc-modes">
        {modes.map((md) => (
          <li key={md.id} style={cv({ "--c": md.color })}>
            <h4><i aria-hidden="true" />{md.name}</h4>
            <p>{md.line}</p>
            <button type="button" className="rc-demo" onClick={() => open({ kicker: md.tag, title: md.title, color: md.color, body: md.body, clip: md.clip, alt: md.alt })}>
              <span aria-hidden="true">▶</span>Watch demo<span className="rc-sr"> of {md.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <h3 className="rc-play__h rc-play__h--sq"><i className="rc-play__dot" aria-hidden="true" />Eight levels, eight styles</h3>
      <div className="rc-play__intro">{levelsIntro}</div>
      <ul className="rc-levels">
        {levels.map((l, i) => (
          <li key={l.style} style={cv({ "--c": l.color })}>
            <button type="button" onClick={() => open({ kicker: `Level ${i + 1} · ${l.style}`, title: `${l.song}`, color: l.color, clip: l.clip, alt: `${l.style} level: the coach dances in front of the player while ratings appear on each beat`,
              body: <p>{l.song}, by {l.by}.{l.licensed ? " A licensed song, so this clip plays without sound." : " Free music, CC BY 4.0."}</p> })}>
              <span className="rc-levels__img">
                <img src={l.thumb} alt="" loading="lazy" decoding="async" />
                <span className="rc-levels__play" aria-hidden="true">▶</span>
                {l.licensed && <span className="rc-levels__tag">Muted</span>}
              </span>
              <b>{l.style}</b>
              <span className="rc-levels__song">{l.song}</span>
              <span className="rc-sr"> — watch the level</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} className="rc-modal" aria-label={cur?.title ?? "Demo"} onClose={() => setCur(null)}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        {cur && (
          <div className="rc-modal__in" style={cv({ "--c": cur.color })}>
            <div className="rc-modal__media">
              <Loop src={cur.clip.src} poster={cur.clip.poster} label={cur.alt} />
            </div>
            <div className="rc-modal__copy">
              <p className="rc-modal__k">{cur.kicker}</p>
              <h3>{cur.title}</h3>
              {cur.body}
            </div>
            <button type="button" className="rc-modal__x" onClick={close} aria-label="Close">✕</button>
          </div>
        )}
      </dialog>
    </div>
  );
}

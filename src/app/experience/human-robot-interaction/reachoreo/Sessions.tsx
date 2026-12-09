"use client";
import { useId, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Loop, type PItem } from "./Players";

/* Playtest sessions on a Bauhaus board: an illustration fills the stage until a clip is picked. Three colored
 * session tabs (yellow: first sessions, blue: pre-showcase, red: after the showcase) unfold their clips on
 * hover (mouse) or click/tap (everyone); picking a clip plays it in the stage, with an optional sound version. */

export type PSession = { id: string; name: string; note: string; color: string; items: PItem[] };

export function SessionsPanel({ title, sub, art, artAlt, intro, sessions }: {
  title: ReactNode; sub: ReactNode; art: string; artAlt: string; intro: ReactNode; sessions: PSession[];
}) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(null);
  const [cur, setCur] = useState<{ s: number; i: number } | null>(null);
  const [sound, setSound] = useState(false);
  const it = cur ? sessions[cur.s].items[cur.i] : null;
  const ses = cur ? sessions[cur.s] : null;
  const hover = (n: number) => (e: PointerEvent) => { if (e.pointerType === "mouse") setOpen(n); };
  const pick = (s: number, i: number) => { setCur({ s, i }); setSound(false); };

  return (
    <div className="rc-ps2" style={{ "--c": ses?.color ?? "var(--r)" } as CSSProperties}>
      <div className="rc-ps2__top">
        <span className="rc-ps2__sun" aria-hidden="true" />
        <h3 className="rc-ps2__h">{title}</h3>
        <p className="rc-ps2__sub">{sub}</p>
      </div>

      <div className="rc-ps2__stage">
        <span className="rc-ps2__bar" aria-hidden="true" />
        <div className="rc-ps2__media" key={it ? `${it.id}-${sound}` : "art"}>
          {!it ? <img src={art} alt={artAlt} decoding="async" loading="lazy" />
            : sound && it.full
              ? <video className="cs-video" src={it.full.src} poster={it.full.poster} controls autoPlay playsInline aria-label={`${it.alt}, with sound`} />
              : <Loop src={it.clip.src} poster={it.clip.poster} label={it.alt} fit={it.portrait ? "contain" : undefined} />}
        </div>
        <div className="rc-ps2__copy" aria-live="polite">
          {!it || !ses ? (
            <>
              <h4>Three sessions, one game</h4>
              <div className="rc-ps2__body">{intro}</div>
              <p className="rc-ps2__hint"><span aria-hidden="true">▼</span> Hover over or tap a session below to see its clips.</p>
            </>
          ) : (
            <>
              <p className="rc-ps2__k"><i style={{ background: ses.color }} aria-hidden="true" />{ses.name} · {cur!.i + 1} of {ses.items.length}</p>
              <h4>{it.title}</h4>
              {it.body && <div className="rc-ps2__body">{it.body}</div>}
              <div className="rc-ps2__btns">
                {it.full && (
                  <button type="button" className="rc-ps2__play" onClick={() => setSound((v) => !v)} aria-pressed={sound}>
                    <span aria-hidden="true">{sound ? "■" : "▶"}</span>{sound ? "Back to the silent loop" : "Play with sound"}
                  </button>
                )}
                <button type="button" className="rc-ps2__back" onClick={() => { setCur(null); setSound(false); }}>Show the illustration</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rc-ps2__tabs">
        {sessions.map((s, n) => (
          <button key={s.id} type="button" className="rc-ps2__tab" style={{ "--s": s.color } as CSSProperties}
            aria-expanded={open === n} aria-controls={`${uid}-drawer`}
            onPointerEnter={hover(n)} onClick={() => setOpen(open === n ? null : n)}>
            <i aria-hidden="true" />
            <span><b>{s.name}</b><small>{s.note}</small><u>{open === n ? "Hide clips ▲" : `Browse ${s.items.length} clip${s.items.length === 1 ? "" : "s"} ▼`}</u></span>
          </button>
        ))}
      </div>
      <div id={`${uid}-drawer`} className="rc-unfold rc-ps2__drawer" data-open={open !== null}>
        <div className="rc-unfold__in">
          {open !== null && (
            <ol className="rc-ps2__clips" aria-label={`${sessions[open].name} clips`} style={{ "--s": sessions[open].color } as CSSProperties}>
              {sessions[open].items.map((p, i) => (
                <li key={p.id}>
                  <button type="button" onClick={() => pick(open, i)} aria-pressed={cur?.s === open && cur.i === i}>
                    <img src={p.clip.poster} alt="" loading="lazy" decoding="async" />
                    <span><b>{String(i + 1).padStart(2, "0")}</b>{p.title}{p.full && <em> · sound</em>}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

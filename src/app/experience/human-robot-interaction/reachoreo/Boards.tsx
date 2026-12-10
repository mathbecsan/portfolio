"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Loop } from "./Players";
import { css } from "./lib";

/* Shared bits ─────────────────────────────────────────────────────────────── */
export type Med = { src: string; alt: string; poster?: string };

function Media({ x, className = "" }: { x: Med; className?: string }) {
  return x.poster
    ? <Loop src={x.src} poster={x.poster} label={x.alt} fit="cover" className={className} />
    : <img className={className} src={x.src} alt={x.alt} loading="lazy" decoding="async" />;
}

/** Roving-tabindex keyboard support for a horizontal or vertical tablist. */
function useTabs(n: number, vertical = false) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const next = { [vertical ? "ArrowDown" : "ArrowRight"]: i + 1, [vertical ? "ArrowUp" : "ArrowLeft"]: i - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const k = (next + n) % n;
    setI(k);
    refs.current[k]?.focus();
  };
  return { i, setI, refs, onKey };
}

/* 4.3 · Risks: pick a risk, see its cost and reward side by side ─────────── */
export type Risk = { t: string; color: string; media: Med; cost: string; reward: string };

export function RiskBoard({ items }: { items: Risk[] }) {
  const { i, setI, refs, onKey } = useTabs(items.length, true);
  const uid = useId();
  const r = items[i];
  return (
    <div className="rc-rk">
      <div className="rc-rk__list" role="tablist" aria-label="Risks" aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((x, n) => (
          <button key={x.t} ref={(el) => { refs.current[n] = el; }} type="button" role="tab" id={`${uid}-t${n}`} aria-controls={`${uid}-p`}
            aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} style={css({ "--c": x.color })}>
            <b>{String(n + 1).padStart(2, "0")}</b><span>{x.t}</span>
          </button>
        ))}
      </div>
      <div className="rc-rk__stage" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${i}`} style={css({ "--c": r.color })}>
        <div className="rc-rk__media"><Media key={r.t} x={r.media} /></div>
        <div className="rc-rk__body">
          <p className="rc-rk__k">Risk {i + 1} of {items.length}</p>
          <h4>{r.t}</h4>
          <div className="rc-rk__pair">
            <div className="rc-rk__cost"><span><i aria-hidden="true">▼</i>What it cost</span><p>{r.cost}</p></div>
            <div className="rc-rk__gain"><span><i aria-hidden="true">▲</i>What it gave back</span><p>{r.reward}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4.4 · Technical and artistic: three tabs of media cards ──────────────────── */
export type TCard = { who: string; from?: string; to?: string; media: Med; text: ReactNode };
export type TGroup = { title: string; short: string; color: string; arrow: "→" | "↔"; cards: TCard[] };

export function TensionBoard({ groups, close, label = "How technical and artistic concerns met" }: { groups: TGroup[]; close?: ReactNode; label?: string }) {
  const { i, setI, refs, onKey } = useTabs(groups.length);
  const uid = useId();
  const g = groups[i];
  return (
    <div className="rc-tn" style={css({ "--c": g.color })}>
      <div className="rc-tn__tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {groups.map((x, n) => (
          <button key={x.title} ref={(el) => { refs.current[n] = el; }} type="button" role="tab" id={`${uid}-t${n}`} aria-controls={`${uid}-p`}
            aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} style={css({ "--c": x.color })}>
            <b>{x.short}</b><span>{x.title}</span><em>{x.cards.length}</em>
          </button>
        ))}
      </div>
      <ul className="rc-tn__grid" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${i}`} data-n={g.cards.length}>
        {g.cards.map((c) => (
          <li key={c.who}>
            <div className="rc-tn__media"><Media x={c.media} /></div>
            <div className="rc-tn__txt">
              <h4>{c.who}</h4>
              {c.from && (c.to
                ? <p className="rc-tn__flip"><span>{c.from}</span><i aria-label={g.arrow === "→" ? "became" : "against"}>{g.arrow}</i><span>{c.to}</span></p>
                : <p className="rc-tn__flip"><span className="rc-tn__tag">{c.from}</span></p>)}
              <p>{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {close && <p className="rc-tn__close">{close}</p>}
    </div>
  );
}

/* 5.1 · Readings: a shelf of spines and one open reading ───────────────────── */
export type Reading = { id: string; color: string; author: string; title: string; source: ReactNode; why: ReactNode; points: ReactNode[]; quote?: ReactNode; quoteBy?: string; media: Med; mediaCap: string };

export function Shelf({ items }: { items: Reading[] }) {
  const { i, setI, refs, onKey } = useTabs(items.length);
  const uid = useId();
  const r = items[i];
  return (
    <div className="rc-sh">
      <div className="rc-sh__spines" role="tablist" aria-label="Readings" onKeyDown={onKey}>
        {items.map((x, n) => (
          <button key={x.id} ref={(el) => { refs.current[n] = el; }} type="button" role="tab" id={`${uid}-t${n}`} aria-controls={`${uid}-p`}
            aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} style={css({ "--c": x.color })}>
            <small>{x.author}</small><b>{x.title}</b>
          </button>
        ))}
      </div>
      <article className="rc-sh__open" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${i}`} style={css({ "--c": r.color })}>
        <div className="rc-sh__txt">
          <p className="rc-sh__k">{r.author}</p>
          <h4>{r.title}</h4>
          <p className="rc-sh__src">{r.source}</p>
          <p className="rc-sh__why">{r.why}</p>
          <ol className="rc-sh__pts">{r.points.map((p, n) => <li key={n}><span>{p}</span></li>)}</ol>
          {r.quote && <blockquote><p>{r.quote}</p>{r.quoteBy && <cite>{r.quoteBy}</cite>}</blockquote>}
        </div>
        <figure className="rc-sh__fig">
          <div className="rc-sh__media"><Media key={r.id} x={r.media} /></div>
          <figcaption><b>In Reachoreo</b>{r.mediaCap}</figcaption>
        </figure>
      </article>
    </div>
  );
}

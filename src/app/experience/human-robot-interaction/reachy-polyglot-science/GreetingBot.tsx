"use client";

import { useEffect, useRef, useState } from "react";
import ReachyBot from "./ReachyBot";

/* Reachy says hello in each Polyglot Science language. Scrolling through the hero steps through them (and back up
 * again); each change gets a little antenna wiggle, the [happy] gesture. The dots pick a language by hand. */
export type Greeting = { hi: string; lang: string; gloss?: string };

export default function GreetingBot({ greetings }: { greetings: Greeting[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [scrollIdx, setScrollIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const last = useRef(0);
  const idx = picked ?? scrollIdx;

  useEffect(() => {
    // Inside a block marked data-greet-scope, step through the languages while that block crosses the
    // viewport; otherwise (in a hero header) while the header scrolls away.
    const scope = box.current?.closest<HTMLElement>("[data-greet-scope]");
    const el = scope ?? box.current?.closest("header") ?? box.current; if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const raw = scope ? (window.innerHeight * 0.85 - r.top) / Math.max(1, r.height + window.innerHeight * 0.35) : -r.top / Math.max(1, r.height * 0.75);
      const p = Math.max(0, Math.min(0.999, raw));
      const i = Math.floor(p * greetings.length);
      if (i !== last.current) { last.current = i; setScrollIdx(i); setPicked(null); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, [greetings.length]);

  const g = greetings[idx];
  return (
    <div ref={box} className="gb">
      <div className="gb__bubble" lang={g.lang === "Quechua" ? "qu" : g.lang === "Aymara" ? "ay" : undefined}>
        <b key={idx}>{g.hi}</b>
        <small>{g.lang}{g.gloss ? ` · ${g.gloss}` : ""}</small>
      </div>
      <ReachyBot key={idx} gesture="hello" className="gb__bot" />
      <div className="gb__dots" role="group" aria-label="Choose a greeting language">
        {greetings.map((x, i) => (
          <button key={x.lang} type="button" aria-pressed={i === idx} aria-label={`${x.lang}: ${x.hi}`} onClick={() => setPicked(i)}>
            <span>{x.lang.slice(0, 2)}</span>
          </button>
        ))}
      </div>
      <style>{`
        .gb { position: relative; display: grid; justify-items: center; gap: 10px; }
        .gb__bot { width: min(220px, 60%); }
        .gb__bubble { position: relative; justify-self: stretch; text-align: center; padding: 14px 18px 12px; background: #FFFDF7; color: var(--ink, #1F2937);
          border: 3px solid var(--ink, #1F2937); box-shadow: 6px 6px 0 var(--bauhaus-yellow, #FBBF24); min-height: 86px; display: grid; align-content: center; gap: 2px; }
        .gb__bubble::after { content: ""; position: absolute; left: 50%; bottom: -15px; width: 22px; height: 22px; margin-left: -11px; background: #FFFDF7;
          border-right: 3px solid var(--ink, #1F2937); border-bottom: 3px solid var(--ink, #1F2937); transform: rotate(45deg); }
        .gb__bubble b { display: block; font-family: var(--font-display, var(--font-bebas)), sans-serif; font-size: clamp(32px, 3.6vw, 46px); line-height: 1; letter-spacing: 0.01em;
          animation: gb-in 0.35s cubic-bezier(.2,.8,.2,1) both; }
        .gb__bubble small { font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.65; }
        @keyframes gb-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .gb__dots { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
        .gb__dots button { min-width: 40px; height: 40px; padding: 0 6px; cursor: pointer; font: 700 11px var(--font-geist-mono), monospace; letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--cream, #F0EDE6); background: transparent; border: 2px solid rgba(240,237,230,0.35); transition: border-color 0.15s, background 0.15s, color 0.15s, transform 0.12s; }
        .gb__dots button:hover { border-color: var(--bauhaus-yellow, #FBBF24); color: var(--bauhaus-yellow, #FBBF24); }
        .gb__dots button:active { transform: translateY(1px); }
        .gb__dots button[aria-pressed="true"] { background: var(--bauhaus-yellow, #FBBF24); border-color: var(--bauhaus-yellow, #FBBF24); color: var(--ink, #1F2937); }
        .gb__dots button:focus-visible { outline: 3px solid var(--bauhaus-yellow, #FBBF24); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .gb__bubble b { animation: none; } .gb__dots button { transition: none; } }
      `}</style>
    </div>
  );
}

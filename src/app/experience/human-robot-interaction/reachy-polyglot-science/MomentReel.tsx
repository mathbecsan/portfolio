"use client";
import { useRef, useState } from "react";

/* Interactive reel of real conversations with Reachy.
 * Pick a moment → the clip plays with sound and its transcript follows along;
 * click any line to jump there. Spanish/Portuguese lines carry an English gloss. */

export type Line = { t: number; who: "P" | "R" | "R2" | "note"; text: string; en?: string };
export type Moment = {
  id: string; title: string; theme: string;
  lang: string; blurb: string; src: string; poster: string; lines: Line[];
};

const PALETTE = ["var(--bauhaus-red)", "var(--bauhaus-blue)", "var(--bauhaus-yellow)", "var(--ink)", "#F472B6"];
const WHO: Record<Line["who"], string> = { P: "Participant", R: "Reachy", R2: "Reachy 2", note: "Note" };

export default function MomentReel({ moments, label = "moments" }: { moments: Moment[]; label?: string }) {
  const themes = [...new Set(moments.map((x) => x.theme))];
  const THEMES = ["All", ...themes];
  const COLOR = (t: string) => PALETTE[themes.indexOf(t) % PALETTE.length];
  const [theme, setTheme] = useState("All");
  const [id, setId] = useState(moments[0].id);
  const [time, setTime] = useState(0);
  const [english, setEnglish] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  const list = moments.filter((m) => theme === "All" || m.theme === theme);
  const m = moments.find((x) => x.id === id) ?? moments[0];
  const active = m.lines.reduce((a, l, i) => (l.t <= time + 0.2 ? i : a), -1);

  const pick = (next: string) => {
    setId(next);
    setTime(0);
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  };
  const seek = (t: number) => {
    const v = video.current; if (!v) return;
    v.currentTime = t; v.play().catch(() => {});
  };

  return (
    <div className="reel">
      <style>{REEL_CSS}</style>
      <div className="reel__filters" role="toolbar" aria-label={`Filter ${label} by theme`}>
        {THEMES.map((t) => (
          <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>{t}</button>
        ))}
        <label className="reel__toggle">
          <input type="checkbox" checked={english} onChange={(e) => setEnglish(e.target.checked)} /> English gloss
        </label>
      </div>

      <div className="reel__grid">
        <ol className="reel__list" aria-label="Moments">
          {list.map((x, i) => (
            <li key={x.id}>
              <button type="button" aria-current={x.id === id ? "true" : undefined} onClick={() => pick(x.id)}
                style={{ "--c": COLOR(x.theme) } as React.CSSProperties}>
                <img src={x.poster} alt="" loading="lazy" decoding="async" />
                <span>
                  <small>{String(i + 1).padStart(2, "0")} · {x.theme} · {x.lang}</small>
                  <b>{x.title}</b>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="reel__stage">
          <video key={m.id} ref={video} src={m.src} poster={m.poster} controls playsInline preload="metadata"
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} aria-label={m.title} />
          <p key={`b-${m.id}`} className="reel__blurb">{m.blurb}</p>
          <ol key={`s-${m.id}`} className="reel__script" aria-label="Transcript">
            {m.lines.map((l, i) => (
              <li key={i} className={`is-${l.who}${i === active ? " is-on" : ""}`}>
                <button type="button" onClick={() => seek(l.t)}>
                  <span className="reel__who">{WHO[l.who]}</span>
                  <span className="reel__text">
                    {l.text}
                    {english && l.en && <em>{l.en}</em>}
                  </span>
                  <span className="reel__t">{Math.floor(l.t / 60)}:{String(Math.floor(l.t % 60)).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const REEL_CSS = `
  .reel__filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 20px; }
  .reel__filters button { padding: 8px 14px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); cursor: pointer;
    font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
  .reel__filters button[aria-pressed="true"] { background: var(--ink); color: var(--cream); }
  .reel__toggle { margin-left: auto; display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-body); font-size: 13px; font-weight: 700; }
  .reel__grid { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.5fr); gap: clamp(18px, 2.6vw, 32px); align-items: start; }
  @media (max-width: 900px) { .reel__grid { grid-template-columns: 1fr; } .reel__toggle { margin-left: 0; } }
  .reel__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; max-height: 760px; overflow-y: auto; }
  @media (max-width: 900px) { .reel__list { grid-auto-flow: column; grid-auto-columns: 78%; overflow-x: auto; max-height: none; scroll-snap-type: x mandatory; } .reel__list li { scroll-snap-align: start; } }
  .reel__list button { width: 100%; display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: center; padding: 8px; text-align: left; cursor: pointer;
    border: 2px solid var(--ink); background: #FFFDF7; color: var(--charcoal); transition: transform 0.15s, box-shadow 0.15s; }
  .reel__list button:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--c); }
  .reel__list button[aria-current="true"] { box-shadow: 6px 6px 0 var(--c); background: #fff; }
  .reel__list img { width: 96px; aspect-ratio: 16 / 9; object-fit: cover; display: block; border: 1px solid var(--ink); }
  .reel__list small { display: block; font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); margin-bottom: 3px; }
  .reel__list b { font-family: var(--font-body); font-size: 15px; line-height: 1.3; }
  .reel__stage video { width: 100%; aspect-ratio: 16 / 9; display: block; background: #000; border: 2px solid var(--ink); animation: reel-in 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  .reel__blurb, .reel__script { animation: reel-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.08s both; }
  @keyframes reel-in { from { opacity: 0; transform: scale(0.985); filter: brightness(0.6); } to { opacity: 1; transform: none; filter: none; } }
  @keyframes reel-up { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .reel__list button { transition: transform 0.2s, box-shadow 0.25s, background 0.2s !important; }
  @media (prefers-reduced-motion: reduce) { .reel__stage video, .reel__blurb, .reel__script { animation: none; } }
  .reel__blurb { font-family: var(--font-body); font-size: 15px; line-height: 1.6; margin: 12px 0 14px; color: rgba(31,41,55,0.8); }
  .reel__script { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .reel__script button { width: 100%; display: grid; grid-template-columns: 92px 1fr auto; gap: 12px; text-align: left; padding: 10px 12px; cursor: pointer;
    background: transparent; border: 0; border-left: 4px solid transparent; color: inherit; font: inherit; transition: background 0.2s, border-color 0.2s; }
  .reel__script button:hover { background: rgba(31,41,55,0.05); }
  .reel__script .is-on button { background: #FFF3DE; border-left-color: var(--bauhaus-red); }
  .reel__script .is-R.is-on button { border-left-color: var(--bauhaus-blue); }
  .reel__who { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; padding-top: 3px; }
  .is-R2 .reel__who { color: #DB2777; } .is-R2.is-on button { border-left-color: #DB2777; }
  .is-R .reel__who { color: var(--bauhaus-blue); } .is-P .reel__who { color: var(--bauhaus-red); } .is-note .reel__who { color: rgba(31,41,55,0.5); }
  .reel__text { font-family: var(--font-body); font-size: 16px; line-height: 1.5; }
  .is-note .reel__text { font-style: italic; color: rgba(31,41,55,0.65); font-size: 14px; }
  .reel__text em { display: block; margin-top: 3px; font-style: normal; font-size: 14px; color: rgba(31,41,55,0.6); }
  .reel__t { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.5); padding-top: 4px; }
`;

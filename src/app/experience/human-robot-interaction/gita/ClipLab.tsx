"use client";

import { useEffect, useRef, useState } from "react";
import { MiniGitaTop } from "./MiniGita";

/* One observation clip you can scrub. Moments and spans are read off the footage frame by frame (see page.tsx);
 * nothing here is measured. Drag the bar, use the arrow keys, or press a moment. It plays muted while on screen
 * until the visitor takes over, and waits for a press with reduced motion.
 * Overlays: "turn" is a dial of which way Gita faces (clip 02); "route" draws both of our paths over the frame (clip 03). */

export type Moment = { t: number; label: string; alert?: boolean };
export type Span = { from: number; to: number; label: string };
type Props = {
  src: string; poster: string; label: string; dur: number;
  moments: Moment[]; spans?: Span[];
  /** maps clip time to the source recording's clock, e.g. { start: 52, rate: 4 } */
  clock?: { start: number; rate: number };
  tall?: boolean; overlay?: "turn" | "route";
};

const mmss = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(s % 1 ? 1 : 0).padStart(s % 1 ? 4 : 2, "0")}`;
const fmt = (t: number) => `0:${t.toFixed(1).padStart(4, "0")}`;
const ease = (f: number) => (f < 0.5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f));

export default function ClipLab({ src, poster, label, dur: dur0, moments, spans = [], clock, tall = false, overlay }: Props) {
  const vid = useRef<HTMLVideoElement>(null);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(dur0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [trace, setTrace] = useState(true);
  const user = useRef(false); // once the visitor scrubs or presses play/pause, autoplay stops managing it
  const raf = useRef(0);

  useEffect(() => {
    const v = vid.current; if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => { setT(v.currentTime); raf.current = v.paused ? 0 : requestAnimationFrame(tick); };
    const onPlay = () => { setPlaying(true); cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(tick); };
    const onPause = () => { setPlaying(false); setT(v.currentTime); };
    const onMeta = () => { if (v.duration && isFinite(v.duration)) setDur(v.duration); };
    const onSeeked = () => setT(v.currentTime);
    v.addEventListener("play", onPlay); v.addEventListener("pause", onPause);
    v.addEventListener("loadedmetadata", onMeta); v.addEventListener("seeked", onSeeked);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) { v.src = src; v.load(); }
        if (!user.current && !reduce) v.play().catch(() => {});
      } else v.pause();
    }, { rootMargin: "120px 0px" });
    io.observe(v);
    return () => {
      io.disconnect(); cancelAnimationFrame(raf.current);
      v.removeEventListener("play", onPlay); v.removeEventListener("pause", onPause);
      v.removeEventListener("loadedmetadata", onMeta); v.removeEventListener("seeked", onSeeked);
    };
  }, [src]);

  useEffect(() => { if (vid.current) vid.current.playbackRate = slow ? 0.5 : 1; }, [slow]);

  const seek = (s: number) => {
    const v = vid.current; if (!v) return;
    user.current = true;
    if (!v.src) { v.src = src; v.load(); }
    v.pause();
    v.currentTime = Math.max(0, Math.min(dur - 0.01, s));
    setT(v.currentTime);
  };
  const toggle = () => {
    const v = vid.current; if (!v) return;
    user.current = true;
    if (!v.src) { v.src = src; v.load(); }
    if (v.paused) void v.play().catch(() => {}); else v.pause();
  };

  const idx = moments.reduce((a, m, i) => (t + 0.02 >= m.t ? i : a), 0);
  const cur = moments[idx];
  const span = spans.find((s) => t >= s.from && t < s.to);
  const pct = (s: number) => `${((s / dur) * 100).toFixed(2)}%`;
  const stamp = (s: number) => (clock ? mmss(clock.start + s * clock.rate) : fmt(s));

  return (
    <div className={`cl${tall ? " cl--tall" : ""}${span ? " is-alert" : ""}`}>
      <div className="cl__stage">
        <video ref={vid} poster={poster} muted loop playsInline preload="none" aria-label={label} onClick={toggle} />
        {overlay === "turn" && <TurnDial t={t} />}
        {overlay === "route" && trace && <RouteTrace t={t} />}
        {span && <span className="cl__flag" aria-hidden="true">{span.label}</span>}
        <p className="cl__now" aria-live="polite"><b>{String(idx + 1).padStart(2, "0")}</b>{cur.label}</p>
      </div>

      <div className="cl__side">
        <div className="cl__ctl">
          <button type="button" className="cl__btn" onClick={toggle} aria-label={playing ? "Pause clip" : "Play clip"}>
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          </button>
          <div className="cl__track">
            {spans.map((s) => <span key={s.from} className="cl__span" style={{ left: pct(s.from), width: pct(Math.min(dur, s.to) - s.from) }} aria-hidden="true" />)}
            {moments.map((m) => <span key={m.t} className={`cl__tick${m.alert ? " cl__tick--alert" : ""}`} style={{ left: pct(m.t) }} aria-hidden="true" />)}
            <span className="cl__fill" style={{ width: pct(t) }} aria-hidden="true" />
            <input type="range" min={0} max={dur} step={0.05} value={t} aria-label={`Scrub through: ${label}`}
              aria-valuetext={`${stamp(t)}: ${cur.label}`} onChange={(e) => seek(Number(e.target.value))} />
          </div>
          <span className="cl__time">{stamp(t)}</span>
          <button type="button" className={`cl__tog${slow ? " is-on" : ""}`} aria-pressed={slow} onClick={() => setSlow((s) => !s)} title="Half speed">½×</button>
          {overlay === "route" && (
            <button type="button" className={`cl__tog cl__tog--wide${trace ? " is-on" : ""}`} aria-pressed={trace} onClick={() => setTrace((s) => !s)}>Routes</button>
          )}
        </div>
        {(spans.length > 0 || overlay === "route") && (
          <p className="cl__legend">
            {spans.length > 0 && <span><i className="cl__sw cl__sw--span" />{[...new Set(spans.map((s) => s.label))].join(" · ")}</span>}
            {overlay === "route" && <span><i className="cl__sw cl__sw--me" />Me <i className="cl__sw cl__sw--g" />Gita · traced from the footage about once a second</span>}
          </p>
        )}
        <ol className="cl__moments">
          {moments.map((m, i) => (
            <li key={m.t}>
              <button type="button" className={`${i === idx ? "is-on" : ""}${m.alert ? " is-alert" : ""}`} aria-current={i === idx ? "step" : undefined} onClick={() => seek(m.t + 0.02)}>
                <small>{stamp(m.t)}</small><span>{m.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

/* ── clip 02: which way Gita faces, from above. Toward the camera until the spin (5.5–6.9 s), then toward me. ── */
const SPIN: [number, number] = [5.5, 6.9];
function TurnDial({ t }: { t: number }) {
  const h = t <= SPIN[0] ? 90 : t >= SPIN[1] ? 0 : 90 - 90 * ease((t - SPIN[0]) / (SPIN[1] - SPIN[0]));
  const spinning = t > SPIN[0] && t < SPIN[1];
  return (
    <div className="cl__dial" aria-hidden="true">
      <svg viewBox="-40 -40 80 80">
        <circle r="34" className="cl__ring" />
        <path d="M0 -34V-28M34 0H28M0 34V28M-34 0H-28" className="cl__ticks" />
        <text y="-18" className="cl__lbl">wall</text>
        <text y="25" className="cl__lbl">camera</text>
        <MiniGitaTop heading={h} size={0.95} />
      </svg>
      <span>{spinning ? "Spinning" : t >= SPIN[1] ? "Facing me" : "Facing camera"}</span>
    </div>
  );
}

/* ── clip 03: where each of us is on the floor, in the frame's own 1280×720 pixels. Gita's points come from finding
 * its chartreuse shell in each frame (4 per second, bottom edge where it meets the floor); mine are my feet, picked
 * by hand once a second. Where a table base hides Gita's wheels, I used the frame by eye instead. ── */
type P = [number, number, number];
const ME: P[] = [[0, 610, 570], [1, 590, 490], [2, 590, 450], [3, 650, 550], [4, 646, 550], [5, 660, 540], [6, 660, 540], [7, 670, 550], [8, 600, 480], [9, 560, 540], [10, 540, 540], [11, 580, 540], [12, 580, 540]];
const GT: P[] = [[0, 504, 660], [0.5, 520, 640], [1, 564, 612], [1.5, 584, 596], [2, 596, 584], [3, 592, 580], [4, 596, 580], [4.75, 604, 570], [5.25, 594, 568], [6, 594, 566], [7, 590, 560], [10.25, 590, 560], [11, 592, 562], [12, 592, 562]];
const upTo = (pts: P[], t: number) => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const [pt, x, y] = pts[i];
    if (pt <= t) { out.push([x, y]); continue; }
    const [qt, qx, qy] = pts[i - 1] ?? pts[0], f = pt === qt ? 0 : (t - qt) / (pt - qt);
    out.push([qx + (x - qx) * f, qy + (y - qy) * f]);
    break;
  }
  return out;
};
const d = (pts: [number, number][]) => (pts.length ? "M" + pts.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join(" L") : "");
function RouteTrace({ t }: { t: number }) {
  const me = upTo(ME, t), g = upTo(GT, t), m = me[me.length - 1], gg = g[g.length - 1];
  return (
    <svg className="cl__trace" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={d(ME.map(([, x, y]) => [x, y]))} className="cl__ghost" />
      <path d={d(GT.map(([, x, y]) => [x, y]))} className="cl__ghost cl__ghost--g" />
      <path d={d(me)} className="cl__path" />
      <path d={d(g)} className="cl__path cl__path--g" />
      {m && <circle cx={m[0]} cy={m[1]} r="11" className="cl__dot" />}
      {gg && <circle cx={gg[0]} cy={gg[1]} r="12" className="cl__dot cl__dot--g" />}
    </svg>
  );
}

const CSS = `
  .cl { --line: #0E0F0A; display: grid; gap: 12px; }
  .cl__stage { position: relative; border: 2px solid var(--line); background: #000; overflow: hidden; transition: box-shadow 0.2s; }
  .cl.is-alert .cl__stage { box-shadow: 8px 8px 0 var(--bauhaus-red, #E63329); }
  .cl__stage video { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; cursor: pointer; }
  .cl--tall .cl__stage video { aspect-ratio: 9 / 16; }
  .cl__flag { position: absolute; top: 10px; left: 10px; padding: 4px 9px; background: var(--bauhaus-red, #E63329); color: #fff; border: 2px solid var(--line);
    font: 700 11px var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; }
  .cl__now { position: absolute; left: 10px; bottom: 10px; right: 10px; margin: 0; display: flex; gap: 10px; align-items: baseline; max-width: max-content;
    padding: 8px 12px; background: rgba(14,15,10,0.84); color: #F0EDE6; font-family: var(--font-body); font-size: clamp(13px, 1.3vw, 16px); font-weight: 700; line-height: 1.3; }
  .cl__now b { font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--gita, #D4E43A); }
  .cl__ctl { display: flex; align-items: center; gap: 10px; }
  .cl__btn, .cl__tog { flex: none; height: 40px; min-width: 40px; padding: 0 10px; display: grid; place-items: center; cursor: pointer; font: 700 14px var(--font-body);
    background: #FFFDF7; color: var(--line); border: 2px solid var(--line); transition: background 0.15s, transform 0.12s, box-shadow 0.15s; }
  .cl__tog--wide { font-size: 13px; padding: 0 12px; }
  .cl__btn:hover, .cl__tog:hover { background: var(--gita, #D4E43A); transform: translate(-2px, -2px); box-shadow: 3px 3px 0 var(--line); }
  .cl__btn:active, .cl__tog:active { transform: translate(1px, 1px); box-shadow: none; }
  .cl__tog.is-on { background: var(--line); color: var(--gita, #D4E43A); }
  .cl__track { position: relative; flex: 1; min-width: 0; height: 40px; }
  .cl__track::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 10px; margin-top: -5px; background: #E6E1D3; border: 2px solid var(--line); }
  .cl__span { position: absolute; top: 50%; height: 10px; margin-top: -5px; background: repeating-linear-gradient(45deg, var(--bauhaus-red, #E63329) 0 4px, transparent 4px 8px); border-block: 2px solid var(--line); pointer-events: none; }
  .cl__tick { position: absolute; top: 50%; width: 2px; height: 18px; margin: -9px 0 0 -1px; background: var(--line); pointer-events: none; }
  .cl__tick--alert { background: var(--bauhaus-red, #E63329); }
  .cl__fill { position: absolute; left: 0; top: 50%; height: 10px; margin-top: -5px; background: var(--gita, #D4E43A); border: 2px solid var(--line); mix-blend-mode: multiply; pointer-events: none; }
  .cl__track input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; background: transparent; cursor: ew-resize; -webkit-appearance: none; appearance: none; }
  .cl__track input::-webkit-slider-runnable-track { background: transparent; height: 40px; }
  .cl__track input::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 30px; margin-top: 5px; background: var(--gita, #D4E43A); border: 2px solid var(--line); box-shadow: 3px 3px 0 var(--line); transition: transform 0.12s; }
  .cl__track input::-moz-range-thumb { width: 14px; height: 26px; background: var(--gita, #D4E43A); border: 2px solid var(--line); border-radius: 0; box-shadow: 3px 3px 0 var(--line); }
  .cl__track input:hover::-webkit-slider-thumb, .cl__track input:active::-webkit-slider-thumb { transform: scaleY(1.12); }
  .cl__track input:focus-visible { outline: 3px solid var(--bauhaus-blue, #3B82F6); outline-offset: 3px; }
  .cl__btn:focus-visible, .cl__tog:focus-visible, .cl__moments button:focus-visible { outline: 3px solid var(--bauhaus-blue, #3B82F6); outline-offset: 2px; }
  .cl__time { flex: none; font-family: var(--font-geist-mono), monospace; font-size: 12px; min-width: 6ch; font-variant-numeric: tabular-nums; }
  .cl__legend { margin: -2px 0 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font: 500 11px/1.5 var(--font-geist-mono), monospace; opacity: 0.75; }
  .cl__sw { display: inline-block; width: 16px; height: 9px; margin-right: 6px; vertical-align: -1px; border: 1.5px solid var(--line); }
  .cl__sw--span { background: repeating-linear-gradient(45deg, var(--bauhaus-red, #E63329) 0 3px, transparent 3px 6px); }
  .cl__sw--me { height: 0; border-width: 3px 0 0; border-color: #F0EDE6; box-shadow: 0 0 0 1.5px var(--line); }
  .cl__sw--g { height: 0; border-width: 5px 0 0; border-color: var(--gita, #D4E43A); box-shadow: 0 0 0 1.5px var(--line); margin-left: 8px; }
  .cl__moments { list-style: none; padding: 0; margin: 2px 0 0; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 8px; }
  .cl__moments button { width: 100%; height: 100%; min-height: 44px; text-align: left; cursor: pointer; display: grid; gap: 4px; align-content: start; padding: 10px 10px 12px;
    font: 600 13px/1.35 var(--font-body); color: var(--line); background: transparent; border: 0; border-top: 3px solid rgba(14,15,10,0.25); transition: border-color 0.15s, background 0.15s; }
  .cl__moments small { font: 500 11px var(--font-geist-mono), monospace; opacity: 0.6; }
  .cl__moments button:hover { border-top-color: var(--line); background: rgba(212,228,58,0.25); }
  .cl__moments button.is-on { border-top-color: var(--gita, #D4E43A); background: rgba(212,228,58,0.22); box-shadow: inset 0 3px 0 var(--line); }
  .cl__moments button.is-alert small { color: var(--bauhaus-red, #E63329); opacity: 1; }
  .cl__moments button.is-on.is-alert { border-top-color: var(--bauhaus-red, #E63329); box-shadow: inset 0 3px 0 var(--bauhaus-red, #E63329); }
  .cl--tall { grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(14px, 2vw, 24px); align-items: start; }
  .cl--tall .cl__side { display: grid; gap: 12px; }
  .cl--tall .cl__moments { grid-auto-flow: row; grid-auto-columns: auto; gap: 0; }
  .cl--tall .cl__moments button { grid-template-columns: 6ch 1fr; padding: 9px 6px; }
  .cl:not(.cl--tall) .cl__side { display: grid; gap: 12px; }
  .cl__dial { position: absolute; top: 10px; right: 10px; width: clamp(78px, 11vw, 112px); display: grid; justify-items: center; gap: 2px; padding: 6px 6px 8px;
    background: rgba(14,15,10,0.78); border: 2px solid rgba(240,237,230,0.4); color: #F0EDE6; font: 10px var(--font-geist-mono), monospace; letter-spacing: 0.06em; text-transform: uppercase; }
  .cl.is-alert .cl__dial { border-color: var(--bauhaus-red, #E63329); }
  .cl__dial svg { width: 100%; height: auto; display: block; }
  .cl__ring { fill: none; stroke: rgba(240,237,230,0.35); stroke-width: 1.5; stroke-dasharray: 3 4; }
  .cl__ticks { stroke: rgba(240,237,230,0.6); stroke-width: 1.5; }
  .cl__lbl { fill: rgba(240,237,230,0.55); font-size: 7px; text-anchor: middle; font-family: inherit; letter-spacing: 0.08em; }
  .cl__trace { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .cl__ghost { fill: none; stroke: rgba(255,255,255,0.35); stroke-width: 3; stroke-dasharray: 2 10; stroke-linecap: round; stroke-linejoin: round; }
  .cl__ghost--g { stroke: rgba(212,228,58,0.5); }
  .cl__path { fill: none; stroke: #F0EDE6; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 3px rgba(0,0,0,0.8)); }
  .cl__path--g { stroke: var(--gita, #D4E43A); stroke-width: 9; opacity: 0.9; }
  .cl__dot { fill: #F0EDE6; stroke: var(--line); stroke-width: 3; }
  .cl__dot--g { fill: var(--gita, #D4E43A); }
  @media (max-width: 700px) {
    .cl__moments, .cl--tall .cl__moments { grid-auto-flow: row; grid-auto-columns: auto; gap: 0; }
    .cl__moments button { grid-template-columns: 6ch 1fr; padding: 9px 4px; }
    .cl__now { font-size: 13px; }
    .cl--tall { grid-template-columns: 1fr; }
    .cl--tall .cl__stage { max-width: 280px; justify-self: center; width: 100%; }
    .cl__ctl { flex-wrap: wrap; } .cl__track { flex-basis: calc(100% - 110px); }
  }
  @media (prefers-reduced-motion: reduce) { .cl__stage, .cl__btn, .cl__tog, .cl__moments button, .cl__track input::-webkit-slider-thumb { transition: none; } }
`;

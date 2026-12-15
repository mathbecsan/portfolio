"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { RIPPLE, SPHERE_FPS, SWELL } from "./sphereData";
import { LANGS } from "./voices";

/* Interactive parts of the Pʰår̃ølâ p̚ar̃ádøxá case study:
 *   VoiceIndex  — the 13 languages in the piece, grouped by family or by writing system
 *   CameraRoll  — the three weeks as the camera roll recorded them (capture times, Pacific)
 *   SphereScore — the REAPER session clip with sound, synced to the visualiser's two inputs */

/* ── Voices ─────────────────────────────────────────────────────────── */



const GROUPS = {
  family: { label: "Language family", order: ["Indo-European", "Niger–Congo", "Quechuan", "Arawakan", "Sino-Tibetan", "Austroasiatic", "Koreanic", "Japonic"] },
  script: { label: "Writing system", order: ["Latin", "Devanagari", "Sinhala", "Han characters", "Hangul", "Kana & kanji"] },
} as const;
type GroupKey = keyof typeof GROUPS;

export function VoiceIndex() {
  const [by, setBy] = useState<GroupKey>("family");
  const g = GROUPS[by];
  return (
    <div className="pp-voices">
      <div className="pp-voices__bar" role="group" aria-label="Group the languages by">
        <span>Group by</span>
        {(Object.keys(GROUPS) as GroupKey[]).map((k) => (
          <button key={k} type="button" aria-pressed={by === k} onClick={() => setBy(k)}>{GROUPS[k].label}</button>
        ))}
      </div>
      <div className="pp-voices__rows">
        {g.order.map((name) => {
          const langs = LANGS.filter((l) => (by === "family" ? l.family : l.script) === name);
          return (
            <div className="pp-voices__row" key={name}>
              <p className="pp-voices__label"><b>{name}</b><span>{langs.length}</span></p>
              <ul className="pp-voices__tiles">
                {langs.map((l) => (
                  <li key={l.en} className="pp-tile">
                    <span className="pp-tile__native" lang={l.en === "English" ? "en" : undefined}>{l.native}</span>
                    <span className="pp-tile__en">{l.en}</span>
                    <span className="pp-tile__voice">Voice: {l.voice}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Camera roll ────────────────────────────────────────────────────── */

const ROLL = [
  { d: 5, date: "Sep 5", time: "11:39 am – 1:27 pm", t: "Field trip", s: "Hyde Street Studios, San Francisco: mic locker, live room, console." },
  { d: 11, date: "Sep 11", time: "2:14 – 3:15 pm", t: "By the bay", s: "Another trip: San Francisco Bay and the Golden Gate." },
  { d: 12, date: "Sep 12", time: "11:42 am", t: "Class", s: "Practising with an Omnichord." },
  { d: 16, date: "Sep 16", time: "7:59 – 8:41 pm", t: "Late session", s: "Cutting and placing voices in REAPER." },
  { d: 17, date: "Sep 17", time: "6:26 pm", t: "Concert", s: "The listening room, set up for a concert." },
  { d: 18, date: "Sep 18", time: "4:14 – 4:25 pm", t: "Final presentation", s: "Showcase day, and the piece’s first audience." },
];
const D0 = 4, D1 = 19;

export function CameraRoll() {
  return (
    <div className="pp-roll">
      <div className="pp-roll__axis" aria-hidden="true">
        {Array.from({ length: D1 - D0 + 1 }, (_, i) => D0 + i).map((d) => (
          <span key={d} className="pp-roll__tick" style={{ left: `${((d - D0) / (D1 - D0)) * 100}%` }}>{d % 2 === 0 ? d : ""}</span>
        ))}
        {ROLL.map((e, i) => (
          <span key={e.d} className="pp-roll__dot" style={{ left: `${((e.d - D0) / (D1 - D0)) * 100}%` }}>{i + 1}</span>
        ))}
        <span className="pp-roll__month">September 2025</span>
      </div>
      <ol className="pp-roll__list">
        {ROLL.map((e, i) => (
          <li key={e.d}>
            <span className="pp-roll__n" aria-hidden="true">{i + 1}</span>
            <p className="pp-roll__when"><b>{e.date}</b> · {e.time}</p>
            <p className="pp-roll__t">{e.t}</p>
            <p className="pp-roll__s">{e.s}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Sphere score ───────────────────────────────────────────────────── */

const N = SWELL.length;
const T0 = 0.5 / SPHERE_FPS;
const DUR = 25;
const tOf = (i: number) => T0 + i / SPHERE_FPS;
const idxOf = (t: number) => Math.max(0, Math.min(N - 1, Math.round((t - T0) * SPHERE_FPS)));
const fmt = (t: number) => `0:${t.toFixed(1).padStart(4, "0")}`;

/* chart geometry (viewBox units) */
const W = 960, H = 300, ML = 44, MR = 14, MT = 14, MB = 34;
const Y0 = 6, Y1 = 34;
const sx = (t: number) => ML + (t / DUR) * (W - ML - MR);
const sy = (r: number) => MT + (1 - (r - Y0) / (Y1 - Y0)) * (H - MT - MB);
const clampR = (r: number) => Math.max(Y0, Math.min(Y1, r));

const LINE = SWELL.map((s, i) => `${i ? "L" : "M"}${sx(tOf(i)).toFixed(1)},${sy(20 + s).toFixed(1)}`).join("");
const BAND = (() => {
  const up = SWELL.map((s, i) => `${sx(tOf(i)).toFixed(1)},${sy(clampR(20 + s + 10 * RIPPLE[i])).toFixed(1)}`);
  const dn = SWELL.map((s, i) => `${sx(tOf(i)).toFixed(1)},${sy(clampR(20 + s - 10 * RIPPLE[i])).toFixed(1)}`).reverse();
  return `M${up.join("L")}L${dn.join("L")}Z`;
})();

/* Per-second averages for the table view. */
const SECONDS = Array.from({ length: DUR }, (_, s) => {
  const idx = SWELL.map((_, i) => i).filter((i) => tOf(i) >= s && tOf(i) < s + 1);
  const a = (arr: number[]) => idx.reduce((sum, i) => sum + arr[i], 0) / Math.max(1, idx.length);
  return { s, swell: a(SWELL), ripple: a(RIPPLE) };
});

/* A 2D slice of the sphere drawn from the same two numbers. The wobble stands in for the
 * visualiser's simplex noise: a few sine waves, scaled by the ripple value. */
function MiniSphere({ swell, ripple, t }: { swell: number; ripple: number; t: number }) {
  const R = 20 + swell;
  const pts: string[] = [];
  for (let k = 0; k < 120; k++) {
    const a = (k / 120) * Math.PI * 2;
    const n = 0.5 * Math.sin(3 * a + t * 1.3) + 0.3 * Math.sin(5 * a - t * 0.7) + 0.2 * Math.sin(7 * a + t * 2.1);
    const r = R + n * 10 * ripple;
    pts.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
  }
  const spin = t * 0.35;
  return (
    <svg className="pp-mini" viewBox="-45 -45 90 90" role="img"
      aria-label={`Sphere slice: radius ${R.toFixed(1)}, ripple up to ±${(10 * ripple).toFixed(1)}`}>
      <circle r="20" className="pp-mini__rest" />
      {[0, 1, 2, 3].map((m) => {
        const c = Math.abs(Math.cos(spin + (m * Math.PI) / 4));
        return <ellipse key={m} rx={(R * c).toFixed(2)} ry={R.toFixed(2)} className="pp-mini__wire" />;
      })}
      {[-0.5, 0, 0.5].map((h) => (
        <ellipse key={h} cy={(h * R).toFixed(2)} rx={(R * Math.sqrt(1 - h * h)).toFixed(2)} ry={(R * Math.sqrt(1 - h * h) * 0.28).toFixed(2)} className="pp-mini__wire" />
      ))}
      <polygon points={pts.join(" ")} className="pp-mini__edge" />
    </svg>
  );
}

export function SphereScore({ src, poster }: { src: string; poster: string }) {
  const vid = useRef<HTMLVideoElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    let raf = 0;
    const tick = () => { setT(v.currentTime); if (!v.paused && !v.ended) raf = requestAnimationFrame(tick); };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const sync = () => setT(v.currentTime);
    v.addEventListener("play", start);
    v.addEventListener("seeked", sync);
    v.addEventListener("timeupdate", sync);
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("play", start);
      v.removeEventListener("seeked", sync);
      v.removeEventListener("timeupdate", sync);
    };
  }, []);

  const i = hover ?? idxOf(t);
  const swell = SWELL[i], ripple = RIPPLE[i];

  const idxFromPointer = (e: { clientX: number }) => {
    const box = plot.current!.getBoundingClientRect();
    const fx = ((e.clientX - box.left) / box.width) * W;
    return idxOf(((fx - ML) / (W - ML - MR)) * DUR);
  };
  const seek = (sec: number) => {
    const v = vid.current;
    const s = Math.max(0, Math.min(DUR - 0.1, sec));
    if (v) { if (v.preload === "none" && v.readyState === 0) v.load(); v.currentTime = s; }
    setT(s);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === "ArrowRight") { e.preventDefault(); seek(t + step); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); seek(t - step); }
    else if (e.key === "Home") { e.preventDefault(); seek(0); }
    else if (e.key === "End") { e.preventDefault(); seek(DUR - 0.1); }
  };

  const hx = sx(tOf(i));
  const tipLeft = Math.max(12, Math.min(88, (hx / W) * 100));

  return (
    <div className="pp-score">
      <div className="pp-score__top">
        <figure className="pp-score__video">
          <video ref={vid} src={src} poster={poster} controls preload="none" playsInline
            aria-label="Screen recording of the REAPER session playing the first 25 seconds of the piece, with sound" />
          <figcaption>The REAPER session playing the opening, with sound. The chart follows the clip.</figcaption>
        </figure>
        <div className="pp-score__readout">
          <MiniSphere swell={swell} ripple={ripple} t={tOf(i)} />
          <p className="pp-score__time">{fmt(tOf(i))}</p>
          <div className="pp-meter">
            <p><span>Swell</span><b>+{swell.toFixed(1)}</b></p>
            <div className="pp-meter__track"><i style={{ width: `${(swell / 14) * 100}%` }} /></div>
            <small>loudest band below 12 kHz → the sphere grows</small>
          </div>
          <div className="pp-meter pp-meter--ripple">
            <p><span>Ripple</span><b>±{(10 * ripple).toFixed(1)}</b></p>
            <div className="pp-meter__track"><i style={{ width: `${Math.min(100, (10 * ripple / 14) * 100)}%` }} /></div>
            <small>average above 12 kHz → the surface shakes</small>
          </div>
        </div>
      </div>

      <div className="pp-chart">
        <div className="pp-chart__legend" aria-hidden="true">
          <span><i className="pp-key pp-key--line" />Radius (20 + swell)</span>
          <span><i className="pp-key pp-key--band" />Ripple range (± 10 × ripple)</span>
          <span><i className="pp-key pp-key--rest" />Resting radius</span>
        </div>
        <div
          ref={plot}
          className="pp-chart__plot"
          role="slider"
          tabIndex={0}
          aria-label="Sphere radius over the first 25 seconds. Arrow keys move through the clip."
          aria-valuemin={0}
          aria-valuemax={DUR}
          aria-valuenow={Math.round(tOf(i))}
          aria-valuetext={`${fmt(tOf(i))}: radius ${(20 + swell).toFixed(1)}, ripple ±${(10 * ripple).toFixed(1)}`}
          onPointerMove={(e) => setHover(idxFromPointer(e))}
          onPointerLeave={() => setHover(null)}
          onClick={(e) => seek(tOf(idxFromPointer(e)))}
          onKeyDown={onKey}
        >
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {[10, 20, 30].map((r) => (
              <g key={r}>
                <line x1={ML} x2={W - MR} y1={sy(r)} y2={sy(r)} className={r === 20 ? "pp-chart__rest" : "pp-chart__grid"} />
              </g>
            ))}
            {[0, 5, 10, 15, 20, 25].map((s) => (
              <line key={s} x1={sx(s)} x2={sx(s)} y1={H - MB} y2={H - MB + 5} className="pp-chart__tick" />
            ))}
            <path d={BAND} className="pp-chart__band" />
            <path d={LINE} className="pp-chart__line" />
            <line x1={sx(Math.min(t, DUR))} x2={sx(Math.min(t, DUR))} y1={MT} y2={H - MB} className="pp-chart__play" />
            {hover !== null && <line x1={hx} x2={hx} y1={MT} y2={H - MB} className="pp-chart__hover" />}
            <circle cx={hx} cy={sy(20 + swell)} r="5" className="pp-chart__dot" />
          </svg>
          {[10, 20, 30].map((r) => (
            <span key={r} className="pp-chart__ylab" style={{ top: `${(sy(r) / H) * 100}%` }}>{r}</span>
          ))}
          {[0, 5, 10, 15, 20, 25].map((s) => (
            <span key={s} className="pp-chart__xlab" style={{ left: `${(sx(s) / W) * 100}%` }}>{s}s</span>
          ))}
          {hover !== null && (
            <div className="pp-chart__tip" style={{ left: `${tipLeft}%` }}>
              <b>{fmt(tOf(i))}</b>
              <span>radius {(20 + swell).toFixed(1)}</span>
              <span>ripple ±{(10 * ripple).toFixed(1)}</span>
            </div>
          )}
        </div>
        <p className="pp-chart__note">Hover to read a moment, click to jump the clip there. Units are the visualiser’s own scene units; the sphere rests at radius 20.</p>
      </div>

      <details className="pp-table">
        <summary>Show the numbers (per-second averages)</summary>
        <table>
          <thead><tr><th scope="col">Second</th><th scope="col">Swell</th><th scope="col">Radius</th><th scope="col">Ripple range</th></tr></thead>
          <tbody>
            {SECONDS.map((r) => (
              <tr key={r.s}><td>{r.s}–{r.s + 1}</td><td>+{r.swell.toFixed(1)}</td><td>{(20 + r.swell).toFixed(1)}</td><td>±{(10 * r.ripple).toFixed(2)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

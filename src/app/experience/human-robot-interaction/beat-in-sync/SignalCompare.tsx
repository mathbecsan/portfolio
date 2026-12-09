"use client";
import { useId, useState } from "react";

/* Before and after the protection circuit, on one chart. Drag the slider from "raw" to "protected": the trace
 * morphs from the sensor's raw signal (dips below 0 V, noisy spikes to ±9 V) to what the Arduino gets after the
 * clamping diodes and the 2.5 V bias (always inside 0–5 V). The shaded band is what the board can take. */

const N = 220;
const raw = Array.from({ length: N }, (_, i) => {
  const t = i / N;
  const beatPh = (t * 6) % 1;
  const spike = Math.exp(-((beatPh - 0.4) ** 2) / 0.0012) * 4.2 - Math.exp(-((beatPh - 0.47) ** 2) / 0.0012) * 2.4;
  let v = Math.sin(t * Math.PI * 12) * 1.4 + spike;
  if (t > 0.55 && t < 0.78) v += Math.sin(i * 2.3) * 5 + Math.sin(i * 5.1) * 2.6; // the noisy stretch
  return v;
});
const protectedV = raw.map((v) => Math.min(4.85, Math.max(0.15, 2.5 + v * 0.55)));

export default function SignalCompare() {
  const [mix, setMix] = useState(0);
  const id = useId();
  const W = 1000, H = 300, vMin = -10, vMax = 10;
  const y = (v: number) => H - ((v - vMin) / (vMax - vMin)) * H;
  const vals = raw.map((r, i) => r + (protectedV[i] - r) * mix);
  const d = vals.map((v, i) => `${i ? "L" : "M"}${((i / (N - 1)) * W).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const safe = lo >= 0 && hi <= 5;
  return (
    <div className={`bs-sig ${safe ? "is-safe" : "is-raw"}`}>
      <div className="bs-sig__chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-cap`}>
          <rect x="0" y={y(5)} width={W} height={y(0) - y(5)} className="bs-sig__band" />
          {[-9, -5, 0, 5, 9].map((v) => (
            <g key={v}>
              <line x1="0" x2={W} y1={y(v)} y2={y(v)} className={`bs-sig__grid ${v === 0 || v === 5 ? "is-edge" : ""}`} />
              <text x="8" y={y(v) - 6} className="bs-sig__tick">{v > 0 ? `+${v}` : v} V</text>
            </g>
          ))}
          <path d={d} className="bs-sig__trace" />
        </svg>
        <span className="bs-sig__bandlabel">Arduino Nano safe range · 0–5 V</span>
      </div>
      <div className="bs-sig__ctl">
        <label htmlFor={`${id}-r`}><span>Raw sensor</span><span>With protection</span></label>
        <input id={`${id}-r`} type="range" min={0} max={1} step={0.01} value={mix} onChange={(e) => setMix(Number(e.target.value))}
          aria-valuetext={`${Math.round(mix * 100)}% protected`} />
        <div className="bs-sig__btns">
          <button type="button" aria-pressed={mix === 0} onClick={() => setMix(0)}>Before</button>
          <button type="button" aria-pressed={mix === 1} onClick={() => setMix(1)}>After</button>
        </div>
      </div>
      <p id={`${id}-cap`} className="bs-sig__status" aria-live="polite">
        <b>{safe ? "Safe for the board" : "Would burn the board"}</b>
        <span>Signal range {lo.toFixed(1)} V to {hi.toFixed(1)} V{safe ? ", inside 0–5 V." : ": it leaves 0–5 V."}</span>
      </p>
    </div>
  );
}

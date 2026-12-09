"use client";

import { useCallback, useEffect, useRef } from "react";
import { MiniGitaTop } from "./MiniGita";

/* A route sketch tied to scroll. Scrolling down walks "me" along the route and Gita follows my trail a step behind;
 * at each corner it stops to spin before it rolls on (clip 02), so every turn leaves it further back. Scrolling up
 * plays it backwards. Positions are a pure function of scroll, so nothing runs on its own. With reduced motion it
 * holds one still frame. The layout is a sketch of the atrium, not a tracked path. */

type Pt = [number, number];
type Geo = { w: number; h: number; pts: Pt[]; tables: Pt[]; chairs: [number, number, number, number][] };

const WIDE: Geo = {
  w: 1200, h: 170,
  pts: [[30, 122], [330, 122], [330, 46], [640, 46], [640, 122], [910, 122], [910, 52], [1170, 52]],
  tables: [[200, 62], [480, 108], [780, 70], [1050, 118]],
  chairs: [[410, 132, 46, 24], [1000, 10, 40, 22]],
};
const NARROW: Geo = {
  w: 600, h: 250,
  pts: [[26, 196], [210, 196], [210, 64], [400, 64], [400, 190], [574, 190]],
  tables: [[110, 110], [306, 170], [500, 110]],
  chairs: [[300, 14, 52, 28]],
};

const GAP = 84;   // how far Gita rides behind along the trail
const SPIN = 120; // how much trail I cover while it spins at a corner

function build(g: Geo) {
  const segs = g.pts.slice(1).map((b, i) => {
    const a = g.pts[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return { a, b, len, ang: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
  });
  const starts: number[] = []; let L = 0;
  for (const s of segs) { starts.push(L); L += s.len; }
  const at = (d: number) => {
    const dd = Math.max(0, Math.min(L, d));
    let i = segs.length - 1;
    while (i > 0 && starts[i] > dd) i--;
    const s = segs[i], f = s.len ? (dd - starts[i]) / s.len : 0;
    return { x: s.a[0] + (s.b[0] - s.a[0]) * f, y: s.a[1] + (s.b[1] - s.a[1]) * f, ang: s.ang, i };
  };
  return { segs, starts, L, at, path: "M" + g.pts.map((p) => p.join(" ")).join(" L") };
}

/** Where Gita is when I've walked `dw` along the trail: GAP behind, holding at each corner for SPIN while it turns. */
function gitaAt(m: ReturnType<typeof build>, dw: number) {
  let t = dw - GAP;
  for (let k = 1; k < m.segs.length; k++) {
    const c = m.starts[k];
    if (t <= c) break;
    if (t < c + SPIN) {
      const f = (t - c) / SPIN, a0 = m.segs[k - 1].ang;
      let da = m.segs[k].ang - a0; if (da > 180) da -= 360; if (da < -180) da += 360;
      const e = f < 0.5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f);
      return { x: m.segs[k].a[0], y: m.segs[k].a[1], ang: a0 + da * e, d: c, spin: k };
    }
    t -= SPIN;
  }
  const p = m.at(t);
  return { ...p, d: Math.max(0, Math.min(m.L, t)), spin: 0 };
}

function Route({ geo, cls, hook }: { geo: Geo; cls: string; hook: (m: ReturnType<typeof build>, root: SVGSVGElement) => void }) {
  const ref = useRef<SVGSVGElement>(null);
  const m = build(geo);
  useEffect(() => { if (ref.current) hook(build(geo), ref.current); }, [geo, hook]);
  const corners = geo.pts.slice(1, -1);
  return (
    <svg ref={ref} className={`sr__svg ${cls}`} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`sr-grid-${cls}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(240,237,230,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={geo.w} height={geo.h} fill={`url(#sr-grid-${cls})`} />
      {/* the room: pedestal table bases and an armchair, the furniture in the footage */}
      {geo.tables.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} className="sr__table">
          <circle r="17" /><path d="M-11 0H11M0 -11V11" />
        </g>
      ))}
      {geo.chairs.map(([x, y, w, h]) => <rect key={`${x}-${y}`} className="sr__chair" x={x} y={y} width={w} height={h} rx="8" />)}
      <path d={m.path} className="sr__plan" />
      <path d={m.path} className="sr__walked" pathLength={m.L} strokeDasharray={m.L} strokeDashoffset={m.L} />
      <path d={m.path} className="sr__gtrail" pathLength={m.L} strokeDasharray={m.L} strokeDashoffset={m.L} />
      {corners.map(([x, y], i) => (
        <g key={i} className="sr__corner" data-k={i + 1} transform={`translate(${x} ${y})`}>
          <circle r="34" />
          <path d="M-14 -10 A 17 17 0 1 1 -16 6" /><path d="M-19 1 L-16 7 L-10 4" />
        </g>
      ))}
      <g className="sr__me"><ellipse rx="10" ry="16" className="sr__me-body" /><circle r="8" className="sr__me-head" /></g>
      <g className="sr__gita"><MiniGitaTop size={1.6} /></g>
    </svg>
  );
}

export default function ScrollRoute() {
  const box = useRef<HTMLDivElement>(null);
  const routes = useRef<{ m: ReturnType<typeof build>; root: SVGSVGElement }[]>([]);
  const hook = useCallback((m: ReturnType<typeof build>, root: SVGSVGElement) => {
    routes.current = routes.current.filter((r) => r.root !== root).concat({ m, root });
  }, []);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight || 800;
      // 0 when the band's top meets the lower fifth of the screen, 1 when it reaches the top quarter
      const p = reduce.matches ? 0.64 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.85 - vh * 0.18)));
      el.style.setProperty("--p", p.toFixed(3));
      for (const { m, root } of routes.current) {
        const dw = p * m.L, me = m.at(dw), g = gitaAt(m, dw);
        const q = (s: string) => root.querySelector<SVGElement>(s);
        q(".sr__me")?.setAttribute("transform", `translate(${me.x.toFixed(1)} ${me.y.toFixed(1)}) rotate(${me.ang.toFixed(1)})`);
        q(".sr__gita")?.setAttribute("transform", `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${g.ang.toFixed(1)})`);
        q(".sr__walked")?.setAttribute("stroke-dashoffset", (m.L - dw).toFixed(1));
        q(".sr__gtrail")?.setAttribute("stroke-dashoffset", (m.L - g.d).toFixed(1));
        root.querySelectorAll<SVGElement>(".sr__corner").forEach((c) => c.classList.toggle("is-on", Number(c.dataset.k) === g.spin));
        const behind = Math.round((dw - g.d) / 40); // grid squares of trail between us
        const out = el.querySelector(".sr__gap b");
        if (out && root.checkVisibility?.() !== false) out.textContent = String(behind);
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    reduce.addEventListener?.("change", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); reduce.removeEventListener?.("change", on); };
  }, []);

  return (
    <div ref={box} className="sr">
      <div className="sr__bar">
        <span className="sr__tag">Scroll to walk</span>
        <span className="sr__legend"><i className="sr__k sr__k--me" />Me <i className="sr__k sr__k--g" />Gita, on my trail <i className="sr__k sr__k--spin" />Spins at the corner</span>
        <span className="sr__gap" aria-hidden="true">Gita is <b>0</b> squares behind</span>
      </div>
      <Route geo={WIDE} cls="sr__svg--wide" hook={hook} />
      <Route geo={NARROW} cls="sr__svg--narrow" hook={hook} />
      <p className="sr__sr">
        Diagram: as you scroll, I walk a route with three sharp corners and Gita follows my trail. At each corner it stops and
        spins before rolling on, so it ends further behind than it started.
      </p>
      <style>{`
        .sr { margin-top: clamp(28px, 4vw, 48px); border: 2px solid rgba(240,237,230,0.16); background: #121309; }
        .sr__bar { display: flex; flex-wrap: wrap; gap: 10px 22px; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(240,237,230,0.12);
          font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.06em; color: rgba(240,237,230,0.72); }
        .sr__tag { color: #0E0F0A; background: var(--gita); padding: 3px 8px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; }
        .sr__legend { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
        .sr__k { display: inline-block; width: 18px; height: 0; border-top: 3px solid; vertical-align: middle; margin-right: 2px; }
        .sr__k--me { border-color: #F0EDE6; } .sr__k--g { border-color: var(--gita); border-top-style: dashed; }
        .sr__k--spin { width: 10px; height: 10px; border: 2px solid var(--bauhaus-red, #E63329); border-radius: 50%; }
        .sr__gap b { color: var(--gita); font-size: 14px; }
        .sr__svg { display: block; width: 100%; height: auto; }
        .sr__svg--narrow { display: none; }
        @media (max-width: 700px) { .sr__svg--wide { display: none; } .sr__svg--narrow { display: block; } }
        .sr__table circle { fill: none; stroke: rgba(240,237,230,0.28); stroke-width: 2; }
        .sr__table path { stroke: rgba(240,237,230,0.28); stroke-width: 2; }
        .sr__chair { fill: rgba(240,237,230,0.08); stroke: rgba(240,237,230,0.28); stroke-width: 2; }
        .sr__plan { fill: none; stroke: rgba(240,237,230,0.18); stroke-width: 2; stroke-dasharray: 2 8; stroke-linecap: round; }
        .sr__walked { fill: none; stroke: rgba(240,237,230,0.7); stroke-width: 3; stroke-linejoin: round; }
        .sr__gtrail { fill: none; stroke: var(--gita); stroke-width: 6; stroke-linejoin: round; opacity: 0.55; }
        .sr__corner circle { fill: rgba(230,51,41,0.12); stroke: var(--bauhaus-red, #E63329); stroke-width: 2; opacity: 0; transition: opacity 0.15s; }
        .sr__corner path { fill: none; stroke: var(--bauhaus-red, #E63329); stroke-width: 2.5; stroke-linecap: round; opacity: 0; transition: opacity 0.15s; }
        .sr__corner.is-on circle, .sr__corner.is-on path { opacity: 1; }
        .sr__me-body { fill: #F0EDE6; } .sr__me-head { fill: #2A2B24; }
        .sr__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        @media (prefers-reduced-motion: reduce) { .sr__corner circle, .sr__corner path { transition: none; } }
      `}</style>
    </div>
  );
}

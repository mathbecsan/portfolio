"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Motion for Beat in Sync. The motif is the heartbeat: a pulse wave in the hero you can set with your own taps,
 * and a heartbeat line that draws itself as each section scrolls in (and un-draws when you scroll back).
 * Everything here checks prefers-reduced-motion and falls back to a still, fully drawn state. */

const reduced = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

/* progress of an element through the viewport: 0 when its top meets the bottom of the screen, 1 when its top
 * reaches `end` (a fraction of the viewport height). Calls back on every scroll frame while on screen. */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>, end = 0.35, onP?: (p: number) => void) {
  const [p, setP] = useState(0);
  const cb = useRef(onP);
  useEffect(() => { cb.current = onP; });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { const r0 = requestAnimationFrame(() => { setP(1); cb.current?.(1); }); return () => cancelAnimationFrame(r0); }
    let raf = 0, on = false;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const v = Math.min(1, Math.max(0, (vh - r.top) / (vh * (1 - end))));
      setP(v); cb.current?.(v);
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(calc); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) calc(); }, { rootMargin: "100px 0px" });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [ref, end]);
  return p;
}

/* One heartbeat: flat, a small P bump, the sharp QRS spike, a T wave. x in [0,1). */
function beat(x: number) {
  const g = (c: number, w: number, a: number) => a * Math.exp(-((x - c) ** 2) / (2 * w * w));
  return g(0.18, 0.025, 0.12) - g(0.36, 0.012, 0.18) + g(0.4, 0.014, 1) - g(0.44, 0.014, 0.32) + g(0.62, 0.05, 0.26);
}

/* ── The heartbeat line that draws with scroll ─────────────────────────── */
export function PulseRule({ beats = 3, color = "var(--pulse)", label, tone = "dark" }: { beats?: number; color?: string; label?: string; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const len = useRef(0);
  useScrollProgress(ref, 0.45, (p) => {
    const el = path.current;
    if (!el) return;
    if (!len.current) len.current = el.getTotalLength();
    el.style.strokeDasharray = `${len.current}`;
    el.style.strokeDashoffset = `${len.current * (1 - p)}`;
  });
  const W = 1200, H = 60, n = Math.max(1, beats);
  let d = `M0 ${H / 2}`;
  for (let i = 0; i <= 240; i++) {
    const x = i / 240, seg = (x * n) % 1;
    d += ` L${(x * W).toFixed(1)} ${(H / 2 - beat(seg) * (H * 0.45)).toFixed(1)}`;
  }
  return (
    <div ref={ref} className={`bs-rule bs-rule--${tone}`} aria-hidden={label ? undefined : true}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={`M0 ${H / 2} L${W} ${H / 2}`} className="bs-rule__base" />
        <path ref={path} d={d} style={{ stroke: color } as CSSProperties} className="bs-rule__beat" />
      </svg>
      {label && <span className="bs-rule__label" style={{ color } as CSSProperties}>{label}</span>}
    </div>
  );
}

/* ── Hero pulse: three traces like the projected waves, at a tempo you can tap ── */
export function PulseHero() {
  const [bpm, setBpm] = useState(72);
  const [taps, setTaps] = useState<number[]>([]);
  const [flash, setFlash] = useState(false);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const bpmRef = useRef(bpm);
  useEffect(() => { bpmRef.current = bpm; }, [bpm]);

  useEffect(() => {
    const W = 1000, H = 260;
    const draw = (t: number) => {
      const period = 60 / bpmRef.current;
      [0, 1, 2].forEach((k) => {
        const el = paths.current[k];
        if (!el) return;
        let d = "";
        for (let i = 0; i <= 200; i++) {
          const x = i / 200;
          const time = x * 3.2 * period * 1.6 - t;
          const ph = ((time / period) % 1 + 1) % 1;
          const wave = Math.sin(x * 6.3 + t * 1.3 + k * 1.7) * (0.16 + k * 0.05);
          const y = H / 2 - (beat(ph) * (0.62 - k * 0.15) + wave) * H * 0.42;
          d += `${i ? "L" : "M"}${(x * W).toFixed(1)} ${y.toFixed(1)}`;
        }
        el.setAttribute("d", d);
      });
    };
    if (reduced()) { draw(0.3); return; }
    let raf = 0, on = true, t0 = performance.now();
    const loop = (now: number) => { draw((now - t0) / 1000); raf = on ? requestAnimationFrame(loop) : 0; };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) { t0 = performance.now() - 0; raf = requestAnimationFrame(loop); }
    });
    if (box.current) io.observe(box.current);
    raf = requestAnimationFrame(loop);
    return () => { on = false; io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const tap = () => {
    const now = performance.now();
    const recent = [...taps.filter((x) => now - x < 3000), now].slice(-6);
    setTaps(recent);
    setFlash(true); setTimeout(() => setFlash(false), 140);
    if (recent.length >= 2) {
      const gaps = recent.slice(1).map((x, i) => x - recent[i]);
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      setBpm(Math.round(Math.min(180, Math.max(40, 60000 / avg))));
    }
  };

  return (
    <div className="bs-pulse" ref={box}>
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="bs-g0" x1="0" x2="1"><stop offset="0" stopColor="#F472B6" /><stop offset="1" stopColor="#A78BFA" /></linearGradient>
          <linearGradient id="bs-g1" x1="0" x2="1"><stop offset="0" stopColor="#A78BFA" /><stop offset="1" stopColor="#22D3EE" /></linearGradient>
          <linearGradient id="bs-g2" x1="0" x2="1"><stop offset="0" stopColor="#22D3EE" /><stop offset="1" stopColor="#5EEAD4" /></linearGradient>
        </defs>
        {[0, 1, 2].map((k) => <path key={k} ref={(el) => { paths.current[k] = el; }} stroke={`url(#bs-g${k})`} className={`bs-pulse__trace bs-pulse__trace--${k}`} />)}
      </svg>
      <div className="bs-pulse__ui">
        <button type="button" className={`bs-tap ${flash ? "is-hit" : ""}`} onClick={tap} aria-describedby="bs-bpm">
          <span aria-hidden="true">♥</span> Tap your beat
        </button>
        <p id="bs-bpm" className="bs-pulse__bpm" aria-live="polite"><b>{bpm}</b> bpm{taps.length < 2 ? " · tap twice or more to set it" : " · your tempo"}</p>
      </div>
    </div>
  );
}

/* ── Reveal on scroll, in both directions ─────────────────────────────── */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { const r0 = requestAnimationFrame(() => setIn(true)); return () => cancelAnimationFrame(r0); }
    const io = new IntersectionObserver(([e]) => setIn(e.isIntersecting), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref as React.RefObject<HTMLDivElement>} className={`bs-rv ${inView ? "is-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</T>;
}

/* ── Assembly meter: how built the Reachy is, as you scroll the photos ── */
export function BuildMeter({ children, total }: { children: ReactNode; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useScrollProgress(ref, -0.2, (v) => setP(v));
  const step = Math.min(total, Math.max(1, Math.ceil(p * total)));
  return (
    <div ref={ref} className="bs-build">
      <div className="bs-build__meter" aria-hidden="true">
        <span>Reachy assembled</span>
        <i><b style={{ width: `${Math.round(p * 100)}%` }} /></i>
        <em>{Math.round(p * 100)}% · photo {step} of {total}</em>
      </div>
      {children}
    </div>
  );
}

/* ── Sticky rail that follows you through a set of sections ──────────── */
export function ScrollRail({ steps }: { steps: { id: string; t: string; c: string }[] }) {
  const [active, setActive] = useState(steps[0].id);
  const [p, setP] = useState(0);
  useEffect(() => {
    const els = steps.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (v[0]) setActive(v[0].target.id);
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    let raf = 0;
    const calc = () => {
      raf = 0;
      const first = els[0], last = els[els.length - 1];
      if (!first || !last) return;
      const top = first.getBoundingClientRect().top + window.scrollY, bot = last.getBoundingClientRect().bottom + window.scrollY;
      const y = window.scrollY + window.innerHeight * 0.45;
      setP(Math.min(1, Math.max(0, (y - top) / (bot - top))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    window.addEventListener("scroll", onScroll, { passive: true });
    calc();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [steps]);
  const ai = steps.findIndex((s) => s.id === active);
  return (
    <nav className="bs-rail" aria-label="Check-in 2 progression">
      <div className="bs-rail__inner">
        <span className="bs-rail__k">From code to the stage</span>
        <ol>
          {steps.map((s, i) => (
            <li key={s.id} className={i < ai ? "is-done" : i === ai ? "is-on" : ""} style={{ "--c": s.c } as CSSProperties}>
              <a href={`#${s.id}`} aria-current={i === ai ? "step" : undefined}><span>{i + 1}</span>{s.t}</a>
            </li>
          ))}
        </ol>
        <i className="bs-rail__bar" aria-hidden="true"><b style={{ transform: `scaleX(${p})` }} /></i>
      </div>
    </nav>
  );
}

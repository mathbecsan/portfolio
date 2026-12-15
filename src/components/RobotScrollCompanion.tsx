"use client";
import { useEffect, useRef, useState } from "react";

/* ── Robot scroll companion ────────────────────────────────────────────
 * The robot version of the homepage's Bauhaus scroll ornament, for
 * human-robot interaction case studies. A small robot rides a rail down the
 * right edge as you read: it leans into the direction you scroll, its
 * antennas (or wheels) swing with scroll speed, its eyes follow your place
 * on the page, it says the name of each section you reach, and it falls
 * asleep at the end.
 *
 *   <RobotScrollCompanion robot="reachy" accent="#FBBF24"
 *     sections={[{ id: "overview", label: "Overview" }, …]} />
 *
 * Hidden on narrow screens; with reduced motion it stays still and only
 * the rail fills. Everything is driven through CSS variables on one element,
 * so scrolling doesn't re-render React. */

type Section = { id: string; label: string };

export default function RobotScrollCompanion({
  robot = "reachy", accent = "#E63329", sections = [],
}: { robot?: "reachy" | "gita" | "prism"; accent?: string; sections?: Section[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [say, setSay] = useState<{ n: number; label: string } | null>(null);
  const [state, setState] = useState<"hidden" | "awake" | "asleep">("hidden");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}

    let raf = 0, lastY = window.scrollY, vel = 0, tilt = 0, swing = 0, prog = 0, roll = 0, t = 0;
    const tick = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const target = Math.min(1, Math.max(0, y / max));
      const dy = y - lastY; lastY = y;
      vel += (dy - vel) * 0.18;
      prog += (target - prog) * 0.1;
      t += 1;
      if (!reduce) {
        tilt += (Math.max(-14, Math.min(14, vel * 0.6)) - tilt) * 0.12;
        swing += (Math.max(-28, Math.min(28, -vel * 1.1)) - swing) * 0.1;
        roll += dy * 0.9;
      }
      const idle = reduce ? 0 : Math.sin(t / 38) * 3;
      el.style.setProperty("--p", prog.toFixed(4));
      el.style.setProperty("--tilt", `${(tilt + idle * 0.4).toFixed(2)}deg`);
      el.style.setProperty("--antL", `${(-swing - idle).toFixed(2)}deg`);
      el.style.setProperty("--antR", `${(swing + idle).toFixed(2)}deg`);
      el.style.setProperty("--look", `${((prog - 0.5) * 6).toFixed(2)}px`);
      el.style.setProperty("--roll", `${roll.toFixed(1)}deg`);
      setState(y < 280 ? "hidden" : target > 0.985 ? "asleep" : "awake");
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Say each section's name once it reaches the upper part of the screen.
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const targets = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const i = sections.findIndex((s) => s.id === e.target.id);
        if (i < 0) continue;
        setSay({ n: i + 1, label: sections[i].label });
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => setSay(null), 2600);
      }
    }, { rootMargin: "0px 0px -65% 0px" });
    targets.forEach((t) => obs.observe(t));

    return () => { cancelAnimationFrame(raf); obs.disconnect(); clearTimeout(hideTimer); };
  }, [sections]);

  return (
    <div ref={root} className={`rsc rsc--${robot} is-${state}`} style={{ ["--acc" as string]: accent }} aria-hidden="true">
      <style>{RSC_CSS}</style>
      <div className="rsc__rail"><i /></div>
      <div className="rsc__rider">
        <div className={`rsc__bubble${say && state === "awake" ? " is-on" : ""}`}>
          {say && <><b>{String(say.n).padStart(2, "0")}</b>{say.label}</>}
        </div>
        {state === "asleep" && <span className="rsc__z">z<small>z</small></span>}
        {robot === "reachy" ? <Reachy /> : robot === "gita" ? <Gita /> : <Prism />}
      </div>
    </div>
  );
}

function Reachy() {
  return (
    <svg className="rsc__bot" viewBox="0 0 120 140">
      <ellipse cx="60" cy="134" rx="34" ry="4" className="rsc__shadow" />
      <path className="rsc__fill" d="M38 96 H82 Q86 96 87 100 L91 126 Q92 131 87 131 H33 Q28 131 29 126 L33 100 Q34 96 38 96 Z" />
      <g className="rsc__head">
        <g className="rsc__ant rsc__ant--l"><path d="M48 48 Q43 32 38 14" /><circle cx="38" cy="12" r="3.6" /></g>
        <g className="rsc__ant rsc__ant--r"><path d="M72 48 Q77 32 82 14" /><circle cx="82" cy="12" r="3.6" /></g>
        <rect className="rsc__fill" x="22" y="44" width="76" height="54" rx="26" />
        <g className="rsc__eyes">
          <circle cx="46" cy="70" r="11" className="rsc__lens" /><circle cx="74" cy="70" r="11" className="rsc__lens" />
          <g className="rsc__pupils"><circle cx="46" cy="70" r="5" className="rsc__iris" /><circle cx="74" cy="70" r="5" className="rsc__iris" />
            <circle cx="43" cy="66.5" r="2" fill="#fff" /><circle cx="71" cy="66.5" r="2" fill="#fff" /></g>
        </g>
      </g>
    </svg>
  );
}

/* Speak.io's chameleon mascot, as an image that leans with the scroll. */
function Prism() {
  return (
    <div className="rsc__prism">
      <img src="/app-dev/prism.webp" alt="" />
    </div>
  );
}

function Gita() {
  return (
    <svg className="rsc__bot" viewBox="0 0 120 140">
      <ellipse cx="60" cy="134" rx="40" ry="4" className="rsc__shadow" />
      <g className="rsc__head">
        <rect className="rsc__fill" x="30" y="40" width="60" height="70" rx="18" />
        <rect x="40" y="56" width="40" height="16" rx="8" className="rsc__lens" />
        <g className="rsc__pupils"><circle cx="50" cy="64" r="3.6" className="rsc__eye" /><circle cx="70" cy="64" r="3.6" className="rsc__eye" /></g>
        <rect x="52" y="84" width="16" height="4" rx="2" fill="var(--acc)" />
      </g>
      {[30, 90].map((cx) => (
        <g key={cx} className="rsc__wheel" style={{ transformOrigin: `${cx}px 108px` }}>
          <circle cx={cx} cy="108" r="24" className="rsc__tyre" />
          <circle cx={cx} cy="108" r="13" className="rsc__fill" />
          <path d={`M${cx} 86 V130 M${cx - 22} 108 H${cx + 22}`} className="rsc__spoke" />
        </g>
      ))}
    </svg>
  );
}

const RSC_CSS = `
  .rsc { --p: 0; position: fixed; z-index: 40; pointer-events: none; right: clamp(10px, 1.6vw, 26px);
    top: calc(var(--site-nav-h, 64px) + 24px); bottom: 28px; width: 76px; transition: opacity 0.6s ease, transform 0.6s ease; }
  .rsc.is-hidden { opacity: 0; transform: translateX(24px); }
  @media (max-width: 1100px) { .rsc { display: none; } }
  .rsc__rail { position: absolute; right: 37px; top: 0; bottom: 0; width: 2px; background: rgba(127,127,127,0.25); border-radius: 2px; overflow: hidden; }
  .rsc__rail i { position: absolute; inset: 0; background: var(--acc); transform-origin: top; transform: scaleY(var(--p)); }
  .rsc__rider { position: absolute; right: 0; width: 76px; top: calc(var(--p) * (100% - 92px)); }
  .rsc__bot { display: block; width: 76px; height: auto; overflow: visible; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.18)); }
  .rsc__shadow { fill: rgba(0,0,0,0.2); }
  .rsc__fill { fill: #F7F6F2; stroke: #1F2937; stroke-width: 2.6; }
  .rsc__lens { fill: #15171C; stroke: #1F2937; stroke-width: 2; }
  .rsc__iris { fill: #2B3240; }
  .rsc__eye { fill: var(--acc); }
  .rsc__ant path { fill: none; stroke: #1F2937; stroke-width: 2.8; stroke-linecap: round; }
  .rsc__ant circle { fill: var(--acc); stroke: #1F2937; stroke-width: 2; }
  .rsc__head { transform-box: view-box; transform-origin: 60px 98px; transform: rotate(var(--tilt, 0deg)); }
  .rsc--gita .rsc__head { transform-origin: 60px 110px; transform: rotate(calc(var(--tilt, 0deg) * 0.5)); }
  .rsc__ant { transform-box: view-box; }
  .rsc__ant--l { transform-origin: 48px 48px; transform: rotate(var(--antL, 0deg)); }
  .rsc__ant--r { transform-origin: 72px 48px; transform: rotate(var(--antR, 0deg)); }
  .rsc__pupils { transform: translateY(var(--look, 0px)); }
  .rsc__eyes { transform-box: view-box; transform-origin: 60px 70px; }
  .rsc--prism .rsc__rider { width: 96px; right: -6px; }
  .rsc__prism { width: 96px; transform-origin: 50% 90%; transform: rotate(var(--tilt, 0deg)); filter: drop-shadow(0 6px 10px rgba(0,0,0,0.2)); }
  .rsc__prism img { width: 100%; height: auto; display: block; }
  .rsc--prism.is-asleep .rsc__prism { transform: rotate(10deg) translateY(4px); filter: grayscale(0.4) drop-shadow(0 6px 10px rgba(0,0,0,0.2)); }
  .rsc--prism .rsc__bubble { right: 100px; }
  .rsc__wheel { transform-box: view-box; transform: rotate(var(--roll, 0deg)); }
  .rsc__tyre { fill: #1F2937; }
  .rsc__spoke { stroke: #1F2937; stroke-width: 2.4; }
  .rsc.is-awake .rsc__eyes { animation: rsc-blink 5.5s infinite; }
  @keyframes rsc-blink { 0%, 95%, 100% { transform: none; } 97% { transform: scaleY(0.1); } }
  .rsc.is-asleep .rsc__eyes { transform: scaleY(0.12); }
  .rsc.is-asleep .rsc__head { transform: translateY(5px) rotate(8deg); transition: transform 0.6s; }
  .rsc.is-asleep .rsc__ant--l { transform: rotate(-36deg); } .rsc.is-asleep .rsc__ant--r { transform: rotate(28deg); }
  .rsc__bubble { position: absolute; right: 84px; top: 26px; white-space: nowrap; padding: 7px 12px 7px 10px; border-radius: 999px;
    background: #0d0d0d; color: #F0EDE6; font: 700 12px/1 var(--font-body, sans-serif); letter-spacing: 0.04em;
    box-shadow: 0 0 0 2px var(--acc); opacity: 0; transform: translateX(8px) scale(0.92); transform-origin: right center;
    transition: opacity 0.25s, transform 0.35s cubic-bezier(.3,1.4,.5,1); }
  .rsc__bubble.is-on { opacity: 1; transform: none; }
  .rsc__bubble b { font-family: var(--font-geist-mono, monospace); color: var(--acc); margin-right: 8px; }
  .rsc__z { position: absolute; right: 2px; top: -14px; font: 800 18px var(--font-body, sans-serif); color: var(--acc); animation: rsc-z 2.4s ease-in-out infinite; }
  .rsc__z small { font-size: 12px; margin-left: 2px; }
  @keyframes rsc-z { 0% { opacity: 0; transform: translateY(6px); } 50% { opacity: 1; } 100% { opacity: 0; transform: translateY(-10px); } }
  @media (prefers-reduced-motion: reduce) { .rsc, .rsc__bubble { transition: none; } .rsc__eyes, .rsc__z { animation: none !important; } }
`;

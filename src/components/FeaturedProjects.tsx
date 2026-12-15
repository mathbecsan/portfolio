"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { PROJECTS, FIELD_NAMES } from "@/data/projects";
import { RIPPLE, SPHERE_FPS, SWELL } from "@/app/experience/music-production/parola-paradoxa/sphereData";

/* ── Featured projects (homepage "Selected Work") ──────────────────────
 * Seven cards in a six-column bento: a lead card two rows tall with two
 * narrow cards beside it, then narrow+wide and wide+narrow. Give each card a
 * `size` ("hero" | "wide" | "narrow", default narrow). Cards play a short
 * silent clip (or draw art) while on screen, reveal in a stagger as the grid
 * scrolls in, and show title, field and summary on hover (always on touch).
 *
 * To feature a project from src/data/projects.ts, use fromProjects(slug) and
 * give it a 6-second clip in /public/home/<name>.mp4 + <name>-poster.jpg
 * (1280×720, ~7 s, no audio). Cards without a clip can show an `image` or draw `art`. */

type Featured = {
  title: string;
  /** optional line under the title, e.g. a thesis title */
  subtitle?: string;
  /** short line above the title, e.g. the field */
  kicker: string;
  /** year and kind of project */
  meta: string;
  summary: string;
  href?: string;
  accent: string;
  clip?: { src: string; poster: string };
  image?: string;
  art?: "speakio" | "sphere";
  tag?: string;
  size?: "hero" | "wide" | "narrow";
};

const fromProjects = (slug: string, o: Partial<Featured> = {}): Featured => {
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return {
    title: p.title.replace(/\s*\(.*\)$/, ""),
    kicker: FIELD_NAMES[p.categories[0]] ?? "",
    meta: p.meta.split(" · ").slice(0, 2).join(" · "),
    summary: p.summary,
    href: p.href,
    accent: p.accent,
    ...o,
  };
};
const clip = (name: string) => ({ src: `/home/${name}.mp4`, poster: `/home/${name}-poster.jpg` });

export const FEATURED: Featured[] = [
  fromProjects("connection", { clip: clip("connection"), size: "hero" }),
  fromProjects("reachoreo", { clip: clip("reachoreo") }),
  fromProjects("reachy-polyglot-science", {
    title: "Human-Centered Robotics",
    subtitle: "Immersive Language and STEM Learning in Extreme Environments with Interactive Embodied AI",
    meta: "2026 · Honor Thesis",
    summary: "",
    clip: clip("polyglot"),
  }),
  fromProjects("unicode-silicon", {
    summary: "A summer with Stanford SILICON and Unicode: fieldwork in Peru on how language communities decide new words, and a research poster at AISES.",
    image: "/case-studies/unicode-silicon/field-lamas.webp",
  }),
  {
    title: "Speak.io",
    kicker: "App Development",
    meta: "2026 · AI language learning",
    summary: "An AI language-learning app you talk to. I led UX research and front-end, and it won Best Generative Research in CS377U.",
    href: "/experience/app-development/speakio",
    accent: "#F0B100",
    art: "speakio",
    size: "wide",
  },
  {
    title: "Playback",
    kicker: "Filmmaking",
    meta: "2025 · Short film",
    summary: "A short film: in a world of AI-made media, one disc might hold the last human story.",
    href: "/experience/filmmaking/playback",
    accent: "#FF6B5E",
    clip: clip("playback"),
    size: "wide",
  },
  fromProjects("parola-paradoxa", {
    meta: "2025 · Arts Intensive",
    summary: "An original soundtrack made of voices in 13 languages, mixed for headphones in REAPER and shown as a 3D audio visualization.",
    art: "sphere",
  }),
];

const R = "var(--bauhaus-red)", Y = "var(--bauhaus-yellow)", B = "var(--bauhaus-blue)", C = "var(--cream)", K = "var(--ink)";

/* Six simple compositions so placeholders read as a set, not copies. */
export function PlaceholderArt({ n }: { n: number }) {
  const arts = [
    <><rect width="400" height="300" fill={C} /><circle cx="150" cy="150" r="90" fill={R} /><rect x="230" y="60" width="110" height="110" fill={B} /><rect x="230" y="190" width="110" height="20" fill={K} /></>,
    <><rect width="400" height="300" fill={K} /><path d="M80 260a120 120 0 0 1 240 0z" fill={Y} /><circle cx="300" cy="80" r="34" fill={R} /><rect x="60" y="50" width="12" height="120" fill={C} /><rect x="84" y="50" width="12" height="120" fill={C} /></>,
    <><rect width="400" height="300" fill={B} /><polygon points="200,40 330,260 70,260" fill={C} /><circle cx="200" cy="190" r="40" fill={R} /><rect x="0" y="270" width="400" height="30" fill={Y} /></>,
    <><rect width="400" height="300" fill={C} /><rect x="40" y="40" width="150" height="220" fill={Y} /><rect x="210" y="40" width="150" height="100" fill={K} /><circle cx="285" cy="205" r="55" fill={B} /></>,
    <><rect width="400" height="300" fill={R} /><circle cx="200" cy="150" r="100" fill={K} /><circle cx="200" cy="150" r="55" fill={C} /><rect x="320" y="30" width="50" height="50" fill={Y} /></>,
    <><rect width="400" height="300" fill={K} /><rect x="50" y="70" width="300" height="40" fill={R} /><rect x="50" y="130" width="200" height="40" fill={Y} /><rect x="50" y="190" width="250" height="40" fill={B} /><circle cx="330" cy="200" r="22" fill={C} /></>,
  ];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {arts[n % arts.length]}
    </svg>
  );
}

/* A muted clip that loads and plays only while its card is on screen. */
function CardClip({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!el.getAttribute("src")) { el.src = src; el.load(); }
        if (!reduce) el.play().catch(() => {});
      } else el.pause();
    }, { rootMargin: "200px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [src]);
  return <video ref={ref} className="fc__video" poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

/* Speak.io: three app screens floating on the app's own Bauhaus palette. */
function SpeakioArt() {
  return (
    <div className="fc-sp" aria-hidden="true">
      <span className="fc-sp__sun" /><span className="fc-sp__sq" /><span className="fc-sp__arc" />
      <span className="fc-sp__phone fc-sp__phone--l"><img src="/app-dev/screen3.svg" alt="" loading="lazy" decoding="async" /></span>
      <span className="fc-sp__phone fc-sp__phone--c"><img src="/app-dev/screen2.svg" alt="" loading="lazy" decoding="async" /></span>
      <span className="fc-sp__phone fc-sp__phone--r"><img src="/app-dev/screen4.svg" alt="" loading="lazy" decoding="async" /></span>
    </div>
  );
}

/* Pʰår̃ølâ p̚ar̃ádøxá: the visualiser's wireframe sphere, breathing with the real swell and
 * ripple of the track's opening (see sphereData.ts), with the swell traced along the bottom. */
const SW_N = SWELL.length, SW_DUR = SW_N / SPHERE_FPS;
const SPARK = SWELL.map((v, i) => `${i ? "L" : "M"}${((i / (SW_N - 1)) * 300).toFixed(1)},${(36 - (v / 14) * 30).toFixed(1)}`).join("");
function sphereFrame(t: number) {
  const f = (t % SW_DUR) * SPHERE_FPS, i = Math.floor(f) % SW_N, j = (i + 1) % SW_N, k = f - Math.floor(f);
  const sw = SWELL[i] + (SWELL[j] - SWELL[i]) * k, rp = RIPPLE[i] + (RIPPLE[j] - RIPPLE[i]) * k;
  const R = 20 + sw, pts: string[] = [];
  for (let n = 0; n < 96; n++) {
    const a = (n / 96) * Math.PI * 2;
    const w = 0.5 * Math.sin(3 * a + t * 1.3) + 0.3 * Math.sin(5 * a - t * 0.7) + 0.2 * Math.sin(7 * a + t * 2.1);
    const r = R + w * 10 * rp;
    pts.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
  }
  const spin = t * 0.35;
  return {
    R, pts: pts.join(" "),
    mer: [0, 1, 2, 3].map((m) => R * Math.abs(Math.cos(spin + (m * Math.PI) / 4))),
    head: ((t % SW_DUR) / SW_DUR) * 300,
  };
}
const SPHERE_STILL = sphereFrame(14.6);
const LATS = [-0.5, 0, 0.5];

function SphereArt() {
  const root = useRef<HTMLDivElement>(null);
  const edge = useRef<SVGPolygonElement>(null);
  const mer = useRef<(SVGEllipseElement | null)[]>([]);
  const lat = useRef<(SVGEllipseElement | null)[]>([]);
  const head = useRef<SVGLineElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    if (reduce) return;
    let raf = 0, on = false;
    const t0 = performance.now() - 14600;
    const draw = (now: number) => {
      const fr = sphereFrame((now - t0) / 1000);
      edge.current?.setAttribute("points", fr.pts);
      fr.mer.forEach((rx, m) => { const e = mer.current[m]; if (e) { e.setAttribute("rx", rx.toFixed(2)); e.setAttribute("ry", fr.R.toFixed(2)); } });
      LATS.forEach((h, m) => {
        const e = lat.current[m]; if (!e) return;
        const rx = fr.R * Math.sqrt(1 - h * h);
        e.setAttribute("cy", (h * fr.R).toFixed(2)); e.setAttribute("rx", rx.toFixed(2)); e.setAttribute("ry", (rx * 0.28).toFixed(2));
      });
      head.current?.setAttribute("x1", fr.head.toFixed(1));
      head.current?.setAttribute("x2", fr.head.toFixed(1));
      if (on) raf = requestAnimationFrame(draw);
    };
    const obs = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(draw);
    }, { rootMargin: "100px 0px" });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const S = SPHERE_STILL;
  return (
    <div ref={root} className="fc-sph" aria-hidden="true">
      <span className="fc-sph__sun" /><span className="fc-sph__sq" />
      <svg className="fc-sph__ball" viewBox="-45 -45 90 90">
        {S.mer.map((rx, m) => <ellipse key={m} ref={(e) => { mer.current[m] = e; }} rx={rx.toFixed(2)} ry={S.R.toFixed(2)} className="fc-sph__wire" />)}
        {LATS.map((h, m) => {
          const rx = S.R * Math.sqrt(1 - h * h);
          return <ellipse key={h} ref={(e) => { lat.current[m] = e; }} cy={(h * S.R).toFixed(2)} rx={rx.toFixed(2)} ry={(rx * 0.28).toFixed(2)} className="fc-sph__wire" />;
        })}
        <polygon ref={edge} points={S.pts} className="fc-sph__edge" />
      </svg>
      <svg className="fc-sph__spark" viewBox="0 0 300 40" preserveAspectRatio="none">
        <path d={SPARK} />
        <line ref={head} x1={S.head} x2={S.head} y1="0" y2="40" />
      </svg>
    </div>
  );
}

export default function FeaturedProjects() {
  const grid = useRef<HTMLDivElement>(null);
  /* Arm the reveal only if the grid starts below the fold, so nothing is ever hidden
   * that the visitor is already looking at (or when motion is reduced). */
  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    if (reduce || el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add("is-armed");
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("is-in");
      el.classList.remove("is-armed");
      obs.disconnect();
      /* drop the reveal styles once done, so the clip-path never trims focus outlines */
      done = window.setTimeout(() => el.classList.remove("is-in"), 1800);
    }, { threshold: 0.12 });
    let done = 0;
    obs.observe(el);
    return () => { obs.disconnect(); window.clearTimeout(done); };
  }, []);
  return (
    <section id="work" className="featured" aria-labelledby="featured-title">
      <style>{`
        .featured { background: #111; padding: clamp(64px, 9vw, 128px) var(--gutter); scroll-margin-top: 0; }
        .featured__inner { max-width: 1320px; margin: 0 auto; }
        .featured__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px 24px; flex-wrap: wrap; margin: 0 0 clamp(28px, 3.5vw, 48px); }
        .featured__title {
          font-family: var(--font-display); font-weight: 400; letter-spacing: 0.04em; text-transform: uppercase;
          font-size: clamp(40px, 6vw, 80px); line-height: 0.95; color: var(--cream); margin: 0 0 10px;
        }
        .featured__intro { font-family: var(--font-body); font-size: clamp(14px, 1.3vw, 18px); color: rgba(240,237,230,0.65); margin: 0; }
        .featured__hint { font-family: var(--font-geist-mono, monospace); font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(240,237,230,0.45); margin: 0; }
        @media (hover: none) { .featured__hint { display: none; } }

        .featured__grid {
          display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
          grid-auto-rows: clamp(230px, 22vw, 340px); gap: clamp(12px, 1.4vw, 20px);
        }
        .fc--narrow { grid-column: span 2; }
        .fc--wide { grid-column: span 4; }
        .fc--hero { grid-column: span 4; grid-row: span 2; }
        .fc--hero .fc__title { font-size: clamp(40px, 4.6vw, 72px); }
        .fc--hero .fc__summary { font-size: 16px; -webkit-line-clamp: 3; }
        @media (max-width: 1023px) {
          .featured__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(240px, 38vw, 340px); }
          .fc--narrow, .fc--wide { grid-column: span 1; }
          .fc--hero { grid-column: span 2; grid-row: span 1; }
        }
        @media (max-width: 639px) {
          .featured__grid { grid-template-columns: minmax(0, 1fr); grid-auto-rows: 320px; }
          .fc--narrow, .fc--wide, .fc--hero { grid-column: span 1; }
        }

        /* Reveal: cards rise in, one after another, the first time the grid scrolls into view. */
        .featured__grid.is-armed .fc { opacity: 0; transform: translateY(28px); clip-path: inset(10% 0 0 0 round 6px); }
        .featured__grid.is-in .fc {
          opacity: 1; transform: none; clip-path: inset(0 0 0 0 round 6px);
          transition: opacity 0.6s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1), clip-path 0.9s cubic-bezier(0.22,1,0.36,1);
          transition-delay: calc(var(--i) * 80ms);
        }

        .fc {
          position: relative; display: block; overflow: hidden; isolation: isolate;
          border-radius: 6px; background: #1b1b1b; color: var(--cream); text-decoration: none;
          box-shadow: inset 0 0 0 1px rgba(240,237,230,0.08);
        }
        .fc__media { position: absolute; inset: 0; z-index: 0; transition: transform 0.9s cubic-bezier(0.22,1,0.36,1); }
        .fc__media > svg, .fc__video, .fc__img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .fc__img { animation: fcKen 22s ease-in-out infinite alternate; transform-origin: 40% 45%; }
        @keyframes fcKen { from { transform: scale(1.02); } to { transform: scale(1.14) translate(-1.5%, -1%); } }
        .fc:hover .fc__media, .fc:focus-visible .fc__media { transform: scale(1.045); }

        .fc__shade {
          position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background: linear-gradient(180deg, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0) 26%, rgba(10,10,10,0) 40%, rgba(10,10,10,0.9) 100%);
          opacity: 0.5; transition: opacity 0.45s;
        }
        .fc:hover .fc__shade, .fc:focus-visible .fc__shade { opacity: 1; }

        .fc__top { position: absolute; left: 14px; right: 14px; top: 14px; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .fc__num {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--font-geist-mono, monospace); font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
          padding: 5px 9px; border-radius: 3px; background: rgba(13,13,13,0.72); backdrop-filter: blur(6px); color: var(--cream);
        }
        .fc__num i { display: block; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
        .fc__tag {
          padding: 5px 10px; border-radius: 3px; background: var(--cream); color: var(--ink);
          font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
        }
        .fc__live {
          display: inline-flex; align-items: center; gap: 7px; padding: 5px 9px; border-radius: 3px;
          background: rgba(13,13,13,0.72); backdrop-filter: blur(6px);
          font-family: var(--font-geist-mono, monospace); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cream);
        }
        .fc__live::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #ff4d4d; animation: fcRec 1.6s ease-in-out infinite; }
        @keyframes fcRec { 50% { opacity: 0.25; } }

        .fc__body {
          position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: clamp(16px, 1.8vw, 26px);
          transform: translateY(16px); opacity: 0; transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.35s;
        }
        .fc:hover .fc__body, .fc:focus-visible .fc__body { transform: none; opacity: 1; }
        .fc__kicker { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; margin: 0 0 8px; font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: var(--c); }
        .fc__kicker span { color: rgba(240,237,230,0.65); font-weight: 600; letter-spacing: 0.08em; }
        .fc__title { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; letter-spacing: 0.03em; font-size: clamp(30px, 3vw, 46px); line-height: 0.95; margin: 0; color: #fff; }
        .fc__sub { font-family: Georgia, "Times New Roman", serif; font-style: italic; font-size: clamp(15px, 1.25vw, 18px); line-height: 1.35; color: rgba(255,255,255,0.92); margin: 8px 0 0; max-width: 40ch; }
        .fc__summary {
          font-family: var(--font-body); font-size: 14.5px; line-height: 1.5; color: rgba(240,237,230,0.82); margin: 10px 0 0; max-width: 56ch;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
        }
        .fc__go { display: inline-flex; gap: 8px; margin-top: 12px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: #fff; }
        .fc__go b { color: var(--c); transition: transform 0.25s; }
        .fc:hover .fc__go b { transform: translateX(4px); }
        .fc::after { content: ""; position: absolute; left: 0; bottom: 0; height: 4px; width: 100%; background: var(--c); z-index: 3; transform: scaleX(0); transform-origin: left; transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .fc:hover::after, .fc:focus-visible::after { transform: scaleX(1); }
        .fc:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 3px; }

        /* Touch screens can't hover: show the text all the time. */
        @media (hover: none) {
          .fc__body { transform: none; opacity: 1; }
          .fc__shade { opacity: 1; }
        }

        /* Speak.io art */
        .fc-sp { position: absolute; inset: 0; background: #F3EFE6; overflow: hidden; }
        .fc-sp__sun { position: absolute; width: 40%; aspect-ratio: 1; border-radius: 50%; background: #F0B100; left: -8%; top: -24%; }
        .fc-sp__sq { position: absolute; width: 12%; aspect-ratio: 1; background: #E63329; right: 5%; top: 9%; }
        .fc-sp__arc { position: absolute; width: 34%; aspect-ratio: 2 / 1; border-radius: 999px 999px 0 0; background: #1F4FBF; right: -5%; bottom: 0; }
        .fc-sp__phone { position: absolute; top: 9%; height: 112%; aspect-ratio: 902 / 1828; animation: fcFloat 7s ease-in-out infinite; }
        .fc-sp__phone img { width: 100%; height: 100%; display: block; filter: drop-shadow(0 18px 28px rgba(0,0,0,0.3)); }
        .fc-sp__phone--c { left: 0; right: 0; margin-inline: auto; z-index: 2; animation-delay: -1s; }
        .fc-sp__phone--l { left: 18%; top: 18%; height: 96%; rotate: -8deg; animation-delay: -3s; }
        .fc-sp__phone--r { right: 18%; top: 18%; height: 96%; rotate: 8deg; animation-delay: -5s; }
        @keyframes fcFloat { 50% { translate: 0 -12px; } }

        /* Sphere art (Pʰår̃ølâ p̚ar̃ádøxá) */
        .fc-sph { position: absolute; inset: 0; background: #161616; display: grid; place-items: center; overflow: hidden; }
        .fc-sph__sun { position: absolute; width: 46%; aspect-ratio: 1; border-radius: 50%; background: var(--bauhaus-red); left: -14%; top: -16%; opacity: 0.9; }
        .fc-sph__sq { position: absolute; width: 11%; aspect-ratio: 1; background: var(--bauhaus-yellow); right: 9%; top: 14%; }
        .fc-sph__ball { position: relative; width: min(74%, 320px); height: auto; overflow: visible; }
        .fc-sph__wire { fill: none; stroke: rgba(240,237,230,0.32); stroke-width: 0.45; }
        .fc-sph__edge { fill: rgba(22,22,22,0.35); stroke: var(--cream); stroke-width: 1; stroke-linejoin: round; }
        .fc-sph__spark { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 18%; }
        .fc-sph__spark path { fill: none; stroke: var(--bauhaus-blue); stroke-width: 2; vector-effect: non-scaling-stroke; }
        .fc-sph__spark line { stroke: var(--bauhaus-yellow); stroke-width: 2; vector-effect: non-scaling-stroke; }

        @media (prefers-reduced-motion: reduce) {
          .fc-sp__phone, .fc__img, .fc__live::before { animation: none; }
          .fc__media, .fc__body, .fc::after { transition: none; }
        }

        .featured__more {
          display: inline-flex; align-items: center; gap: 10px; margin-top: clamp(36px, 4.5vw, 56px);
          padding: 12px 22px; border: 1px solid rgba(240,237,230,0.4); border-radius: 3px;
          font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--cream); text-decoration: none; transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .featured__more:hover { background: var(--cream); color: var(--ink); border-color: var(--cream); }
        .featured__more span { transition: transform 0.2s; }
        .featured__more:hover span { transform: translateX(4px); }
      `}</style>

      <div className="featured__inner">
        <div className="featured__head">
          <div>
            <h2 id="featured-title" className="featured__title">Selected Work</h2>
            <p className="featured__intro">A few of the projects I&apos;m most proud of.</p>
          </div>
          <p className="featured__hint" aria-hidden="true">Hover a project to see it</p>
        </div>

        <div ref={grid} className="featured__grid">
          {FEATURED.map((p, i) => {
            const body = (
              <>
                <div className="fc__media">
                  {p.clip ? <CardClip {...p.clip} />
                    : p.image ? <img className="fc__img" src={p.image} alt="" loading="lazy" decoding="async" />
                    : p.art === "speakio" ? <SpeakioArt />
                    : p.art === "sphere" ? <SphereArt />
                    : <PlaceholderArt n={i} />}
                </div>
                <div className="fc__shade" />
                <div className="fc__top">
                  <span className="fc__num"><i />{String(i + 1).padStart(2, "0")}</span>
                  {p.tag ? <span className="fc__tag">{p.tag}</span> : p.clip ? <span className="fc__live" aria-hidden="true">Clip</span> : null}
                </div>
                <div className="fc__body">
                  <p className="fc__kicker">{p.kicker}<span>{p.meta}</span></p>
                  <h3 className="fc__title">{p.title}</h3>
                  {p.subtitle && <p className="fc__sub">{p.subtitle}</p>}
                  {p.summary && <p className="fc__summary">{p.summary}</p>}
                  {p.href && <span className="fc__go">View case study <b aria-hidden="true">→</b></span>}
                </div>
              </>
            );
            const cls = `fc fc--${p.size ?? "narrow"}`;
            const style = { "--c": p.accent, "--i": i } as CSSProperties;
            return p.href
              ? <Link key={p.title} href={p.href} className={cls} style={style}>{body}</Link>
              : <div key={p.title} className={cls} style={style} tabIndex={0}>{body}</div>;
          })}
        </div>

        <Link href="/projects" className="featured__more">All projects <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

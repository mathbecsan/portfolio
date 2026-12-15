"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { PROJECTS, FIELD_NAMES } from "@/data/projects";

/* ── Featured projects (homepage "Selected Work") ──────────────────────
 * Six cards in an editorial grid: wide+narrow, narrow+wide, wide+narrow.
 * Each card plays a short silent clip while it is on screen and shows its
 * title, field and summary on hover (always shown on touch screens).
 *
 * To feature a project from src/data/projects.ts, use fromProjects(slug) and
 * give it a 6-second clip in /public/home/<name>.mp4 + <name>-poster.jpg
 * (1280×720, ~7 s, no audio). Cards without a clip can draw `art` instead. */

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
  /** a still photo, for projects without a clip */
  image?: string;
  art?: "speakio" | "music";
  tag?: string;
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
  fromProjects("reachy-polyglot-science", {
    title: "Human-Centered Robotics",
    subtitle: "Immersive Language and STEM Learning in Extreme Environments with Interactive Embodied AI",
    meta: "2026 · Honor Thesis",
    summary: "",
    clip: clip("polyglot"),
  }),
  fromProjects("reachoreo", { clip: clip("reachoreo") }),
  {
    title: "Speak.io",
    kicker: "App Development",
    meta: "2026 · AI language learning",
    summary: "An AI language-learning app you talk to. I led UX research and front-end, and it won Best Generative Research in CS377U.",
    href: "/experience/app-development/speakio",
    accent: "#F0B100",
    art: "speakio",
  },
  fromProjects("aruco-markers", { image: "/case-studies/aruco-markers/thumb-8dfb90da.jpg" }),
  fromProjects("beat-in-sync", {
    clip: { src: "/case-studies/beat-in-sync/thumb-976401c1.mp4", poster: "/case-studies/beat-in-sync/thumb-poster-97ca0eb0.jpg" },
  }),
  fromProjects("connection", { clip: clip("connection") }),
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

/* Music: a Bauhaus record that turns slowly. */
function MusicArt() {
  return (
    <div className="fc-mu" aria-hidden="true">
      <svg className="fc-mu__disc" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" fill="#0d0d0d" />
        {[88, 78, 68, 58, 48].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="rgba(240,237,230,0.1)" strokeWidth="1" />)}
        <circle cx="100" cy="100" r="34" fill={R} />
        <path d="M100 66a34 34 0 0 1 34 34h-34z" fill={Y} />
        <circle cx="100" cy="100" r="4" fill={C} />
      </svg>
      <span className="fc-mu__bar fc-mu__bar--1" /><span className="fc-mu__bar fc-mu__bar--2" /><span className="fc-mu__bar fc-mu__bar--3" /><span className="fc-mu__bar fc-mu__bar--4" />
    </div>
  );
}

export default function FeaturedProjects() {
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
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: clamp(250px, 25vw, 380px); gap: clamp(12px, 1.4vw, 20px);
        }
        .fc--wide { grid-column: span 2; }
        @media (max-width: 1023px) {
          .featured__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(240px, 38vw, 340px); }
          .fc--wide { grid-column: span 1; }
          .featured__grid > :first-child, .featured__grid > :last-child { grid-column: span 2; }
        }
        @media (max-width: 639px) {
          .featured__grid { grid-template-columns: minmax(0, 1fr); grid-auto-rows: 320px; }
          .featured__grid > :first-child, .featured__grid > :last-child { grid-column: span 1; }
        }

        .fc {
          position: relative; display: block; overflow: hidden; isolation: isolate;
          border-radius: 6px; background: #1b1b1b; color: var(--cream); text-decoration: none;
          box-shadow: inset 0 0 0 1px rgba(240,237,230,0.08);
        }
        .fc__media { position: absolute; inset: 0; z-index: 0; transition: transform 0.9s cubic-bezier(0.22,1,0.36,1); }
        .fc__media > svg, .fc__video { width: 100%; height: 100%; object-fit: cover; display: block; }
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

        /* Music art */
        .fc-mu { position: absolute; inset: 0; background: #1a1a1a; display: grid; place-items: center; overflow: hidden; }
        .fc-mu__disc { width: min(58%, 280px); height: auto; animation: fcSpin 9s linear infinite; }
        @keyframes fcSpin { to { transform: rotate(360deg); } }
        .fc-mu__bar { position: absolute; bottom: 0; width: 7%; background: var(--bauhaus-blue); transform-origin: bottom; animation: fcEq 1.4s ease-in-out infinite alternate; }
        .fc-mu__bar--1 { left: 6%; height: 34%; } .fc-mu__bar--2 { left: 15%; height: 22%; background: var(--bauhaus-yellow); animation-delay: -0.4s; }
        .fc-mu__bar--3 { right: 15%; height: 28%; background: var(--bauhaus-red); animation-delay: -0.8s; } .fc-mu__bar--4 { right: 6%; height: 18%; animation-delay: -1.1s; }
        @keyframes fcEq { to { transform: scaleY(0.35); } }

        @media (prefers-reduced-motion: reduce) {
          .fc-sp__phone, .fc-mu__disc, .fc-mu__bar, .fc__live::before { animation: none; }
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
        .featured__links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(36px, 4.5vw, 56px); }
        .featured__links .featured__more { margin-top: 0; }
        .featured__more--ml { background: var(--bauhaus-red); border-color: var(--bauhaus-red); }
        .featured__more--ml:hover { background: var(--cream); border-color: var(--cream); }
        .fc__still { transform: scale(1.04); transition: transform 1.2s cubic-bezier(.22,1,.36,1); }
        .fc:hover .fc__still, .fc:focus-visible .fc__still { transform: scale(1.12); }
      `}</style>

      <div className="featured__inner">
        <div className="featured__head">
          <div>
            <h2 id="featured-title" className="featured__title">Selected Work</h2>
            <p className="featured__intro">Start here: the case studies behind my research.</p>
          </div>
          <p className="featured__hint" aria-hidden="true">Hover a project to see it</p>
        </div>

        <div className="featured__grid">
          {FEATURED.slice(0, 6).map((p, i) => {
            const wide = i === 0 || i === 3 || i === 4;
            const body = (
              <>
                <div className="fc__media">
                  {p.clip ? <CardClip {...p.clip} />
                    : p.image ? <img className="fc__video fc__still" src={p.image} alt="" loading="lazy" decoding="async" />
                    : p.art === "speakio" ? <SpeakioArt />
                    : p.art === "music" ? <MusicArt />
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
            const cls = `fc${wide ? " fc--wide" : ""}`;
            const style = { "--c": p.accent } as CSSProperties;
            return p.href
              ? <Link key={p.title} href={p.href} className={cls} style={style}>{body}</Link>
              : <div key={p.title} className={cls} style={style} tabIndex={0}>{body}</div>;
          })}
        </div>

        <div className="featured__links">
          <Link href="/media-lab" className="featured__more featured__more--ml">Portfolio for the MIT Media Lab <span aria-hidden="true">→</span></Link>
          <Link href="/projects" className="featured__more">All projects <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}

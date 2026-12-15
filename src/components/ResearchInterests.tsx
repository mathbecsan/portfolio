"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const R = "#E63329", Y = "#F5C500", B = "#2952A3", K = "#0d0d0d";

type Interest = {
  title: string;
  tag: string;
  project: string;
  href: string;
  poster: string;
  video?: string;
  color: string;
  shape: "circle" | "square" | "triangle";
};

/* Short on purpose: each interest is a few words plus the project that shows it. */
const INTERESTS: Interest[] = [
  { title: "AI for learning", tag: "Tutors co-designed with learners", project: "Speak.io", href: "/experience/app-development/speakio", poster: "/app-dev/demo-poster.jpg", video: "/app-dev/tile.mp4", color: R, shape: "circle" },
  { title: "Indigenous language tech", tag: "Speech and NLP for Quechua and beyond", project: "Human-Centered Robotics", href: "/experience/human-robot-interaction/reachy-polyglot-science", poster: "/home/polyglot-poster.jpg", video: "/home/polyglot.mp4", color: B, shape: "square" },
  { title: "Social robots", tag: "Robots people talk, play and make music with", project: "Beat in Sync", href: "/experience/human-robot-interaction/beat-in-sync", poster: "/case-studies/beat-in-sync/thumb-poster-97ca0eb0.jpg", video: "/case-studies/beat-in-sync/thumb-976401c1.mp4", color: Y, shape: "triangle" },
  { title: "Participatory AI", tag: "Communities shaping the AI that affects them", project: "My story", href: "/about", poster: "/about/postcards/community-market.webp", color: K, shape: "circle" },
  { title: "Accessible design", tag: "Play it seated or standing, at any ability", project: "Reachoreo", href: "/experience/human-robot-interaction/reachoreo", poster: "/home/reachoreo-poster.jpg", video: "/home/reachoreo.mp4", color: R, shape: "square" },
  { title: "Human wellbeing, connection & performance", tag: "Dance and movement that help people thrive together", project: "Connection", href: "/experience/human-robot-interaction/connection", poster: "/home/connection-poster.jpg", video: "/home/connection.mp4", color: B, shape: "triangle" },
];

const SKILLS = [
  { group: "Research", color: R, items: ["UX research", "User studies", "Co-design", "Interaction design"] },
  { group: "Build", color: B, items: ["TypeScript & React", "React Native", "Python", "Unity & C#"] },
  { group: "Robots & XR", color: Y, items: ["Reachy Mini", "Meta Quest", "Motion capture", "Physical computing"] },
];

const NOW = [
  { what: "Reachoreo", note: "VR dance with robots", href: "/experience/human-robot-interaction/reachoreo", color: "#38BDF8" },
  { what: "Junín workshops", note: "Reachy Mini in rural schools", href: "/experience/human-robot-interaction/reachy-polyglot-science", color: Y },
  { what: "Speak.io", note: "Learning Futures grant", href: "/experience/app-development/speakio", color: R },
];

const DWELL = 4200;

export default function ResearchInterests() {
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nq = window.matchMedia("(max-width: 820px)");
    const sync = () => { setReduce(mq.matches); setNarrow(nq.matches); };
    sync();
    mq.addEventListener("change", sync);
    nq.addEventListener("change", sync);
    const el = root.current;
    if (!el) return () => { mq.removeEventListener("change", sync); nq.removeEventListener("change", sync); };
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); mq.removeEventListener("change", sync); nq.removeEventListener("change", sync); };
  }, []);

  // Cycle through the interests while the block is on screen and nobody is pointing at it.
  // Not on phones, where the previews open in place and cycling would shift the page.
  const autoplay = inView && !hovering && !reduce && !narrow;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % INTERESTS.length), DWELL);
    return () => window.clearTimeout(t);
  }, [active, autoplay]);

  // Only the clip on show plays.
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && inView && !reduce && !narrow) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, inView, reduce, narrow]);

  return (
    <div
      ref={root}
      className="ri"
      data-in={seen ? "" : undefined}
    >
      <div className="ri__head">
        <h2 className="ri__title">Research interests</h2>
        <Link href="/about" className="ri__story">My story <span aria-hidden="true">→</span></Link>
      </div>

      <ol className="ri__list" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
        {INTERESTS.map((it, i) => {
          const on = i === active && !narrow;
          return (
            <li
              key={it.title}
              data-on={on ? "" : undefined}
              style={{ "--c": it.color, "--ink": it.color === Y ? K : "#F5E6C0", "--i": i } as CSSProperties}
            >
              <Link
                href={it.href}
                className="ri__row"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${it.title}: ${it.tag}. See ${it.project}`}
              >
                <span className={`ri__shape ri__shape--${it.shape}`} aria-hidden="true" />
                <span className="ri__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="ri__text">
                  <span className="ri__name">{it.title}</span>
                  <span className="ri__tagWrap"><span className="ri__tag">{it.tag} <em>· {it.project}</em></span></span>
                </span>
                <span className="ri__thumb" aria-hidden="true">
                  {it.video ? (
                    <video ref={(v) => { vids.current[i] = v; }} src={it.video} poster={it.poster} muted loop playsInline preload="none" />
                  ) : (
                    <img src={it.poster} alt="" loading="lazy" />
                  )}
                </span>
                <span className="ri__arrow" aria-hidden="true">→</span>
              </Link>
              {on && autoplay && <span className="ri__timer" key={`t${active}`} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      <div className="ri__lower">
        <div className="ri__skills">
          <h3 className="ri__sub">Skills</h3>
          {SKILLS.map((g, gi) => (
            <div className="ri__group" key={g.group} style={{ "--c": g.color } as CSSProperties}>
              <span className="ri__glabel">{g.group}</span>
              <ul>
                {g.items.map((s, si) => (
                  <li key={s} style={{ "--d": gi * 4 + si } as CSSProperties}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="ri__now">
          <h3 className="ri__sub">Now</h3>
          <ul>
            {NOW.map((n, i) => (
              <li key={n.what} style={{ "--c": n.color, "--d": i } as CSSProperties}>
                <Link href={n.href}>
                  <span className="ri__live" aria-hidden="true" />
                  <b>{n.what}</b>
                  <em>{n.note}</em>
                  <span className="ri__go" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .ri { --ease: cubic-bezier(.22,1,.36,1); --swing: cubic-bezier(.65,0,.35,1);
          max-width: 1100px; margin: 0 auto; padding: 0 clamp(20px, 3vw, 40px) clamp(44px, 5.5vw, 76px); color: ${K}; }
        .ri__head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: clamp(12px, 1.6vw, 20px); }
        .ri__title, .ri__sub { font-family: var(--font-bebas), sans-serif; font-weight: 400; letter-spacing: .04em; text-transform: uppercase; margin: 0; }
        .ri__title { font-size: clamp(22px, 2.8vw, 34px); }
        .ri__sub { font-size: clamp(18px, 2vw, 24px); margin-bottom: 14px; }
        .ri__story { font-family: var(--font-geist-sans), sans-serif; font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; color: ${R}; text-decoration: none; }
        .ri__story span { display: inline-block; transition: transform .3s var(--ease); }
        .ri__story:hover span { transform: translateX(5px); }

        /* ── the list: short text, a small clip that wakes up on hover ── */
        .ri__list { list-style: none; margin: 0; padding: 0; border-top: 1.5px solid ${K}; }
        .ri__list li { position: relative; border-bottom: 1.5px solid ${K}; }
        .ri__row {
          position: relative; isolation: isolate; overflow: hidden; display: grid;
          grid-template-columns: 22px 30px minmax(0, 1fr) 116px 24px; align-items: center; gap: clamp(10px, 1.4vw, 18px);
          padding: clamp(10px, 1.1vw, 14px) 14px; color: ${K}; text-decoration: none;
        }
        .ri__row::before {
          content: ""; position: absolute; inset: 0; z-index: -1; background: var(--c);
          transform: scaleX(0); transform-origin: left; transition: transform .6s var(--swing);
        }
        .ri__list li[data-on] .ri__row::before { transform: scaleX(1); }
        .ri__list li[data-on] .ri__row { color: var(--ink); }
        .ri__row:focus-visible { outline: 3px solid ${B}; outline-offset: -3px; }
        .ri__text { display: grid; min-width: 0; }
        .ri__name {
          font-family: var(--font-bebas), sans-serif; font-size: clamp(24px, 2.6vw, 36px); line-height: 1; letter-spacing: .02em;
          text-transform: uppercase; transition: transform .5s var(--ease);
        }
        .ri__list li[data-on] .ri__name { transform: translateX(6px); }
        .ri__tagWrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s var(--swing); }
        .ri__tag {
          overflow: hidden; font-family: var(--font-geist-sans), sans-serif; font-weight: 600; font-size: clamp(13.5px, 1.1vw, 15px); line-height: 1.4;
          opacity: 0; transform: translateY(-6px); transition: opacity .35s, transform .5s var(--ease);
        }
        .ri__tag em { font-style: normal; opacity: .7; }
        .ri__list li[data-on] .ri__tagWrap { grid-template-rows: 1fr; }
        .ri__list li[data-on] .ri__tag { opacity: 1; transform: translate(6px, 0); padding-top: 6px; transition-delay: .12s; }
        .ri__num { font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: .08em; opacity: .55; }
        .ri__arrow { font-size: 20px; opacity: 0; transform: translateX(-10px); transition: opacity .3s, transform .45s var(--ease); }
        .ri__list li[data-on] .ri__arrow { opacity: 1; transform: none; }
        .ri__shape { width: 16px; height: 16px; background: var(--c); transition: transform .6s var(--ease), background .3s; }
        .ri__shape--circle { border-radius: 50%; }
        .ri__shape--triangle { width: 0; height: 0; background: none; border-left: 9px solid transparent; border-right: 9px solid transparent; border-bottom: 16px solid var(--c); }
        .ri__list li[data-on] .ri__shape { transform: rotate(180deg) scale(1.15); background: var(--ink); }
        .ri__list li[data-on] .ri__shape--triangle { background: none; border-bottom-color: var(--ink); }
        .ri__row:hover .ri__shape { transform: rotate(90deg) scale(1.1); }

        .ri__thumb {
          position: relative; width: 116px; aspect-ratio: 16 / 10; overflow: hidden; border: 2px solid ${K}; border-radius: 8px; background: ${K};
          filter: grayscale(1); opacity: .5; transform: scale(.9);
          transition: filter .5s, opacity .5s, transform .6s var(--ease), box-shadow .6s var(--ease);
        }
        .ri__thumb img, .ri__thumb video { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(1.15); transition: transform 1.2s var(--ease); }
        .ri__list li[data-on] .ri__thumb { filter: none; opacity: 1; transform: scale(1) rotate(-3deg); box-shadow: 4px 4px 0 ${K}; }
        .ri__list li[data-on] .ri__thumb img, .ri__list li[data-on] .ri__thumb video { transform: scale(1); }
        .ri__timer { position: absolute; left: 0; bottom: -1.5px; height: 3px; width: 100%; background: ${K}; transform-origin: left; animation: riTimer ${DWELL}ms linear both; pointer-events: none; }

        /* entrance */
        .ri__list li { opacity: 0; transform: translateY(24px); }
        .ri[data-in] .ri__list li { opacity: 1; transform: none; transition: opacity .6s var(--ease) calc(var(--i) * 70ms), transform .7s var(--ease) calc(var(--i) * 70ms); }

        /* ── skills + now ── */
        .ri__lower { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(18px, 2.6vw, 40px); margin-top: clamp(32px, 4vw, 52px); }
        .ri__group { display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: start; padding: 10px 0; border-top: 1px dashed rgba(13,13,13,.25); }
        .ri__glabel { font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; padding-top: 7px; display: flex; align-items: center; gap: 7px; }
        .ri__glabel::before { content: ""; width: 8px; height: 8px; background: var(--c); }
        .ri__group ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 7px; }
        .ri__group li {
          font-family: var(--font-geist-sans), sans-serif; font-weight: 600; font-size: 13.5px; padding: 6px 12px; border: 1.5px solid ${K};
          border-radius: 999px; background: transparent; cursor: default;
          opacity: 0; transform: scale(.7);
          transition: background .25s, color .25s, transform .35s var(--ease), box-shadow .35s var(--ease);
        }
        .ri[data-in] .ri__group li { opacity: 1; transform: none; transition: opacity .4s var(--ease) calc(.35s + var(--d) * 45ms), transform .5s cubic-bezier(.34,1.56,.64,1) calc(.35s + var(--d) * 45ms), background .25s, color .25s, box-shadow .35s var(--ease); }
        .ri[data-in] .ri__group li:hover { background: var(--c); color: ${"var(--chip-ink, #F5E6C0)"}; transform: translateY(-3px) rotate(-2deg); box-shadow: 3px 3px 0 ${K}; transition-delay: 0s; }
        .ri__group[style*="${Y}"] li:hover { --chip-ink: ${K}; }

        .ri__now ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .ri__now li { opacity: 0; transform: translateX(20px); }
        .ri[data-in] .ri__now li { opacity: 1; transform: none; transition: opacity .5s var(--ease) calc(.5s + var(--d) * 90ms), transform .6s var(--ease) calc(.5s + var(--d) * 90ms); }
        .ri__now a {
          position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: 14px auto 1fr 20px; align-items: center; gap: 12px;
          padding: 13px 16px; border: 1.5px solid ${K}; border-radius: 12px; text-decoration: none; color: ${K};
          transition: transform .4s var(--ease), box-shadow .4s var(--ease);
        }
        .ri__now a::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--c); opacity: .18; transform: translateX(-101%); transition: transform .5s var(--swing); }
        .ri__now a:hover { transform: translate(-3px, -3px); box-shadow: 4px 4px 0 ${K}; }
        .ri__now a:hover::before { transform: none; }
        .ri__now b { font-family: var(--font-geist-sans), sans-serif; font-weight: 800; font-size: 15px; white-space: nowrap; }
        .ri__now em { font-style: normal; font-family: var(--font-geist-sans), sans-serif; font-size: 14px; color: #364153; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .ri__go { transition: transform .35s var(--ease); }
        .ri__now a:hover .ri__go { transform: translateX(4px); }
        .ri__live { position: relative; width: 10px; height: 10px; border-radius: 50%; background: var(--c); }
        .ri__live::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid var(--c); animation: riPulse 1.8s ease-out infinite; }

        @keyframes riTimer { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes riPop { from { opacity: 0; transform: translateY(-6px) scale(.9); } }
        @keyframes riUp { from { opacity: 0; transform: translateY(10px); } }
        @keyframes riPulse { from { opacity: .9; transform: scale(.6); } to { opacity: 0; transform: scale(1.8); } }

        @media (max-width: 820px) {
          .ri__lower { grid-template-columns: 1fr; }
          .ri__row { grid-template-columns: 16px minmax(0, 1fr) 76px; gap: 12px; padding: 12px 4px; }
          .ri__num, .ri__arrow { display: none; }
          .ri__name { font-size: 24px; }
          .ri__tagWrap { grid-template-rows: 1fr; }
          .ri__tag { opacity: .85; transform: none; padding-top: 4px; font-size: 13.5px; }
          .ri__thumb { width: 76px; filter: none; opacity: 1; transform: none; }
          .ri__thumb img, .ri__thumb video { transform: none; }
          .ri__group { grid-template-columns: 1fr; gap: 8px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ri *, .ri *::before, .ri *::after { transition: none !important; animation: none !important; }
          .ri__list li, .ri__group li, .ri__now li { opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </div>
  );
}

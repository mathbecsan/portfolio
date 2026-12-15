"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { TOPICS } from "./EighthScreen";

/* ── /contact header ─────────────────────────────────────────────────────
 * "Let's talk" in big type whose letters hop on hover, beside a Bauhaus
 * envelope built from shapes: it follows the cursor, its flap opens on hover,
 * and its pieces fan out as you scroll. A topic ticker runs underneath. */

export default function ContactHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    if (reduce) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0, sp = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    };
    const tick = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      const target = Math.min(1, window.scrollY / Math.max(1, el.offsetHeight));
      sp += (target - sp) * 0.1;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      el.style.setProperty("--sp", sp.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const word = (w: string, offset: number) =>
    w.split("").map((ch, i) => (
      <span key={i} className="ch-l" style={{ "--i": i + offset } as CSSProperties} aria-hidden="true">{ch === "'" ? "’" : ch}</span>
    ));

  return (
    <header className="ch below-site-nav" ref={ref}>
      <style>{CH_CSS}</style>
      <div className="ch__inner">
        <div className="ch__text">
          <p className="ch__eyebrow"><i aria-hidden="true" />Contact</p>
          <h1 className="ch__title" aria-label="Let's talk">
            <span className="ch__row">{word("LET'S", 0)}</span>
            <span className="ch__row ch__row--2">{word("TALK", 5)}<span className="ch__dot" aria-hidden="true" /></span>
          </h1>
          <p className="ch__intro">
            Have a project in mind, a question, or just want to say hello? Write me a postcard below, or pick another way to reach me.
          </p>
          <a className="ch__cta" href="#postcard">Write a postcard <span aria-hidden="true">↓</span></a>
        </div>

        <a className="ch__env" href="#postcard" aria-label="Jump to the postcard">
          <span className="ch__sun" aria-hidden="true" />
          <span className="ch__arc" aria-hidden="true" />
          <span className="ch__body" aria-hidden="true">
            <span className="ch__letter"><b /><b /><b /></span>
            <span className="ch__fold ch__fold--l" />
            <span className="ch__fold ch__fold--r" />
            <span className="ch__flap" />
            <span className="ch__seal" />
          </span>
          <span className="ch__sq" aria-hidden="true" />
          <span className="ch__ring" aria-hidden="true" />
        </a>
      </div>

      <div className="ch__ticker" aria-hidden="true">
        <div className="ch__track">
          {[0, 1, 2, 3].map((k) => (
            <span key={k}>{TOPICS.map((t) => <b key={t}>{t}<i>✦</i></b>)}</span>
          ))}
        </div>
      </div>
    </header>
  );
}

const CH_CSS = `
.ch { position: relative; overflow: hidden; color: var(--cream); --px: 0; --py: 0; --sp: 0;
  background-color: var(--ink);
  background-image: linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 80px 80px; }
.ch__inner { max-width: 1320px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: center; gap: clamp(24px, 4vw, 64px);
  padding: clamp(40px, 6vw, 96px) var(--gutter) clamp(48px, 6vw, 96px); }
@media (max-width: 860px) { .ch__inner { grid-template-columns: 1fr; } .ch__env { width: min(82%, 360px); } }
.ch__eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 10px; font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
.ch__eyebrow i { width: 10px; height: 10px; background: var(--bauhaus-red); }
.ch__title { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(96px, 15vw, 230px); line-height: 0.84; letter-spacing: 0.01em; }
.ch__row { display: flex; align-items: flex-end; }
.ch__row--2 { color: transparent; -webkit-text-stroke: 3px var(--cream); }
.ch-l { display: inline-block; cursor: default;
  animation: ch-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i) * 70ms) backwards;
  transition: color 0.25s, -webkit-text-stroke-color 0.25s, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }
.ch-l:hover { color: var(--bauhaus-yellow); -webkit-text-stroke-color: var(--bauhaus-yellow); transform: translateY(-0.08em) rotate(-5deg); }
@keyframes ch-in { from { opacity: 0; transform: translateY(0.5em) rotate(8deg); } }
.ch__dot { width: 0.2em; height: 0.2em; margin: 0 0 0.08em 0.06em; border-radius: 50%; background: var(--bauhaus-red); -webkit-text-stroke: 0;
  animation: ch-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 700ms backwards, ch-pulse 2.4s ease-in-out 1.6s infinite; }
@keyframes ch-pulse { 50% { transform: scale(1.25); } }
.ch__intro { margin: clamp(20px, 2.4vw, 32px) 0 0; max-width: 520px; font-family: Georgia, "Times New Roman", serif; font-size: clamp(16px, 1.4vw, 20px); line-height: 1.6; color: rgba(240,237,230,0.78); }
.ch__cta { display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; padding: 14px 22px; background: var(--bauhaus-red); color: #fff; text-decoration: none;
  font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; transition: background 0.2s, color 0.2s; }
.ch__cta:hover { background: var(--cream); color: var(--ink); }
.ch__cta span { display: inline-block; animation: ch-bob 1.8s ease-in-out infinite; }
@keyframes ch-bob { 50% { transform: translateY(4px); } }

/* Envelope composition */
.ch__env { position: relative; display: block; width: min(100%, 520px); aspect-ratio: 1.1; margin-inline: auto; perspective: 900px; }
.ch__sun, .ch__arc, .ch__sq, .ch__ring, .ch__body { position: absolute; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.ch__sun { width: 46%; aspect-ratio: 1; border-radius: 50%; background: var(--bauhaus-yellow); left: -2%; top: 0;
  transform: translate(calc(var(--px) * -40px - var(--sp) * 60px), calc(var(--py) * -30px - var(--sp) * 80px)); }
.ch__arc { width: 52%; aspect-ratio: 2 / 1; border-radius: 999px 999px 0 0; background: var(--bauhaus-blue); right: -4%; bottom: 4%;
  transform: translate(calc(var(--px) * 50px + var(--sp) * 70px), calc(var(--py) * 30px + var(--sp) * 60px)) rotate(calc(var(--sp) * 40deg)); }
.ch__sq { width: 15%; aspect-ratio: 1; background: var(--bauhaus-red); right: 8%; top: 4%;
  transform: translate(calc(var(--px) * 70px + var(--sp) * 40px), calc(var(--py) * 60px - var(--sp) * 90px)) rotate(calc(12deg + var(--sp) * 160deg)); }
.ch__ring { width: 13%; aspect-ratio: 1; border-radius: 50%; border: 4px solid var(--cream); left: 6%; bottom: 8%;
  transform: translate(calc(var(--px) * -60px - var(--sp) * 50px), calc(var(--py) * 50px + var(--sp) * 70px)); }
.ch__body { left: 12%; right: 12%; top: 24%; bottom: 18%; background: #FFFDF7; border: 3px solid var(--ink); box-shadow: 12px 12px 0 rgba(0,0,0,0.45);
  transform: translate(calc(var(--px) * 24px), calc(var(--py) * 18px)) rotate(calc(-4deg + var(--px) * 6deg + var(--sp) * -8deg)); transform-style: preserve-3d; }
.ch__fold { position: absolute; bottom: 0; width: 50%; height: 62%; background: #F3EFE6; }
.ch__fold--l { left: 0; clip-path: polygon(0 0, 100% 100%, 0 100%); }
.ch__fold--r { right: 0; clip-path: polygon(100% 0, 100% 100%, 0 100%); }
.ch__flap { position: absolute; left: 0; right: 0; top: 0; height: 60%; background: var(--bauhaus-red); clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top; transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1); z-index: 2; }
.ch__seal { position: absolute; left: 50%; top: 52%; width: 16%; aspect-ratio: 1; border-radius: 50%; background: var(--bauhaus-yellow); border: 3px solid var(--ink);
  translate: -50% -50%; z-index: 3; transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s; }
.ch__letter { position: absolute; left: 10%; right: 10%; top: 10%; height: 70%; background: #fff; border: 2px solid var(--ink); display: grid; align-content: start; gap: 9%; padding: 10% 10% 0;
  transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1) 0.1s; z-index: 1; }
.ch__letter b { display: block; height: 6px; background: var(--ink); opacity: 0.8; }
.ch__letter b:nth-child(2) { width: 70%; background: var(--bauhaus-blue); }
.ch__letter b:nth-child(3) { width: 45%; }
.ch__env:hover .ch__flap, .ch__env:focus-visible .ch__flap { transform: rotateX(180deg); z-index: 0; }
.ch__env:hover .ch__seal, .ch__env:focus-visible .ch__seal { transform: scale(0) rotate(180deg); opacity: 0; }
.ch__env:hover .ch__letter, .ch__env:focus-visible .ch__letter { transform: translateY(-48%); }
.ch__env:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 6px; }

.ch__ticker { overflow: hidden; background: var(--bauhaus-yellow); color: var(--ink); padding: 12px 0; border-top: 3px solid var(--ink); }
.ch__track { display: flex; width: max-content; animation: ch-tick 40s linear infinite; }
.ch__track > span { display: flex; flex-shrink: 0; }
.ch__track b { display: inline-flex; align-items: center; gap: 22px; padding-right: 22px; font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2.4vw, 34px); letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; }
.ch__track i { font-style: normal; color: var(--bauhaus-red); }
@keyframes ch-tick { to { transform: translateX(-50%); } }

@media (prefers-reduced-motion: reduce) {
  .ch-l, .ch__dot, .ch__cta span, .ch__track { animation: none !important; }
}
`;

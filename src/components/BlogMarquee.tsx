"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/* Blog placeholder: two giant rows of type sliding in opposite directions.
 * Words alternate colour, light up under the cursor, and the rows lean with
 * scroll speed. Reduced motion → static rows. */

const ROW_A = ["Coming", "soon", "Coming", "soon", "Coming", "soon"];
const ROW_B = ["I", "promise", "I", "promise", "I", "promise"];

function Row({ words, dir, tone }: { words: string[]; dir: "l" | "r"; tone: "a" | "b" }) {
  const set = (
    <span className="bm__set">
      {words.map((w, i) => (
        <span key={i} className={`bm__w bm__w--${tone}${i % 2 ? " bm__w--alt" : ""}`}>
          {w}
          <i aria-hidden="true">{i % 2 ? "✦" : "·"}</i>
        </span>
      ))}
    </span>
  );
  return (
    <div className={`bm__row bm__row--${dir}`} aria-hidden="true">
      <div className="bm__track">{set}{set}</div>
    </div>
  );
}

export default function BlogMarquee() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = window.scrollY, skew = 0, raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const v = y - last;
      last = y;
      skew += (Math.max(-12, Math.min(12, v * 0.6)) - skew) * 0.12;
      el.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
    <section className="bm" ref={ref} aria-label="The blog is coming soon">
      <style>{BM_CSS}</style>
      <h2 className="bm__sr">Coming soon. I promise.</h2>
      <Row words={ROW_A} dir="l" tone="a" />
      <Row words={ROW_B} dir="r" tone="b" />
      <div className="bm__foot">
        <p className="bm__note">
          <span className="bm__dot" aria-hidden="true" />
          Drafts in progress: notes on design, research, robots and the stories behind the work.
        </p>
        <a className="bm__link" href="/news">Meanwhile, read the news →</a>
      </div>
    </section>
    <section className="bd" aria-labelledby="bd-title">
      <h2 id="bd-title" className="bd__title">On the desk</h2>
      <p className="bd__lede">What the first posts will be about.</p>
      <ul className="bd__grid">
        {DESK.map((d) => (
          <li key={d.t} className="bd__tile" style={{ "--c": d.c } as CSSProperties}>
            <span className={`bd__shape bd__shape--${d.s}`} aria-hidden="true" />
            <b>{d.t}</b>
            <span>{d.d}</span>
          </li>
        ))}
      </ul>
    </section>
    </>
  );
}

const DESK = [
  { t: "Design", d: "How the work takes shape, from rough draft to the details.", c: "var(--bauhaus-red)", s: "circle" },
  { t: "Research", d: "What people told us, and what changed because of it.", c: "var(--bauhaus-blue)", s: "square" },
  { t: "Robots", d: "Reachy, Gita and friends: building things people talk to.", c: "var(--bauhaus-yellow)", s: "triangle" },
  { t: "Stories", d: "The people, places and films behind each project.", c: "var(--ink)", s: "half" },
];

const BM_CSS = `
.bm { position: relative; overflow: hidden; background: #fff; color: var(--ink);
  min-height: calc(100svh - var(--site-nav-h)); display: flex; flex-direction: column; justify-content: center;
  padding: clamp(32px, 6vw, 72px) 0; --skew: 0deg; }
.bm__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.bm__row { overflow: hidden; transform: skewX(var(--skew)); }
.bm__track { display: flex; width: max-content; }
.bm__set { display: flex; flex-shrink: 0; }
.bm__row--l .bm__track { animation: bm-l 38s linear infinite; }
.bm__row--r .bm__track { animation: bm-r 34s linear infinite; }
.bm:hover .bm__track { animation-duration: 70s; }
@keyframes bm-l { to { transform: translateX(-50%); } }
@keyframes bm-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
.bm__w { display: inline-flex; align-items: center; gap: 0.18em; padding-right: 0.18em;
  font-family: var(--font-display); font-size: clamp(96px, 19vw, 300px); line-height: 0.92; letter-spacing: 0.01em;
  text-transform: uppercase; white-space: nowrap; cursor: default;
  transition: color 0.25s ease, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), -webkit-text-stroke-color 0.25s; }
.bm__w i { -webkit-text-stroke: 0; font-style: normal; font-size: 0.32em; color: var(--bauhaus-yellow); transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.bm__w--a { color: var(--ink); }
.bm__w--a.bm__w--alt { color: var(--bauhaus-red); }
.bm__w--b { color: transparent; -webkit-text-stroke: 2px var(--ink); }
.bm__w--b.bm__w--alt { color: var(--bauhaus-blue); -webkit-text-stroke-color: var(--bauhaus-blue); }
.bm__w:hover { transform: translateY(-0.06em) rotate(-2deg); color: var(--bauhaus-yellow); -webkit-text-stroke-color: var(--bauhaus-yellow); }
.bm__w:hover i { transform: rotate(180deg) scale(1.3); }
.bm__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px;
  padding: clamp(24px, 4vw, 48px) var(--gutter) 0; }
.bm__note { display: flex; align-items: center; gap: 12px; margin: 0; max-width: 560px;
  font-family: var(--font-body); font-size: clamp(14px, 1.2vw, 17px); line-height: 1.5; color: rgba(31, 41, 55, 0.75); }
.bm__dot { width: 10px; height: 10px; border-radius: 50%; background: var(--bauhaus-red); flex-shrink: 0; animation: b-pulse 1.6s ease-in-out infinite; }
.bm__link { font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--ink); text-decoration: none; padding: 10px 16px; border: 1.5px solid var(--ink); border-radius: 3px;
  transition: background 0.2s, color 0.2s; }
.bm__link:hover { background: var(--ink); color: #fff; }
@media (prefers-reduced-motion: reduce) {
  .bm__track { animation: none !important; }
  .bm__row { transform: none; }
  .bm__dot { animation: none; }
}
.bd { background: #fff; color: var(--ink); padding: clamp(56px, 8vw, 120px) var(--gutter) clamp(72px, 9vw, 140px); border-top: 3px solid var(--ink); }
.bd__title { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(56px, 9vw, 140px); line-height: 0.9; text-transform: uppercase; }
.bd__lede { margin: 10px 0 clamp(28px, 4vw, 48px); font-family: var(--font-body); font-size: clamp(15px, 1.3vw, 18px); color: rgba(31,41,55,0.7); }
.bd__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 22px); }
@media (max-width: 900px) { .bd__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .bd__grid { grid-template-columns: 1fr; } }
.bd__tile { position: relative; overflow: hidden; min-height: 260px; padding: 22px; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px;
  border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 6px 6px 0 var(--ink); transition: transform 0.25s, box-shadow 0.25s; }
.bd__tile:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--ink); }
.bd__tile b { position: relative; font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 3.2vw, 48px); line-height: 1; text-transform: uppercase; }
.bd__tile > span:not(.bd__shape) { position: relative; font-family: var(--font-body); font-size: 15px; line-height: 1.5; color: rgba(31,41,55,0.75); }
.bd__shape { position: absolute; right: -14%; top: -14%; width: 62%; aspect-ratio: 1; background: var(--c); transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
.bd__shape--circle { border-radius: 50%; }
.bd__shape--triangle { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.bd__shape--half { border-radius: 999px 999px 0 0; aspect-ratio: 2 / 1; top: 0; }
.bd__tile:hover .bd__shape { transform: rotate(90deg) scale(1.12); }
@supports (animation-timeline: view()) {
  .bd__tile { animation: bd-rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; }
  .bd__tile:nth-child(2) { animation-range: entry 8% cover 40%; }
  .bd__tile:nth-child(3) { animation-range: entry 16% cover 45%; }
  .bd__tile:nth-child(4) { animation-range: entry 24% cover 50%; }
  @keyframes bd-rise { from { opacity: 0; translate: 0 80px; rotate: -3deg; } }
}
@media (prefers-reduced-motion: reduce) { .bd__tile { animation: none !important; } }
`;

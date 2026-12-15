"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { HEADLINE_STATS, NEWS, NEWS_TAGS, type NewsEntry, type NewsTag } from "@/data/news";

/* ── /news ───────────────────────────────────────────────────────────────
 * Kinetic header (letters and shapes follow the cursor, counters count up),
 * a ticker of every headline, tag filters, and a timeline whose big month
 * label stays pinned and flips as you scroll. Cards rise in, tilt toward
 * the cursor and glow in their tag colour. Entries live in src/data/news.ts. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const parse = (d: string) => { const [y, m] = d.split("-").map(Number); return { y, m: (m || 1) - 1 }; };
const short = (d: string) => MONTHS[parse(d).m];
const long = (d: string) => `${FULL[parse(d).m]} ${parse(d).y}`;

const reduced = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

function Shape({ kind, color }: { kind: (typeof NEWS_TAGS)[NewsTag]["shape"]; color: string }) {
  return (
    <svg className="nf-shape" viewBox="0 0 100 100" aria-hidden="true">
      {kind === "star" && <path d="M50 0 L61 39 L100 50 L61 61 L50 100 L39 61 L0 50 L39 39 Z" fill={color} />}
      {kind === "triangle" && <polygon points="50,6 96,92 4,92" fill={color} />}
      {kind === "square" && <rect x="12" y="12" width="76" height="76" fill={color} />}
      {kind === "half" && <path d="M4 70 A46 46 0 0 1 96 70 Z" fill={color} />}
      {kind === "bars" && <><rect x="8" y="14" width="18" height="72" fill={color} /><rect x="41" y="30" width="18" height="56" fill={color} /><rect x="74" y="46" width="18" height="40" fill={color} /></>}
      {kind === "circle" && <circle cx="50" cy="50" r="42" fill={color} />}
    </svg>
  );
}

/* Counts up from 0 the first time it scrolls into view. */
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    setN(0);
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now(), dur = 1400;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - k, 4))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Card({ e, i, total }: { e: NewsEntry; i: number; total: number }) {
  const t = NEWS_TAGS[e.tag];
  const tilt = (ev: PointerEvent<HTMLElement>) => {
    if (ev.pointerType !== "mouse") return;
    const el = ev.currentTarget, r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (!reduced()) {
      el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    }
  };
  const reset = (ev: PointerEvent<HTMLElement>) => {
    ev.currentTarget.style.setProperty("--rx", "0deg");
    ev.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <article className="nf-card" style={{ "--c": t.color } as CSSProperties} onPointerMove={tilt} onPointerLeave={reset}>
      <span className="nf-card__glow" aria-hidden="true" />
      <Shape kind={t.shape} color={t.color} />
      <div className="nf-card__top">
        <span className="nf-card__n">{String(total - i).padStart(2, "0")}</span>
        <span className="nf-card__tag">{e.tag}</span>
        <time className="nf-card__date" dateTime={e.date}>{long(e.date)}</time>
      </div>
      <h3 className="nf-card__title">{e.title}</h3>
      {e.stat && (
        <p className="nf-card__stat"><b><CountUp value={e.stat.value} suffix={e.stat.suffix} /></b> {e.stat.label}</p>
      )}
      {e.body && <p className="nf-card__body">{e.body}</p>}
      {e.href && <Link className="nf-card__link" href={e.href}>{e.linkLabel ?? "Read more"} <span aria-hidden="true">→</span></Link>}
    </article>
  );
}

const TAGS = (Object.keys(NEWS_TAGS) as NewsTag[]).filter((t) => NEWS.some((e) => e.tag === t));

export default function NewsFeed() {
  const [filter, setFilter] = useState<NewsTag | "All">("All");
  const [active, setActive] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const rescroll = useRef(false);
  const items = filter === "All" ? NEWS : NEWS.filter((e) => e.tag === filter);
  const current = items[Math.min(active, items.length - 1)] ?? NEWS[0];
  const months = Array.from(new Set(items.map((e) => e.date)));
  const years = Array.from(new Set(NEWS.map((e) => parse(e.date).y)));

  // Cursor-follow for the header: letters and shapes drift with the pointer.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reduced()) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const move = (ev: globalThis.PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (ev.clientX - r.left) / r.width - 0.5;
      ty = (ev.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--sx", `${ev.clientX - r.left}px`);
      el.style.setProperty("--sy", `${ev.clientY - r.top}px`);
    };
    const tick = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  // Reveal cards as they enter, and track which one sits mid-screen.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const lis = Array.from(list.querySelectorAll<HTMLLIElement>(":scope > li"));
    const reveal = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.setAttribute("data-in", ""); reveal.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    const spot = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }), { rootMargin: "-45% 0px -50% 0px" });
    lis.forEach((li) => { reveal.observe(li); spot.observe(li); });
    if (rescroll.current && timeRef.current) {
      rescroll.current = false;
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-nav-h")) || 76;
      window.scrollTo({ top: timeRef.current.getBoundingClientRect().top + window.scrollY - nav - 40, behavior: reduced() ? "auto" : "smooth" });
    }
    return () => { reveal.disconnect(); spot.disconnect(); };
  }, [filter]);

  const pick = (f: NewsTag | "All") => {
    // If the reader is already inside the timeline, bring them back to its top once the list re-renders.
    rescroll.current = (timeRef.current?.getBoundingClientRect().top ?? 0) < 0;
    setFilter(f);
    setActive(0);
  };

  const jump = (d: string) => {
    const i = items.findIndex((e) => e.date === d);
    listRef.current?.querySelectorAll("li")[i]?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
  };

  const progress = items.length > 1 ? Math.min(active, items.length - 1) / (items.length - 1) : 1;

  return (
    <div className="nf">
      <style>{NF_CSS}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="nf-hero below-site-nav" ref={heroRef}>
        <span className="nf-hero__spot" aria-hidden="true" />
        <span className="nf-float nf-float--c" aria-hidden="true" />
        <span className="nf-float nf-float--t" aria-hidden="true" />
        <span className="nf-float nf-float--s" aria-hidden="true" />
        <div className="nf-hero__inner">
          <p className="nf-eyebrow"><i aria-hidden="true" />Dispatches · {years.join("–")}</p>
          <h1 className="nf-title" aria-label="News">
            {"NEWS".split("").map((ch, i) => (
              <span key={i} className="nf-l" style={{ "--i": i } as CSSProperties} aria-hidden="true">{ch}</span>
            ))}
          </h1>
          <div className="nf-hero__row">
            <p className="nf-intro">Awards, fellowships, programs and milestones, newest first. Scroll the timeline, or filter by kind.</p>
            <a className="nf-latest" href="#news-list" style={{ "--c": NEWS_TAGS[NEWS[0].tag].color } as CSSProperties}>
              <span className="nf-latest__k"><b className="nf-live" aria-hidden="true" />Latest · {long(NEWS[0].date)}</span>
              <span className="nf-latest__t">{NEWS[0].title}</span>
              <span className="nf-latest__go" aria-hidden="true">↓</span>
            </a>
          </div>
          <ul className="nf-stats">
            {HEADLINE_STATS.map((s) => (
              <li key={s.label}><b><CountUp value={s.value} suffix={s.suffix} /></b><span>{s.label}</span></li>
            ))}
          </ul>
        </div>
      </header>

      {/* ── Ticker ─────────────────────────────────────────────── */}
      <div className="nf-ticker" aria-hidden="true">
        <div className="nf-ticker__track">
          {[0, 1].map((k) => (
            <span key={k}>{NEWS.map((e) => <b key={e.title}>{e.title}<i style={{ color: NEWS_TAGS[e.tag].color }}>✦</i></b>)}</span>
          ))}
        </div>
      </div>

      {/* ── Filters ────────────────────────────────────────────── */}
      <div className="nf-filters" role="group" aria-label="Filter updates">
        {(["All", ...TAGS] as const).map((f) => {
          const n = f === "All" ? NEWS.length : NEWS.filter((e) => e.tag === f).length;
          const c = f === "All" ? "var(--cream)" : NEWS_TAGS[f].color;
          return (
            <button key={f} type="button" className="nf-chip" aria-pressed={filter === f} onClick={() => pick(f)} style={{ "--c": c } as CSSProperties}>
              {f !== "All" && <i aria-hidden="true" />}{f}<sup>{n}</sup>
            </button>
          );
        })}
      </div>

      {/* ── Timeline ───────────────────────────────────────────── */}
      <section className="nf-time" aria-label="Timeline" ref={timeRef}>
        <aside className="nf-rail" aria-hidden="true" style={{ "--c": NEWS_TAGS[current.tag].color, "--p": progress } as CSSProperties}>
          <div className="nf-rail__month" key={current.date + filter}>
            <span>{short(current.date)}</span>
          </div>
          <p className="nf-rail__year">{parse(current.date).y} <em>· {current.tag}</em></p>
          <div className="nf-rail__bar"><i /></div>
          <ol className="nf-rail__ticks">
            {months.map((d) => (
              <li key={d}>
                <button type="button" tabIndex={-1} data-on={d === current.date || undefined} onClick={() => jump(d)}>{short(d)}</button>
              </li>
            ))}
          </ol>
        </aside>

        <ol className="nf-list" id="news-list" ref={listRef}>
          {items.map((e, i) => (
            <li key={filter + e.title} data-i={i} style={{ "--d": `${(i % 3) * 60}ms` } as CSSProperties}>
              <Card e={e} i={NEWS.indexOf(e)} total={NEWS.length} />
            </li>
          ))}
        </ol>
      </section>

      <footer className="nf-end">
        <p className="nf-end__t">That&apos;s the latest.<br /><em>More on the way.</em></p>
        <div className="nf-end__links">
          <Link href="/blog" className="nf-btn">Read the blog →</Link>
          <Link href="/contact" className="nf-btn nf-btn--solid">Get in touch →</Link>
        </div>
      </footer>
    </div>
  );
}

const NF_CSS = `
.nf { background: #0b0b0b; color: var(--cream); overflow-x: clip; }

/* Header */
.nf-hero { position: relative; overflow: hidden; --px: 0; --py: 0; --sx: 50%; --sy: 40%;
  background-color: #0b0b0b;
  background-image: linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 72px 72px; }
.nf-hero__spot { position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(420px circle at var(--sx) var(--sy), rgba(251,191,36,0.13), transparent 70%); }
.nf-hero__inner { position: relative; z-index: 1; padding: clamp(40px, 6vw, 88px) var(--gutter) clamp(36px, 5vw, 64px); max-width: 1440px; margin: 0 auto; }
.nf-eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 6px; font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
.nf-eyebrow i { width: 10px; height: 10px; background: var(--bauhaus-yellow); }
.nf-title { display: flex; margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(120px, 26vw, 400px); line-height: 0.8; letter-spacing: 0.01em; }
.nf-l { display: inline-block; cursor: default;
  transform: translate(calc(var(--px) * (var(--i) + 1) * 14px), calc(var(--py) * (4 - var(--i)) * 10px));
  animation: nf-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i) * 90ms) backwards;
  transition: color 0.25s, -webkit-text-stroke-color 0.25s; }
.nf-l:nth-child(1) { color: var(--cream); }
.nf-l:nth-child(2) { color: transparent; -webkit-text-stroke: 3px var(--cream); }
.nf-l:nth-child(3) { color: var(--bauhaus-red); }
.nf-l:nth-child(4) { color: var(--cream); }
.nf-l:hover { color: var(--bauhaus-yellow); -webkit-text-stroke-color: var(--bauhaus-yellow); animation: nf-jump 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes nf-rise { from { opacity: 0; translate: 0 0.4em; } }
@keyframes nf-jump { 40% { translate: 0 -0.08em; rotate: -4deg; } }
.nf-float { position: absolute; pointer-events: none; z-index: 0; }
.nf-float--c { width: clamp(120px, 18vw, 280px); aspect-ratio: 1; border-radius: 50%; background: var(--bauhaus-blue); right: 6%; top: 12%;
  transform: translate(calc(var(--px) * -60px), calc(var(--py) * -40px)); opacity: 0.9; }
.nf-float--t { width: clamp(90px, 12vw, 180px); aspect-ratio: 1; background: var(--bauhaus-yellow); clip-path: polygon(50% 0, 100% 100%, 0 100%);
  right: 24%; top: 46%; transform: translate(calc(var(--px) * 80px), calc(var(--py) * 60px)) rotate(calc(var(--px) * 40deg)); }
.nf-float--s { width: clamp(50px, 6vw, 90px); aspect-ratio: 1; background: var(--bauhaus-red); right: 4%; top: 62%;
  transform: translate(calc(var(--px) * 40px), calc(var(--py) * 90px)) rotate(calc(12deg + var(--py) * -50deg)); }
.nf-hero__row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 48px; margin-top: clamp(20px, 3vw, 36px); }
.nf-intro { margin: 0; max-width: 460px; font-family: Georgia, "Times New Roman", serif; font-size: clamp(16px, 1.4vw, 20px); line-height: 1.55; color: rgba(240,237,230,0.78); }
.nf-latest { position: relative; display: grid; gap: 6px; max-width: 460px; padding: 18px 56px 18px 20px; text-decoration: none; color: var(--cream);
  background: rgba(22,22,22,0.85); backdrop-filter: blur(8px); border: 1px solid rgba(240,237,230,0.14); border-left: 4px solid var(--c);
  transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), border-color 0.3s; }
.nf-latest:hover { transform: translateY(-3px); border-color: var(--c); }
.nf-latest__k { display: flex; align-items: center; gap: 8px; font-family: var(--font-geist-mono, monospace); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
.nf-live { width: 8px; height: 8px; border-radius: 50%; background: var(--c); animation: b-pulse 1.4s ease-in-out infinite; }
.nf-latest__t { font-family: var(--font-display); font-size: clamp(22px, 2vw, 30px); line-height: 1; letter-spacing: 0.02em; text-transform: uppercase; }
.nf-latest__go { position: absolute; right: 18px; top: 50%; translate: 0 -50%; font-size: 22px; color: var(--c); animation: nf-bob 1.8s ease-in-out infinite; }
@keyframes nf-bob { 50% { transform: translateY(5px); } }
.nf-stats { list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(240,237,230,0.16); }
.nf-stats li { padding: 18px 16px 0 0; display: grid; gap: 4px; }
.nf-stats li + li { padding-left: 18px; border-left: 1px solid rgba(240,237,230,0.16); }
.nf-stats b { font-family: var(--font-display); font-weight: 400; font-size: clamp(44px, 5.5vw, 84px); line-height: 0.9; color: var(--cream); font-variant-numeric: tabular-nums; }
.nf-stats li:nth-child(1) b { color: var(--bauhaus-yellow); }
.nf-stats li > span { font-family: var(--font-body); font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(240,237,230,0.55); }
@media (max-width: 720px) {
  .nf-stats { grid-template-columns: 1fr 1fr; }
  .nf-stats li:nth-child(3) { padding-left: 0; border-left: 0; }
  .nf-stats li:nth-child(n+3) { border-top: 1px solid rgba(240,237,230,0.16); margin-top: 16px; }
  .nf-float--t { display: none; }
}

/* Ticker */
.nf-ticker { overflow: hidden; background: var(--bauhaus-red); color: #fff; padding: 12px 0; transform: rotate(-1.2deg); margin: 0 -2% ; width: 104%; }
.nf-ticker__track { display: flex; width: max-content; animation: nf-tick 60s linear infinite; }
.nf-ticker__track > span { display: flex; flex-shrink: 0; }
.nf-ticker b { display: inline-flex; align-items: center; gap: 22px; padding-right: 22px; font-family: var(--font-display); font-weight: 400; font-size: clamp(20px, 2.2vw, 30px); letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; }
.nf-ticker i { font-style: normal; color: #fff !important; opacity: 0.9; }
.nf-ticker:hover .nf-ticker__track { animation-play-state: paused; }
@keyframes nf-tick { to { transform: translateX(-50%); } }

/* Filters */
.nf-filters { position: sticky; top: var(--site-nav-h); z-index: 20; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
  padding: 14px var(--gutter); margin-top: clamp(28px, 4vw, 48px); background: rgba(11,11,11,0.88); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(240,237,230,0.08); }
.nf-filters::-webkit-scrollbar { display: none; }
.nf-chip { flex-shrink: 0; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; cursor: pointer;
  border: 1.5px solid rgba(240,237,230,0.22); background: transparent; color: rgba(240,237,230,0.8);
  font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
  transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1); }
.nf-chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--c); transition: transform 0.3s; }
.nf-chip sup { font-size: 9px; opacity: 0.6; letter-spacing: 0; }
.nf-chip:hover { border-color: var(--c); color: #fff; transform: translateY(-2px); }
.nf-chip:hover i { transform: scale(1.5); }
.nf-chip[aria-pressed="true"] { background: var(--c); border-color: var(--c); color: #0b0b0b; }
.nf-chip[aria-pressed="true"] i { background: #0b0b0b; }
.nf-chip:focus-visible { outline: 2px solid var(--bauhaus-yellow); outline-offset: 3px; }

/* Timeline */
.nf-time { display: grid; grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.6fr); gap: clamp(24px, 5vw, 80px);
  max-width: 1440px; margin: 0 auto; padding: clamp(40px, 6vw, 96px) var(--gutter) clamp(56px, 8vw, 120px); }
.nf-rail { position: sticky; top: calc(var(--site-nav-h) + 90px); align-self: start; }
.nf-rail__month { font-family: var(--font-display); font-size: clamp(110px, 15vw, 240px); line-height: 0.82; color: var(--c); text-transform: uppercase; overflow: hidden; transition: color 0.4s; }
.nf-rail__month span { display: inline-block; animation: nf-flip 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
@keyframes nf-flip { from { transform: translateY(60%) rotateX(-70deg); opacity: 0; filter: blur(6px); } }
.nf-rail__year { margin: 10px 0 22px; font-family: var(--font-geist-mono, monospace); font-size: 13px; letter-spacing: 0.16em; color: rgba(240,237,230,0.7); }
.nf-rail__year em { font-style: normal; color: var(--c); transition: color 0.4s; }
.nf-rail__bar { height: 3px; background: rgba(240,237,230,0.12); position: relative; overflow: hidden; }
.nf-rail__bar i { position: absolute; inset: 0; background: var(--c); transform-origin: left; transform: scaleX(var(--p)); transition: transform 0.6s cubic-bezier(0.22,1,0.36,1), background 0.4s; }
.nf-rail__ticks { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0 0; padding: 0; }
.nf-rail__ticks button { cursor: pointer; padding: 6px 10px; border: 1px solid rgba(240,237,230,0.18); background: transparent; color: rgba(240,237,230,0.55);
  font-family: var(--font-geist-mono, monospace); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; transition: all 0.25s; }
.nf-rail__ticks button:hover { color: #fff; border-color: rgba(240,237,230,0.5); }
.nf-rail__ticks button[data-on] { background: var(--c); border-color: var(--c); color: #0b0b0b; }

.nf-list { list-style: none; margin: 0; padding: 0; display: grid; gap: clamp(16px, 2vw, 24px); perspective: 1200px; }
.nf-list > li { opacity: 0; transform: translateY(48px) scale(0.97); filter: blur(6px);
  transition: opacity 0.7s ease var(--d), transform 0.9s cubic-bezier(0.22,1,0.36,1) var(--d), filter 0.7s ease var(--d); }
.nf-list > li[data-in] { opacity: 1; transform: none; filter: none; }

.nf-card { position: relative; overflow: hidden; isolation: isolate; padding: clamp(22px, 2.6vw, 36px); padding-right: clamp(80px, 9vw, 130px);
  background: #151515; border: 1px solid rgba(240,237,230,0.1); border-radius: 4px; --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%;
  transform: rotateX(var(--rx)) rotateY(var(--ry)); transform-style: preserve-3d;
  transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, background 0.3s; }
.nf-card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--c); transform: scaleY(0.25); transform-origin: top; transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
.nf-card:hover { border-color: color-mix(in srgb, var(--c) 55%, transparent); background: #181818; }
.nf-card:hover::before { transform: scaleY(1); }
.nf-card__glow { position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: 0; transition: opacity 0.35s;
  background: radial-gradient(360px circle at var(--mx) var(--my), color-mix(in srgb, var(--c) 22%, transparent), transparent 70%); }
.nf-card:hover .nf-card__glow { opacity: 1; }
.nf-shape { position: absolute; right: clamp(18px, 2.4vw, 32px); top: clamp(18px, 2.4vw, 32px); width: clamp(44px, 5vw, 72px); height: auto; opacity: 0.9;
  transition: transform 0.7s cubic-bezier(0.34,1.56,0.64,1); }
.nf-card:hover .nf-shape { transform: rotate(135deg) scale(1.15); }
.nf-card__top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin-bottom: 14px; }
.nf-card__n { font-family: var(--font-geist-mono, monospace); font-size: 12px; color: rgba(240,237,230,0.4); }
.nf-card__tag { padding: 3px 10px; border: 1.5px solid var(--c); color: var(--c); border-radius: 2px; font-family: var(--font-body); font-size: 10px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
.nf-card__date { font-family: var(--font-geist-mono, monospace); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
.nf-card__title { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3vw, 46px); line-height: 0.98; letter-spacing: 0.02em; text-transform: uppercase; color: #fff; }
.nf-card__stat { margin: 14px 0 0; display: flex; align-items: baseline; gap: 10px; font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
.nf-card__stat b { font-family: var(--font-display); font-weight: 400; font-size: clamp(48px, 5vw, 76px); line-height: 0.85; letter-spacing: 0; color: var(--c); font-variant-numeric: tabular-nums; }
.nf-card__body { margin: 14px 0 0; max-width: 62ch; font-family: Georgia, "Times New Roman", serif; font-size: clamp(15px, 1.15vw, 17px); line-height: 1.6; color: rgba(240,237,230,0.75); }
.nf-card__link { display: inline-flex; gap: 8px; margin-top: 18px; padding-bottom: 3px; border-bottom: 1.5px solid var(--c); color: #fff; text-decoration: none;
  font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
.nf-card__link span { transition: transform 0.25s; }
.nf-card__link:hover span { transform: translateX(5px); }

@media (max-width: 900px) {
  .nf-time { grid-template-columns: minmax(0, 1fr); }
  .nf-rail { top: calc(var(--site-nav-h) + 60px); z-index: 10; display: flex; align-items: center; gap: 12px; padding: 10px 14px; margin: 0 calc(-1 * var(--gutter));
    background: rgba(11,11,11,0.9); backdrop-filter: blur(8px); border-bottom: 1px solid rgba(240,237,230,0.08); }
  .nf-rail__month { font-size: 40px; line-height: 1; }
  .nf-rail__year { margin: 0; flex: 1; }
  .nf-rail__bar { position: absolute; left: 0; right: 0; bottom: 0; }
  .nf-rail__ticks { display: none; }
  .nf-card { padding-right: clamp(22px, 2.6vw, 36px); }
  .nf-shape { position: static; display: block; width: 40px; margin-bottom: 14px; }
}

/* Sign-off */
.nf-end { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; padding: clamp(48px, 7vw, 96px) var(--gutter);
  border-top: 1px solid rgba(240,237,230,0.1); max-width: 1440px; margin: 0 auto; }
.nf-end__t { margin: 0; font-family: var(--font-display); font-size: clamp(48px, 7vw, 110px); line-height: 0.9; text-transform: uppercase; }
.nf-end__t em { font-style: normal; color: transparent; -webkit-text-stroke: 2px var(--cream); }
.nf-end__links { display: flex; flex-wrap: wrap; gap: 12px; }
.nf-btn { padding: 14px 22px; border: 2px solid var(--cream); color: var(--cream); text-decoration: none; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; transition: background 0.2s, color 0.2s; }
.nf-btn:hover { background: var(--cream); color: var(--ink); }
.nf-btn--solid { background: var(--bauhaus-red); border-color: var(--bauhaus-red); color: #fff; }
.nf-btn--solid:hover { background: #fff; border-color: #fff; }

@media (prefers-reduced-motion: reduce) {
  .nf-l, .nf-float { transform: none !important; animation: none !important; }
  .nf-ticker__track, .nf-latest__go, .nf-live, .nf-rail__month span { animation: none !important; }
  .nf-list > li { opacity: 1; transform: none; filter: none; transition: none; }
  .nf-card { transform: none !important; }
}
`;

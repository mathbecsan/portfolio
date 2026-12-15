"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ── Case-study building blocks ────────────────────────────────────────
 * Shared by every project case study (first: /experience/human-robot-interaction/connection).
 * Structure, loosely after a classic product case study:
 *   hero (title, lede, meta grid, stats, hero media) → sticky section nav →
 *   numbered sections (overview, problem, process, prototypes, reflection) → credits.
 * Styling lives in CaseStudyStyles below and uses the site tokens (globals.css). */

/* Looping, muted clip: downloads only when near the viewport, pauses when off-screen. */
export function LoopVideo({ src, poster, label, style }: { src: string; poster: string; label: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!el.src) { el.src = src; el.load(); }
        if (!reduce) el.play().catch(() => {});
      } else if (el.src) el.pause();
    }, { rootMargin: "250px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [src]);
  return (
    <video ref={ref} className="cs-video" poster={poster} muted loop playsInline preload="none"
      aria-label={label} style={style} />
  );
}

/* YouTube embed that only loads YouTube when the visitor presses play. */
export function YouTubeFacade({ id, title, poster, cta = "Watch the short film" }: { id: string; title: string; poster: string; cta?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="cs-yt">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="cs-yt__btn" onClick={() => setOn(true)} aria-label={`Play ${title}`}>
          <img src={poster} alt="" loading="lazy" decoding="async" />
          <span className="cs-yt__play" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <span className="cs-yt__label">{cta}</span>
        </button>
      )}
    </div>
  );
}

/* Full video (with sound) that downloads nothing until played. */
export function FullVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  return <video className="cs-video cs-video--full" src={src} poster={poster} controls preload="none" playsInline aria-label={label} />;
}

/* Sticky in-page navigation; highlights the section you're reading. */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-35% 0px -55% 0px" });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);
  return (
    <nav className="cs-toc" aria-label="On this page">
      <div className="cs-toc__inner">
        {items.map((i, n) => (
          <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>
            <span>{String(n + 1).padStart(2, "0")}</span>{i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Section({ id, n, label, title, children, tone = "paper" }: {
  id: string; n: number; label: string; title: ReactNode; children: ReactNode; tone?: "paper" | "ink" | "cream";
}) {
  return (
    <section id={id} className={`cs-sec cs-sec--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="cs-sec__inner">
        <p className="cs-eyebrow"><span>{String(n).padStart(2, "0")}</span>{label}</p>
        <h2 id={`${id}-title`} className="cs-h2">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Figure({ children, caption, className = "" }: { children: ReactNode; caption?: ReactNode; className?: string }) {
  return (
    <figure className={`cs-fig ${className}`}>
      <div className="cs-fig__media">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function CaseStudyStyles() {
  return (
    <style>{`
      .cs { background: var(--paper); color: var(--charcoal); }
      /* hero */
      .cs-hero { background: var(--ink); color: var(--cream); padding: calc(var(--site-nav-h) + clamp(36px, 5vw, 64px)) var(--gutter) clamp(40px, 6vw, 72px);
        background-image: linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 80px 80px; }
      .cs-hero__inner { max-width: 1200px; margin: 0 auto; }
      .cs-hero .crumbs { color: var(--cream); }
      .cs-hero__eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(240,237,230,0.65); }
      .cs-hero__eyebrow::before { content: ""; width: 10px; height: 10px; background: var(--bauhaus-red); }
      .cs-hero h1 { font-family: var(--font-display); font-weight: 400; font-size: clamp(64px, 12vw, 168px); line-height: 0.88; letter-spacing: 0.01em; text-transform: uppercase; margin: 0 0 18px; }
      .cs-hero h1 em { font-style: normal; color: var(--bauhaus-yellow); }
      .cs-lede { font-family: var(--font-body); font-size: clamp(17px, 1.7vw, 22px); line-height: 1.55; color: rgba(240,237,230,0.82); max-width: 760px; margin: 0 0 clamp(28px, 4vw, 44px); }
      .cs-meta { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(240,237,230,0.2); border-bottom: 1px solid rgba(240,237,230,0.2); margin: 0 0 clamp(28px, 4vw, 44px); }
      .cs-meta > div { padding: 18px 18px 18px 0; }
      .cs-meta > div + div { padding-left: 18px; border-left: 1px solid rgba(240,237,230,0.14); }
      .cs-meta dt { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(240,237,230,0.55); margin: 0 0 8px; }
      .cs-meta dd { margin: 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; color: var(--cream); }
      @media (max-width: 860px) { .cs-meta { grid-template-columns: 1fr 1fr; } .cs-meta > div:nth-child(3) { padding-left: 0; border-left: 0; } .cs-meta > div:nth-child(n+3) { border-top: 1px solid rgba(240,237,230,0.14); } }
      .cs-hero__media { position: relative; border: 2px solid rgba(240,237,230,0.15); }
      .cs-hero__media .cs-video { aspect-ratio: 16 / 9; }
      .cs-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: clamp(28px, 4vw, 44px); }
      .cs-stat { padding: 0 18px 0 0; }
      .cs-stat + .cs-stat { padding-left: 18px; border-left: 1px solid rgba(240,237,230,0.18); }
      .cs-stat b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(44px, 5.5vw, 76px); line-height: 1; color: var(--c, var(--cream)); }
      .cs-stat span { display: block; margin-top: 6px; font-family: var(--font-body); font-size: 14px; line-height: 1.45; color: rgba(240,237,230,0.7); }
      @media (max-width: 640px) { .cs-stats { grid-template-columns: 1fr; gap: 18px; } .cs-stat + .cs-stat { padding-left: 0; border-left: 0; } }

      /* sticky section nav */
      .cs-toc { position: sticky; top: var(--site-nav-h); z-index: 30; background: rgba(255,243,222,0.95); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-bottom: 1px solid rgba(31,41,55,0.1); }
      .cs-toc__inner { max-width: 1200px; margin: 0 auto; display: flex; gap: clamp(14px, 2.2vw, 30px); overflow-x: auto; scrollbar-width: none; padding: 0 var(--gutter); }
      .cs-toc__inner::-webkit-scrollbar { display: none; }
      .cs-toc a { flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 14px 0 12px; border-bottom: 2px solid transparent; text-decoration: none; color: rgba(31,41,55,0.6);
        font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; transition: color 0.2s, border-color 0.2s; }
      .cs-toc a span { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: var(--bauhaus-red); }
      .cs-toc a:hover { color: var(--ink); }
      .cs-toc a[aria-current="true"] { color: var(--ink); border-bottom-color: var(--ink); }

      /* sections */
      .cs-sec { padding: clamp(56px, 8vw, 112px) var(--gutter); scroll-margin-top: calc(var(--site-nav-h) + 48px); }
      .cs-sec--ink { background: var(--ink); color: var(--cream); }
      .cs-sec--cream { background: #F0EDE6; }
      .cs-sec__inner { max-width: 1200px; margin: 0 auto; }
      .cs-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 14px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.22em; text-transform: uppercase; }
      .cs-eyebrow span { display: inline-grid; place-items: center; width: 30px; height: 30px; background: var(--bauhaus-red); color: #fff; font-family: var(--font-geist-mono), monospace; font-size: 12px; letter-spacing: 0; }
      .cs-h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(40px, 5.6vw, 76px); line-height: 0.95; letter-spacing: 0.01em; text-transform: uppercase; margin: 0 0 clamp(22px, 3vw, 36px); max-width: 980px; }
      .cs-h3 { font-family: var(--font-body); font-weight: 800; font-size: clamp(19px, 1.7vw, 23px); line-height: 1.3; margin: 0 0 10px; }
      .cs-p { font-family: var(--font-body); font-size: clamp(16px, 1.25vw, 18px); line-height: 1.7; margin: 0 0 18px; max-width: 760px; }
      .cs-sec--ink .cs-p { color: rgba(240,237,230,0.82); }
      .cs-quote { margin: clamp(28px, 4vw, 44px) 0; padding: 6px 0 6px clamp(18px, 2vw, 28px); border-left: 6px solid var(--bauhaus-yellow); max-width: 860px; }
      .cs-quote p { font-family: var(--font-body); font-weight: 700; font-size: clamp(20px, 2.2vw, 30px); line-height: 1.35; margin: 0; }
      .cs-quote cite { display: block; margin-top: 10px; font-style: normal; font-family: var(--font-body); font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; }
      .cs-hmw { margin: clamp(28px, 4vw, 44px) 0 0; padding: clamp(22px, 3vw, 34px); background: var(--ink); color: var(--cream); box-shadow: 10px 10px 0 var(--bauhaus-blue); max-width: 900px; }
      .cs-hmw small { display: block; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--bauhaus-yellow); margin-bottom: 10px; }
      .cs-hmw p { margin: 0; font-family: var(--font-body); font-weight: 700; font-size: clamp(20px, 2.1vw, 28px); line-height: 1.35; }

      .cs-two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 3vw, 40px); }
      .cs-three { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); }
      .cs-four { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); align-items: start; }
      @media (max-width: 900px) { .cs-two, .cs-three { grid-template-columns: 1fr; } .cs-four { grid-template-columns: 1fr 1fr; } }
      .cs-card { border: 2px solid var(--ink); background: #FFFDF7; padding: clamp(20px, 2.4vw, 30px); box-shadow: 6px 6px 0 var(--c, var(--ink)); }
      .cs-card .cs-p, .cs-sec--ink .cs-card .cs-p { font-size: 16px; margin-bottom: 0; color: rgba(31,41,55,0.88); }
      .cs-card__tag { display: inline-block; margin-bottom: 12px; padding: 4px 10px; background: var(--c, var(--ink)); color: var(--tc, #fff); font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }

      /* story arc */
      .cs-arc { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
      .cs-arc li { padding: 18px 14px 0 0; position: relative; }
      .cs-arc li::before { content: ""; position: absolute; top: -9px; left: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--c); border: 2px solid var(--ink); }
      .cs-arc b { display: block; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(31,41,55,0.55); margin: 8px 0 4px; }
      .cs-arc strong { display: block; font-family: var(--font-body); font-size: 16px; margin-bottom: 6px; }
      .cs-arc span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.75); }
      @media (max-width: 900px) { .cs-arc { grid-template-columns: 1fr 1fr; row-gap: 26px; } }
      .cs-captions { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: clamp(28px, 4vw, 40px); }
      .cs-captions p { margin: 0; padding: 16px 18px; background: var(--ink); color: var(--cream); font-family: Georgia, serif; font-style: italic; font-size: 16px; line-height: 1.5; }
      @media (max-width: 900px) { .cs-captions { grid-template-columns: 1fr; } }

      /* media */
      .cs-video { width: 100%; height: auto; display: block; background: #000; object-fit: cover; }
      .cs-video--full { aspect-ratio: 16 / 9; object-fit: contain; }
      .cs-fig { margin: 0; }
      .cs-fig__media { border: 2px solid var(--ink); background: #000; overflow: hidden; }
      .cs-fig__media img { width: 100%; height: auto; display: block; }
      .cs-fig figcaption { margin-top: 10px; font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.72); }
      .cs-sec--ink .cs-fig figcaption, .cs-hero .cs-fig figcaption { color: rgba(240,237,230,0.7); }
      .cs-sec--ink .cs-fig__media { border-color: rgba(240,237,230,0.25); }
      .cs-portrait .cs-video { aspect-ratio: 9 / 16; }
      .cs-landscape .cs-video { aspect-ratio: 16 / 9; }
      .cs-yt { position: relative; aspect-ratio: 16 / 9; border: 2px solid var(--ink); background: #000; }
      .cs-yt iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
      .cs-yt__btn { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; background: #000; cursor: pointer; }
      .cs-yt__btn img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.85; transition: opacity 0.3s, transform 0.6s cubic-bezier(0.22,1,0.36,1); }
      .cs-yt__btn:hover img { opacity: 1; transform: scale(1.02); }
      .cs-yt__play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; background: var(--bauhaus-red); color: #fff; box-shadow: 0 0 0 8px rgba(230,51,41,0.25); transition: transform 0.2s; }
      .cs-yt__play svg { width: 36px; height: 36px; margin-left: 4px; }
      .cs-yt__btn:hover .cs-yt__play { transform: translate(-50%, -50%) scale(1.07); }
      .cs-yt__btn:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 3px; }
      .cs-yt__label { position: absolute; left: 18px; bottom: 16px; padding: 6px 12px; background: rgba(13,13,13,0.8); color: var(--cream); font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }

      /* prototype cards */
      .cs-proto { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(28px, 4vw, 48px) 0; border-top: 2px solid var(--ink); }
      .cs-proto:first-of-type { border-top: 0; padding-top: 0; }
      @media (max-width: 900px) { .cs-proto { grid-template-columns: 1fr; } }
      .cs-proto__label { display: inline-block; margin-bottom: 10px; font-family: var(--font-geist-mono), monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: var(--c, var(--bauhaus-red)); }
      .cs-list { list-style: none; padding: 0; margin: 16px 0 0; display: grid; gap: 12px; max-width: 760px; }
      .cs-list li { position: relative; padding-left: 26px; font-family: var(--font-body); font-size: 16px; line-height: 1.6; }
      .cs-list li::before { content: ""; position: absolute; left: 0; top: 8px; width: 12px; height: 12px; background: var(--c, var(--bauhaus-red)); }
      .cs-list b { font-weight: 800; }
      .cs-status { display: inline-block; margin-left: 8px; padding: 2px 8px; border: 1.5px solid currentColor; font-family: var(--font-body); font-size: 10px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; vertical-align: middle; }

      /* credits + next */
      .cs-credits { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 40px); }
      @media (max-width: 900px) { .cs-credits { grid-template-columns: 1fr; } }
      .cs-credits h3 { font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--bauhaus-yellow); margin: 0 0 10px; }
      .cs-credits p { font-family: var(--font-body); font-size: 15px; line-height: 1.7; color: rgba(240,237,230,0.85); margin: 0; }
      .cs-next { display: flex; flex-wrap: wrap; gap: 14px; margin-top: clamp(36px, 5vw, 56px); }
      .cs-btn { display: inline-flex; align-items: center; gap: 10px; padding: 14px 22px; border: 2px solid var(--cream); color: var(--cream); text-decoration: none; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; transition: background 0.2s, color 0.2s; }
      .cs-btn:hover { background: var(--cream); color: var(--ink); }
      .cs-btn--solid { background: var(--bauhaus-red); border-color: var(--bauhaus-red); color: #fff; }
      .cs-btn--solid:hover { background: #fff; border-color: #fff; color: var(--ink); }
    `}</style>
  );
}

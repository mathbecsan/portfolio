"use client";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Media pieces for the Reachoreo case study.
 * - Loop: a muted looping clip that loads near the viewport, with a visible pause/play button. With reduced
 *   motion it stays on its poster until the visitor presses play.
 * - Playlist: one big player and a numbered list of clips. Replaces walls of autoplaying videos.
 * - Angles: several recordings of the same take, kept in sync; switching the camera keeps the moment.
 * - Scrolly: a sticky media panel that changes as each step of text scrolls past (reversible), and falls back to
 *   inline media on narrow screens.
 * - Hotspots: numbered markers on an image, mirrored by a list of buttons so nothing depends on hover.
 * - Rail: sets --p (0..1) from scroll position so a line can draw itself down a timeline. */

const reduced = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

export type Clip = { src: string; poster: string };

export function Loop({ src, poster, label, fit, className = "" }: { src: string; poster: string; label: string; fit?: "contain" | "cover"; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [user, setUser] = useState<null | boolean>(null); // the visitor's explicit choice wins over autoplay
  const userRef = useRef(user);
  useEffect(() => { userRef.current = user; }, [user]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const auto = !reduced();
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!el.src && (auto || userRef.current)) { el.src = src; el.load(); }
        if ((auto && userRef.current !== false) || userRef.current) el.play().catch(() => {});
      } else if (el.src) el.pause();
    }, { rootMargin: "200px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [src]);
  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) { if (!el.src) { el.src = src; el.load(); } el.play().catch(() => {}); setUser(true); }
    else { el.pause(); setUser(false); }
  };
  return (
    <div className={`rc-loop ${className}`}>
      <video ref={ref} className="cs-video" poster={poster} muted loop playsInline preload="none" aria-label={label}
        style={fit ? { objectFit: fit } : undefined}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="rc-loop__btn" onClick={toggle} aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}>
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
    </div>
  );
}

/* ── Playlist ─────────────────────────────────────────────────────────────── */
export type PItem = { id: string; title: string; meta?: string; body?: ReactNode; clip: Clip; full?: Clip & { vtt?: string }; portrait?: boolean; alt: string };

export function Playlist({ items, label, color }: { items: PItem[]; label: string; color?: string }) {
  const [i, setI] = useState(0);
  const [sound, setSound] = useState(false);
  const it = items[i];
  const pick = (n: number) => { setI(n); setSound(false); };
  return (
    <div className="rc-pl" style={color ? ({ "--c": color } as CSSProperties) : undefined}>
      <div className="rc-pl__stage">
        <div className={`rc-pl__media${it.portrait ? " rc-pl__media--tall" : ""}`} key={`${it.id}-${sound}`}>
          {sound && it.full
            ? <video className="cs-video" src={it.full.src} poster={it.full.poster} controls autoPlay playsInline aria-label={`${it.alt}, with sound`}>
                {it.full.vtt && <track kind="captions" src={it.full.vtt} srcLang="en" label="English" default />}
              </video>
            : <Loop src={it.clip.src} poster={it.clip.poster} label={it.alt} fit={it.portrait ? "contain" : undefined} />}
        </div>
        <div className="rc-pl__copy" aria-live="polite">
          <p className="rc-k">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}{it.meta ? ` · ${it.meta}` : ""}</p>
          <h4 className="rc-h3">{it.title}</h4>
          {it.body && <div className="rc-pl__body">{it.body}</div>}
          <div className="rc-step__nav">
            <button type="button" className="rc-mini" onClick={() => pick((i - 1 + items.length) % items.length)} aria-label="Previous clip">←</button>
            <button type="button" className="rc-mini" onClick={() => pick((i + 1) % items.length)} aria-label="Next clip">→</button>
            {it.full && (
              <button type="button" className={`rc-btn ${sound ? "rc-btn--ghost" : "rc-btn--solid"}`} onClick={() => setSound((s) => !s)}>
                {sound ? "Back to the silent loop" : "▶ Play the full clip with sound"}
              </button>
            )}
          </div>
        </div>
      </div>
      <ol className="rc-pl__list" aria-label={label}>
        {items.map((p, n) => (
          <li key={p.id}>
            <button type="button" onClick={() => pick(n)} aria-pressed={n === i}>
              <img src={p.clip.poster} alt="" loading="lazy" decoding="async" />
              <span><b>{String(n + 1).padStart(2, "0")}</b>{p.title}{p.full && <i> · sound</i>}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Angles: one take, several cameras ────────────────────────────────────────── */
export function Angles({ angles, label }: { angles: { id: string; name: string; note: string; clip: Clip }[]; label: string }) {
  const [a, setA] = useState(0);
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const started = useRef(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLoaded(true); if (!started.current) { started.current = true; if (!reduced()) setOn(true); } }
      else vids.current.forEach((v) => v?.pause());
    }, { rootMargin: "200px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    vids.current.forEach((v, n) => {
      if (!v) return;
      if (n === a && on) v.play().catch(() => {}); else v.pause();
    });
  }, [a, on, loaded]);
  const switchTo = (n: number) => {
    const cur = vids.current[a], next = vids.current[n];
    if (cur && next) { try { next.currentTime = cur.currentTime; } catch {} }
    setA(n);
  };
  const seek = (s: number) => { vids.current.forEach((v) => { if (v) try { v.currentTime = s; } catch {} }); setT(s); };
  return (
    <div className="rc-angles" ref={box}>
      <div className="rc-angles__stage">
        {angles.map((g, n) => (
          <video key={g.id} ref={(el) => { vids.current[n] = el; }} className={`cs-video${n === a ? " on" : ""}`} poster={g.clip.poster}
            src={loaded ? g.clip.src : undefined} muted loop playsInline preload={loaded ? "auto" : "none"} aria-hidden={n !== a}
            aria-label={n === a ? `${label}: ${g.name}` : undefined}
            onTimeUpdate={n === a ? (e) => setT(e.currentTarget.currentTime) : undefined}
            onLoadedMetadata={n === 0 ? (e) => setDur(e.currentTarget.duration) : undefined} />
        ))}
        <span className="rc-angles__badge">{angles[a].name}</span>
      </div>
      <div className="rc-angles__bar">
        <button type="button" className="rc-mini" onClick={() => setOn((o) => !o)} aria-label={on ? "Pause all cameras" : "Play all cameras"}>{on ? "❚❚" : "▶"}</button>
        <input type="range" min={0} max={dur || 16} step={0.1} value={t} onChange={(e) => seek(Number(e.target.value))} aria-label="Scrub through the take" aria-valuetext={`${t.toFixed(1)} seconds`} />
        <span className="rc-angles__t">{t.toFixed(1)}s</span>
      </div>
      <div className="rc-chips" role="group" aria-label="Choose a camera">
        {angles.map((g, n) => (
          <button key={g.id} type="button" aria-pressed={n === a} onClick={() => switchTo(n)}>
            <span>{n + 1}</span>{g.name}
          </button>
        ))}
      </div>
      <p className="rc-hint" aria-live="polite">{angles[a].note}</p>
    </div>
  );
}

/* ── Scrolly: sticky media that follows the text ──────────────────────────────── */
export type SStep = { k: string; title: string; body: ReactNode; media: ReactNode; caption?: ReactNode };

export function Scrolly({ steps, label }: { steps: SStep[]; label: string }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setI(Number((e.target as HTMLElement).dataset.n)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return (
    <div className="rc-scrolly" aria-label={label} role="group">
      <div className="rc-scrolly__sticky" aria-hidden="true">
        <div className="rc-scrolly__frame">
          {steps.map((s, n) => <div key={s.k} className={`rc-scrolly__m${n === i ? " on" : ""}`}>{n === i || Math.abs(n - i) === 1 ? s.media : null}</div>)}
        </div>
        <div className="rc-scrolly__dots">
          {steps.map((s, n) => <b key={s.k} className={n <= i ? "on" : ""}>{n + 1}</b>)}
          <span>{steps[i].k}</span>
        </div>
      </div>
      <ol className="rc-scrolly__steps">
        {steps.map((s, n) => (
          <li key={s.k} ref={(el) => { refs.current[n] = el; }} data-n={n} className={n === i ? "on" : ""}>
            <p className="rc-k">Step {n + 1} · {s.k}</p>
            <h4 className="rc-h3">{s.title}</h4>
            <div className="rc-scrolly__inline">{s.media}</div>
            <div className="rc-scrolly__body">{s.body}</div>
            {s.caption && <p className="rc-scrolly__cap">{s.caption}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Hotspots on an image ─────────────────────────────────────────────────────── */
export function Hotspots({ src, alt, spots, caption }: { src: string; alt: string; caption?: ReactNode; spots: { x: number; y: number; t: string; d: string }[] }) {
  const [i, setI] = useState(0);
  const uid = useId();
  return (
    <figure className="rc-hot">
      <div className="rc-hot__img">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        {spots.map((s, n) => (
          <button key={s.t} type="button" className={`rc-hot__dot${n === i ? " on" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}
            onClick={() => setI(n)} aria-pressed={n === i} aria-controls={`${uid}-n`} aria-label={`${n + 1}: ${s.t}`}>{n + 1}</button>
        ))}
      </div>
      <div className="rc-hot__side">
        <div className="rc-hot__note" id={`${uid}-n`} aria-live="polite">
          <p className="rc-k">{i + 1} / {spots.length}</p>
          <h4 className="rc-h3">{spots[i].t}</h4>
          <p>{spots[i].d}</p>
        </div>
        <ol className="rc-hot__list">
          {spots.map((s, n) => (
            <li key={s.t}><button type="button" onClick={() => setI(n)} aria-pressed={n === i}><b>{n + 1}</b>{s.t}</button></li>
          ))}
        </ol>
        {caption && <figcaption>{caption}</figcaption>}
      </div>
    </figure>
  );
}

/* ── Rail: a scroll-drawn line ────────────────────────────────────────────────── */
export function Rail({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--p", "1"); return; }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / Math.max(1, r.height)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className={`rc-rail ${className}`} style={{ "--p": 1 } as CSSProperties}>{children}</div>;
}

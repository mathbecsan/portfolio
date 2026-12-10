"use client";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Loop } from "./Players";

/* Interactive pieces of the Reachoreo case study. Every control is a real button (keyboard and touch work the
 * same way), every moving thing respects prefers-reduced-motion, and nothing essential sits behind hover. */

const reduced = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

export type Clip = { src: string; poster: string };

/* ── The count: eight beats that light up as a section scrolls past ──────────────
 * The page's motif. Dance teachers count "5, 6, 7, 8"; the game rates every beat. Scrolling down lights the
 * counts one by one; scrolling back up turns them off again. With reduced motion all eight are lit. */
export function Count({ label, tone = "dark" }: { label?: string; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { const r = requestAnimationFrame(() => setLit(8)); return () => cancelAnimationFrame(r); }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.5)));
      setLit(Math.round(p * 8));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className={`rc-count rc-count--${tone}`} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <b key={i} className={i < lit ? "on" : ""}>{i + 1}</b>)}
      {label && <span>{label}</span>}
    </div>
  );
}

/* Roving-focus helper for a row of tabs: arrow keys move between them, Home/End jump to the ends. */
function useTabKeys(n: number, set: (i: number) => void) {
  return (e: KeyboardEvent<HTMLElement>, i: number) => {
    let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j < 0) return;
    e.preventDefault();
    set(j);
    const list = (e.currentTarget.parentElement?.querySelectorAll('[role="tab"]') ?? []) as NodeListOf<HTMLElement>;
    list[j]?.focus();
  };
}

/* ── Tabs with a clip: the four ways to play, the four places, the five companions ─────────── */
export type TabItem = { id: string; tab: string; tag?: string; title: string; body: ReactNode; clip?: Clip; img?: { src: string; alt: string }; alt: string; color?: string };

export function ClipTabs({ items, label, hint }: { items: TabItem[]; label: string; hint?: string }) {
  const [i, setI] = useState(0);
  const uid = useId();
  const keys = useTabKeys(items.length, setI);
  const it = items[i];
  return (
    <div className="rc-tabs">
      {hint && <p className="rc-hint"><span aria-hidden="true">▲</span>{hint}</p>}
      <div className="rc-tabs__list" role="tablist" aria-label={label}>
        {items.map((t, n) => (
          <button key={t.id} type="button" role="tab" id={`${uid}-t${n}`} aria-controls={`${uid}-p`} aria-selected={n === i}
            tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} onKeyDown={(e) => keys(e, n)} style={{ "--c": t.color } as CSSProperties}>
            <span>{String(n + 1).padStart(2, "0")}</span>{t.tab}
          </button>
        ))}
      </div>
      <div className="rc-tabs__panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${i}`}>
        <div className="rc-tabs__media" key={it.id}>
          {it.clip ? <Loop src={it.clip.src} poster={it.clip.poster} label={it.alt} />
            : it.img ? <img src={it.img.src} alt={it.img.alt} loading="lazy" decoding="async" /> : null}
        </div>
        <div className="rc-tabs__copy">
          {it.tag && <p className="rc-tag" style={{ "--c": it.color } as CSSProperties}>{it.tag}</p>}
          <h3 className="rc-h3">{it.title}</h3>
          <div className="rc-tabs__body">{it.body}</div>
          <div className="rc-step__nav">
            <button type="button" className="rc-mini" onClick={() => setI((i - 1 + items.length) % items.length)} aria-label="Previous">←</button>
            <span>{i + 1} / {items.length}</span>
            <button type="button" className="rc-mini" onClick={() => setI((i + 1) % items.length)} aria-label="Next">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Stepper: the visitor's journey from the glass wall to the results screen ───────────── */
export type Step = { k: string; title: string; body: ReactNode; clip?: Clip; img?: { src: string; alt: string }; alt?: string; caption: string };

export function Journey({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0);
  const s = steps[i];
  const go = (n: number) => setI(Math.max(0, Math.min(steps.length - 1, n)));
  return (
    <div className="rc-journey">
      <ol className="rc-journey__rail" aria-label="Steps of a visit">
        {steps.map((st, n) => (
          <li key={st.k}>
            <button type="button" onClick={() => go(n)} aria-current={n === i ? "step" : undefined} className={n < i ? "done" : ""}>
              <b>{n + 1}</b><span>{st.k}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="rc-journey__stage">
        <figure className="rc-journey__media" key={s.k}>
          {s.clip ? <Loop src={s.clip.src} poster={s.clip.poster} label={s.alt ?? s.caption} />
            : s.img ? <img src={s.img.src} alt={s.img.alt} loading="lazy" decoding="async" /> : null}
          <figcaption>{s.caption}</figcaption>
        </figure>
        <div className="rc-journey__copy" aria-live="polite">
          <p className="rc-k">Step {i + 1} of {steps.length}</p>
          <h3 className="rc-h3 rc-h3--big">{s.title}</h3>
          <div className="rc-journey__body">{s.body}</div>
          <div className="rc-step__nav">
            <button type="button" className="rc-btn rc-btn--ghost" onClick={() => go(i - 1)} disabled={i === 0}>← Back</button>
            {i < steps.length - 1
              ? <button type="button" className="rc-btn rc-btn--solid" onClick={() => go(i + 1)}>Next: {steps[i + 1].k} →</button>
              : <button type="button" className="rc-btn rc-btn--solid" onClick={() => go(0)}>Start again ↺</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Before / after: the room as designed vs the room as built ─────────────────────────
 * Drag the handle, or use the arrow keys on it, or the three buttons below. */
export function Compare({ before, after, beforeLabel, afterLabel, caption }: {
  before: { src: string; alt: string }; after: { src: string; alt: string }; beforeLabel: string; afterLabel: string; caption: ReactNode;
}) {
  const [p, setP] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const fromX = useCallback((x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setP(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  }, []);
  return (
    <figure className="rc-compare">
      <div className="rc-compare__box" ref={box}
        onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); fromX(e.clientX); }}
        onPointerMove={(e) => { if (drag.current) fromX(e.clientX); }}
        onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
        <img src={after.src} alt={after.alt} loading="lazy" decoding="async" draggable={false} />
        <div className="rc-compare__before" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}>
          <img src={before.src} alt={before.alt} loading="lazy" decoding="async" draggable={false} />
        </div>
        <span className="rc-compare__lbl rc-compare__lbl--l">{beforeLabel}</span>
        <span className="rc-compare__lbl rc-compare__lbl--r">{afterLabel}</span>
        <div className="rc-compare__handle" style={{ left: `${p}%` }} role="slider" tabIndex={0} aria-label={`Slide between ${beforeLabel} and ${afterLabel}`}
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p)} aria-valuetext={`${Math.round(p)}% ${beforeLabel}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); setP((v) => Math.max(0, v - 5)); }
            if (e.key === "ArrowRight") { e.preventDefault(); setP((v) => Math.min(100, v + 5)); }
            if (e.key === "Home") { e.preventDefault(); setP(0); }
            if (e.key === "End") { e.preventDefault(); setP(100); }
          }}>
          <i aria-hidden="true">◀ ▶</i>
        </div>
      </div>
      <div className="rc-compare__btns">
        <button type="button" className="rc-mini" aria-pressed={p === 100} onClick={() => setP(100)}>{beforeLabel}</button>
        <button type="button" className="rc-mini" aria-pressed={p === 50} onClick={() => setP(50)}>Half and half</button>
        <button type="button" className="rc-mini" aria-pressed={p === 0} onClick={() => setP(0)}>{afterLabel}</button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/* ── The coach's move library: 30 motion-capture clips, filtered by style ──────────────── */
export type Move = { name: string; style: string; clip: Clip };

export function MoveLibrary({ moves }: { moves: Move[] }) {
  const styles = ["All", ...Array.from(new Set(moves.map((m) => m.style)))];
  const [f, setF] = useState("All");
  const shown = f === "All" ? moves : moves.filter((m) => m.style === f);
  return (
    <div className="rc-moves">
      <div className="rc-chips" role="group" aria-label="Filter moves by style">
        {styles.map((s) => {
          const n = s === "All" ? moves.length : moves.filter((m) => m.style === s).length;
          return <button key={s} type="button" aria-pressed={f === s} onClick={() => setF(s)}>{s}<span>{n}</span></button>;
        })}
      </div>
      <p className="rc-hint" aria-live="polite">Showing {shown.length} of {moves.length} moves{f !== "All" ? ` · ${f}` : ""}</p>
      <ul className="rc-moves__grid">
        {shown.map((m) => (
          <li key={m.name}>
            <Loop src={m.clip.src} poster={m.clip.poster} label={`The coach dancing: ${m.name}`} />
            <span>{m.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Gallery with a viewer: screenshots, room photos, renders ─────────────────────────
 * Thumbnails open a dialog; arrow keys or buttons move through it; Esc or the close button returns focus to
 * the thumbnail that opened it. */
export type Shot = { src: string; alt: string; caption: string; group?: string };

export function Gallery({ shots, groups, cols = 4, cards = false }: { shots: Shot[]; groups?: string[]; cols?: number; cards?: boolean }) {
  const [g, setG] = useState(groups?.[0] ?? "");
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const list = groups ? shots.filter((s) => s.group === g) : shots;
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);
  const move = (n: number) => setOpen((o) => (o === null ? o : (o + n + list.length) % list.length));
  const cur = open !== null ? list[open] : null;
  return (
    <div className="rc-gal">
      {groups && (
        <div className="rc-chips" role="group" aria-label="Choose a set of images">
          {groups.map((x) => (
            <button key={x} type="button" aria-pressed={g === x} onClick={() => setG(x)}>
              {x}<span>{shots.filter((s) => s.group === x).length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className={`rc-gal__grid${cards ? " rc-gal__grid--cards" : ""}`} style={{ "--cols": cols } as CSSProperties}>
        {list.map((s, n) => {
          const openIt = (e: React.MouseEvent<HTMLButtonElement>) => { opener.current = e.currentTarget; setOpen(n); };
          if (cards) {
            // "Title: detail" captions become a bold title and a line under it
            const at = s.caption.indexOf(": ");
            const t = at > 0 ? s.caption.slice(0, at) : s.caption;
            const d = at > 0 ? s.caption.slice(at + 2) : "";
            return (
              <li key={s.src}>
                <button type="button" className="rc-gcard" onClick={openIt} aria-label={`Open image: ${s.caption}`}>
                  <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                  <span className="rc-gcard__txt"><b>{t.charAt(0).toUpperCase() + t.slice(1)}</b>{d && <small>{d.charAt(0).toUpperCase() + d.slice(1)}</small>}</span>
                  <i className="rc-gcard__go" aria-hidden="true">→</i>
                </button>
              </li>
            );
          }
          return (
            <li key={s.src}>
              <button type="button" onClick={openIt} aria-label={`Open image: ${s.caption}`}>
                <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
              </button>
              <span>{s.caption}</span>
            </li>
          );
        })}
      </ul>
      <dialog ref={dlg} className="rc-viewer" aria-label="Image viewer"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
        {cur && (
          <div className="rc-viewer__inner">
            <img src={cur.src} alt={cur.alt} />
            <div className="rc-viewer__bar">
              <button type="button" className="rc-mini" onClick={() => move(-1)} aria-label="Previous image">←</button>
              <p><b>{(open ?? 0) + 1} / {list.length}</b>{cur.caption}</p>
              <button type="button" className="rc-mini" onClick={() => move(1)} aria-label="Next image">→</button>
              <button type="button" className="rc-mini rc-mini--x" onClick={() => setOpen(null)} aria-label="Close viewer" autoFocus>✕</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

/* ── The final presentation, one slide at a time ─────────────────────────────────── */
export function Deck({ slides }: { slides: { src: string; title: string }[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = (j: number) => setI(((j % n) + n) % n);
  return (
    <div className="rc-deck">
      <div className="rc-deck__frame" tabIndex={0} aria-label="Slides. Use the left and right arrow keys to move."
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); } }}>
        <img src={slides[i].src} alt={`Slide ${i + 1}: ${slides[i].title}`} decoding="async" />
      </div>
      <div className="rc-deck__bar">
        <button type="button" className="rc-mini" onClick={() => go(i - 1)} aria-label="Previous slide">←</button>
        <input type="range" min={1} max={n} value={i + 1} onChange={(e) => go(Number(e.target.value) - 1)} aria-label="Slide number" aria-valuetext={`Slide ${i + 1} of ${n}: ${slides[i].title}`} />
        <button type="button" className="rc-mini" onClick={() => go(i + 1)} aria-label="Next slide">→</button>
        <p aria-live="polite"><b>{String(i + 1).padStart(2, "0")}</b> / {n} · {slides[i].title}</p>
      </div>
      {/* preload the next slide so stepping feels instant */}
      <link rel="prefetch" href={slides[(i + 1) % n].src} as="image" />
    </div>
  );
}

/* ── Cost / reward cards for the five risks ─────────────────────────────────────── */
export function Risks({ items }: { items: { t: string; cost: string; reward: string }[] }) {
  const [side, setSide] = useState<"cost" | "reward">("reward");
  return (
    <div className="rc-risks">
      <div className="rc-chips" role="group" aria-label="Show the cost or the reward of each risk">
        <button type="button" aria-pressed={side === "cost"} onClick={() => setSide("cost")}>What it cost</button>
        <button type="button" aria-pressed={side === "reward"} onClick={() => setSide("reward")}>What it gave back</button>
      </div>
      <ol className="rc-risks__list">
        {items.map((r, n) => (
          <li key={r.t} className={side}>
            <b>Risk {n + 1}</b>
            <h3>{r.t}</h3>
            <p><span>{side === "cost" ? "Cost" : "Reward"}</span>{side === "cost" ? r.cost : r.reward}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

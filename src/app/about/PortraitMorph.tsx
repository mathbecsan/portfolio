"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import s from "./about.module.css";

/* One portrait, six art styles. Every few seconds the next style washes in through
 * a feathered reveal (a circle opening from the face, a diagonal sweep, a rise from
 * below) while it settles from a slight zoom; the active dot fills as a timer.
 * Hovering or focusing pauses it, clicking advances, the dots jump. With reduced
 * motion there is no autoplay and styles simply cross-fade on click. */

const STYLES = [
  { key: "photo",      label: "Photo",         src: "/about/portrait-photo.webp" },
  { key: "watercolor", label: "Watercolor",    src: "/about/portrait-watercolor.webp" },
  { key: "bauhaus",    label: "Bauhaus",       src: "/about/portrait-bauhaus.webp" },
  { key: "pixel",      label: "8-bit",         src: "/about/portrait-pixel.webp" },
  { key: "pencil",     label: "Pencil sketch", src: "/about/portrait-pencil.webp" },
  { key: "halftone",   label: "Pop halftone",  src: "/about/portrait-halftone.webp" },
];
const SHAPES = ["circle", "sweep", "rise"] as const;
const DWELL_FIRST = 3200, DWELL = 2600;
const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const SWATCH = ["var(--bauhaus-red)", "var(--bauhaus-yellow)", "var(--bauhaus-blue)", "var(--ink)"];

export default function PortraitMorph() {
  // One state object so a change of style is a single, pure update.
  const [{ cur, prev, step }, setView] = useState<{ cur: number; prev: number | null; step: number }>({ cur: 0, prev: null, step: 0 });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  const root = useRef<HTMLDivElement>(null);

  const go = useCallback((to: number) => {
    setView((v) => (to === v.cur ? v : { cur: to, prev: v.cur, step: v.step + 1 }));
  }, []);
  const next = useCallback(() => {
    setView((v) => ({ cur: (v.cur + 1) % STYLES.length, prev: v.cur, step: v.step + 1 }));
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !visible) return;
    const t = window.setTimeout(next, cur === 0 ? DWELL_FIRST : DWELL);
    return () => window.clearTimeout(t);
  }, [cur, paused, visible, reduce, next]);

  const shape = reduce ? "fade" : step === 0 ? "still" : SHAPES[(step - 1) % SHAPES.length];
  const style = STYLES[cur];

  return (
    <div
      ref={root}
      className={s.pm}
      data-shape={shape}
      data-run={!reduce && !paused && visible ? "" : undefined}
      style={{ "--sw": SWATCH[step % SWATCH.length], "--dwell": `${cur === 0 ? DWELL_FIRST : DWELL}ms` } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button type="button" className={s.pmStage} onClick={next} aria-label={`Portrait of Mathias on the Stanford Main Quad, shown as ${style.label}. Click for the next style.`}>
        {STYLES.map((st, i) => (
          <img
            key={st.key}
            src={st.src}
            alt=""
            width={900}
            height={1200}
            draggable={false}
            data-s={i === cur ? "cur" : i === prev ? "prev" : undefined}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </button>
      <div className={s.pmBar}>
        <span key={style.key} className={s.pmLabel} aria-live="polite">
          <i aria-hidden="true" />{style.label}
        </span>
        <div className={s.pmDots} role="group" aria-label="Art styles">
          {STYLES.map((st, i) => (
            <button
              key={st.key}
              type="button"
              aria-label={st.label}
              aria-pressed={i === cur}
              onClick={() => go(i)}
            >
              {i === cur && <i key={`${step}-${paused}-${visible}`} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

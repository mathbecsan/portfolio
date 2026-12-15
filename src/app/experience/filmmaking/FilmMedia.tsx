"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./film.module.css";

/* Silent looping preview. Autoplays when on screen (unless the viewer prefers
 * reduced motion, then it shows the poster and plays on hover/focus). */
export function LoopVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={styles.loop}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
    />
  );
}

type Clip = { src: string; poster: string; caption: string };

/* Outtakes: muted previews play on hover; clicking opens the clip with sound. */
export function Outtakes({ clips }: { clips: Clip[] }) {
  const single = clips.length === 1;
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % clips.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + clips.length) % clips.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, clips.length]);

  return (
    <>
      <ul className={single ? styles.outtakesSingle : styles.outtakes}>
        {clips.map((c, i) => (
          <li key={c.src}>
            <button
              type="button"
              className={styles.outtake}
              onClick={() => setOpen(i)}
              onMouseEnter={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
              onMouseLeave={(e) => { const v = e.currentTarget.querySelector("video"); if (v) { v.pause(); v.currentTime = 0; } }}
              onFocus={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
              onBlur={(e) => e.currentTarget.querySelector("video")?.pause()}
            >
              <video src={c.src} poster={c.poster} muted loop playsInline preload="none" aria-hidden="true" />
              <span className={styles.slate} aria-hidden="true">TAKE {String(i + 1).padStart(2, "0")}</span>
              <span className={styles.outtakeCap}>{c.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={clips[open].caption} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <video key={clips[open].src} src={clips[open].src} poster={clips[open].poster} controls autoPlay playsInline />
            <figcaption>
              <span>Take {String(open + 1).padStart(2, "0")} · {clips[open].caption}</span>
              <button type="button" onClick={() => setOpen(null)}>Close ✕</button>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

/* Stills: a 3 × 2 grid of frames; click one to see it large, arrow keys step through. */
export function StillsGallery({ stills }: { stills: { src: string; caption: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % stills.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + stills.length) % stills.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, stills.length]);
  return (
    <>
      <ul className={styles.stills}>
        {stills.map((s, i) => (
          <li key={s.src}>
            <button type="button" className={styles.still} onClick={() => setOpen(i)} aria-label={`View still: ${s.caption}`}>
              <img src={s.src} alt="" loading="lazy" decoding="async" />
              <span className={styles.stillNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </button>
            <p className={styles.stillCap}>{s.caption}</p>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={stills[open].caption} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={stills[open].src} alt={stills[open].caption} />
            <figcaption>
              <span>{String(open + 1).padStart(2, "0")} / {String(stills.length).padStart(2, "0")} · {stills[open].caption}</span>
              <span className={styles.lbNav}>
                <button type="button" onClick={() => setOpen((open - 1 + stills.length) % stills.length)} aria-label="Previous still">←</button>
                <button type="button" onClick={() => setOpen((open + 1) % stills.length)} aria-label="Next still">→</button>
                <button type="button" onClick={() => setOpen(null)}>Close ✕</button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

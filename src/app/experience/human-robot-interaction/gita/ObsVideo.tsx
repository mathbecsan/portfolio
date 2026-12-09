"use client";

import { useEffect, useRef, useState } from "react";

/* A short, silent observation loop. It loads and plays only while on screen, and has a pause button
 * (shown on hover and focus, always on touch). With reduced motion it waits for a press. */
export default function ObsVideo({ src, poster, label, tall = false }: { src: string; poster: string; label: string; tall?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const user = useRef<"play" | "pause" | null>(null); // the visitor's choice wins over autoplay

  useEffect(() => {
    const v = ref.current; if (!v) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { /* default to motion */ }
    if (reduce) user.current ??= "pause";
    const onPlay = () => setPaused(false), onPause = () => setPaused(true);
    v.addEventListener("play", onPlay); v.addEventListener("pause", onPause);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) { v.src = src; v.load(); }
        if (user.current !== "pause") v.play().catch(() => setPaused(true));
        else setPaused(true);
      } else if (v.src) v.pause();
    }, { rootMargin: "200px 0px" });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("play", onPlay); v.removeEventListener("pause", onPause); };
  }, [src]);

  const toggle = () => {
    const v = ref.current; if (!v) return;
    if (!v.src) { v.src = src; v.load(); }
    if (v.paused) { user.current = "play"; void v.play().catch(() => {}); } else { user.current = "pause"; v.pause(); }
  };

  return (
    <div className={`ov${tall ? " ov--tall" : ""}`}>
      <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} onClick={toggle} />
      <button type="button" className="ov__btn" onClick={toggle} aria-label={paused ? `Play: ${label}` : `Pause: ${label}`}>
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
      </button>
      <style>{`
        .ov { position: relative; background: #000; overflow: hidden; }
        .ov video { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; cursor: pointer; transition: transform 0.4s ease; }
        .ov--tall video { aspect-ratio: 9 / 16; }
        .ov__btn { position: absolute; left: 10px; bottom: 10px; width: 38px; height: 38px; display: grid; place-items: center; border: 2px solid #fff; background: rgba(14,15,10,0.72);
          color: #fff; font-size: 13px; cursor: pointer; opacity: 0; transform: translateY(4px); transition: opacity 0.18s, transform 0.18s, background 0.15s; }
        .ov:hover .ov__btn, .ov__btn:focus-visible, .ov__btn[aria-label^="Play"] { opacity: 1; transform: none; }
        .ov__btn:hover { background: var(--gita, #D4E43A); color: #0E0F0A; border-color: #0E0F0A; }
        .ov__btn:focus-visible { outline: 3px solid var(--gita, #D4E43A); outline-offset: 2px; }
        @media (hover: none) { .ov__btn { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .ov video, .ov__btn { transition: none; } }
      `}</style>
    </div>
  );
}

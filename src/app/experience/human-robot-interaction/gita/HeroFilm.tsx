"use client";

import { useEffect, useRef, useState } from "react";

/* The project film, front and centre in the hero. It starts on its own, muted (browsers only allow that),
 * with a big "sound on" button; it pauses when scrolled away and waits for a press with reduced motion. */
export default function HeroFilm({ src, poster, captions, title }: { src: string; poster: string; captions: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const user = useRef(false); // once the visitor pauses or plays, stop managing playback for them

  useEffect(() => {
    const v = ref.current; if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onVol = () => setMuted(v.muted);
    const mark = () => { user.current = true; };
    v.addEventListener("volumechange", onVol);
    v.addEventListener("seeking", mark);
    const io = new IntersectionObserver(([e]) => {
      if (user.current && !v.paused && !e.isIntersecting) { v.pause(); return; }
      if (user.current) return;
      if (e.isIntersecting && !reduce) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("volumechange", onVol); v.removeEventListener("seeking", mark); };
  }, []);

  const unmute = () => {
    const v = ref.current; if (!v) return;
    user.current = true; v.muted = false; v.volume = 1;
    if (v.paused) void v.play().catch(() => {});
  };

  return (
    <div className="hf">
      <video ref={ref} className="hf__video" src={src} poster={poster} muted playsInline controls preload="auto" aria-label={title}
        onPointerDown={() => { user.current = true; }}>
        <track kind="captions" src={captions} srcLang="en" label="English (sound captions)" />
      </video>
      {muted && (
        <button type="button" className="hf__sound" onClick={unmute}>
          <span aria-hidden="true">🔊</span> Sound on
        </button>
      )}
      <style>{`
        .hf { position: relative; border: 2px solid var(--gita, #D4E43A); background: #000; box-shadow: 10px 10px 0 var(--bauhaus-red); }
        .hf__video { display: block; width: 100%; aspect-ratio: 16 / 9; background: #000; }
        .hf__video:focus-visible { outline: 3px solid var(--gita, #D4E43A); outline-offset: 3px; }
        .hf__sound { position: absolute; top: 14px; right: 14px; display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; cursor: pointer;
          font-family: var(--font-body); font-size: 14px; font-weight: 800; letter-spacing: 0.02em; color: #0E0F0A; background: var(--gita, #D4E43A);
          border: 2px solid #0E0F0A; box-shadow: 4px 4px 0 #0E0F0A; transition: transform 0.15s, box-shadow 0.15s; }
        .hf__sound:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 #0E0F0A; }
        .hf__sound:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
      `}</style>
    </div>
  );
}

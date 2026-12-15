"use client";
import { useEffect, useRef } from "react";

/* Full-bleed background reel for the hero: a 12-second silent montage from the sessions.
 * Plays only while the hero is on screen; with reduced motion it stays on the poster. */
export default function HeroReel({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    if (reduce) return;
    v.src = src;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} className="rp-hero__reel" poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}

"use client";

import { useEffect, useRef } from "react";
import { gitaFrame } from "./game/art";
import type { Dir } from "./game/engine";

/* A pixel Gita that follows your cursor around the hero, the way the robot follows you: it drives the
 * path your pointer took, keeps a gap, and spins before it changes direction. Mouse only; off with reduced motion. */
export default function HeroFollow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, host = cv.parentElement!, ctx = cv.getContext("2d")!;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const S = 3, GAP = 70, SPEED = 260;
    let w = 0, h = 0, raf = 0, last = 0, t = 0, on = false, pivot = 0;
    const trail: { x: number; y: number }[] = [];
    const g = { x: 80, y: 0, heading: 1 as Dir, turnTo: 1 as Dir };
    const size = () => { const r = host.getBoundingClientRect(); w = cv.width = Math.round(r.width); h = cv.height = Math.round(r.height); ctx.imageSmoothingEnabled = false; if (!g.y) g.y = h - 60; };
    size();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const p = trail[trail.length - 1];
      if (!p || Math.hypot(p.x - x, p.y - y) > 6) trail.push({ x, y });
      if (trail.length > 400) trail.splice(0, trail.length - 400);
      if (!raf && on) { last = 0; raf = requestAnimationFrame(frame); }
    };
    const frame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - (last || now)) / 1000)); last = now; t += dt;
      // how far along the trail we are from the newest point
      let left = 0; for (let k = trail.length - 1; k > 0; k--) left += Math.hypot(trail[k].x - trail[k - 1].x, trail[k].y - trail[k - 1].y);
      left += trail[0] ? Math.hypot(trail[0].x - g.x, trail[0].y - g.y) : 0;
      let moving = false;
      if (pivot > 0) { pivot -= dt; if (pivot <= 0) g.heading = g.turnTo; }
      else if (trail.length && left > GAP) {
        let step = SPEED * dt * (left > GAP * 3 ? 1.7 : 1);
        while (step > 0 && trail.length) {
          const n = trail[0], dx = n.x - g.x, dy = n.y - g.y, d = Math.hypot(dx, dy);
          if (d < 0.5) { trail.shift(); continue; }
          const dir = (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0)) as Dir;
          if (dir !== g.heading && d > 8) { g.turnTo = dir; pivot = (dir + 2) % 4 === g.heading ? 0.2 : 0.09; break; }
          moving = true;
          if (step < d) { g.x += (dx * step) / d; g.y += (dy * step) / d; break; } // partway to the next point: done this frame
          g.x = n.x; g.y = n.y; step -= d; trail.shift();
        }
      }
      g.x = Math.max(24, Math.min(w - 24, g.x)); g.y = Math.max(24, Math.min(h - 24, g.y));
      ctx.clearRect(0, 0, w, h);
      const sp = gitaFrame(pivot > 0 ? g.turnTo : g.heading, moving ? Math.floor(t * 12) : 0), wob = pivot > 0 ? Math.round(Math.sin(t * 40)) * S : 0;
      ctx.globalAlpha = 0.25; ctx.fillStyle = "#000"; ctx.fillRect(Math.round(g.x - 20), Math.round(g.y + 16), 40, 6); ctx.globalAlpha = 1;
      ctx.drawImage(sp, Math.round(g.x - (sp.width * S) / 2) + wob, Math.round(g.y - (sp.height * S) / 2), sp.width * S, sp.height * S);
      raf = on && (moving || pivot > 0 || left > GAP) ? requestAnimationFrame(frame) : 0;
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    window.addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener("pointermove", onMove); window.removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="gt-follower" aria-hidden="true" />;
}

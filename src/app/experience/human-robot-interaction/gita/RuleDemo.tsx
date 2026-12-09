"use client";

import { useEffect, useRef } from "react";
import { CHARACTERS } from "./game/engine";
import { startDemo, tickDemo, DEMOS, type DemoId } from "./game/demos";
import * as A from "./game/art";
import { useSave } from "./game/save";

/* A looping 9×5-tile scene that shows one rule, played by the real engine with your chosen walker.
 * Runs only while on screen; with reduced motion it shows one still frame from the middle. */
export default function RuleDemo({ id, label }: { id: DemoId; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const charId = useSave().char;

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!; ctx.imageSmoothingEnabled = false;
    const full = document.createElement("canvas"); full.width = A.W; full.height = A.H;
    const f = full.getContext("2d")!; f.imageSmoothingEnabled = false;
    const char = CHARACTERS.find((c) => c.id === charId) ?? CHARACTERS[0];
    const cols = DEMOS[id].map[0].length, rows = DEMOS[id].map.length;
    let run = startDemo(id, char), room = A.drawRoom(run.s), t = 0, raf = 0, last = 0, on = false;

    const paint = () => {
      const s = run.s;
      f.fillStyle = "#0B0B1A"; f.fillRect(0, 0, A.W, A.H);
      f.drawImage(room, 0, A.HUD);
      if (id === "route") { // the trail Gita will drive, as breadcrumbs
        f.fillStyle = "rgba(212,228,58,0.85)";
        for (let k = s.g.i; k < s.trail.length; k++) { const p = s.trail[k]; f.fillRect(p.x * A.TILE + 7, A.HUD + p.y * A.TILE + 7, 2, 2); }
      }
      if (s.status !== "lost") A.drawSight(f, s, t);
      A.drawMovers(f, s.movers, t);
      if (s.g.y > s.p.y) { A.drawPlayer(f, s, t); A.drawGita(f, s, t); } else { A.drawGita(f, s, t); A.drawPlayer(f, s, t); }
      A.drawWarnings(f, s, t);
      if (s.status === "lost") { f.fillStyle = "rgba(255,59,59,0.18)"; f.fillRect(0, A.HUD, cols * A.TILE, rows * A.TILE); }
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(full, 0, A.HUD, cols * A.TILE, rows * A.TILE, 0, 0, cv.width, cv.height);
    };
    const frame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - (last || now)) / 1000)); last = now; t += dt;
      let steps = Math.max(1, Math.round(dt * 60));
      while (steps--) if (!tickDemo(run, id, 1 / 60)) { run = startDemo(id, char); room = A.drawRoom(run.s); }
      paint();
      raf = on ? requestAnimationFrame(frame) : 0;
    };

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { for (let k = 0; k < 120; k++) tickDemo(run, id, 1 / 60); paint(); return; }
    paint();
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    }, { rootMargin: "80px" });
    io.observe(cv);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [id, charId]);

  const d = DEMOS[id];
  return <canvas ref={ref} className="gt-demo" width={d.map[0].length * A.TILE} height={d.map.length * A.TILE} role="img" aria-label={label} />;
}

"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Press_Start_2P } from "next/font/google";
import { makeState, step, score, RULES, type Dir, type LoseReason, type State } from "./game/engine";
import { LEVELS } from "./game/levels";
import * as A from "./game/art";
import { initAudio, setMuted, sfx } from "./game/sound";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

/* ── Saved progress (best scores, unlocked levels, sound), kept in this browser only ── */
type Save = { unlocked: number; best: number[]; muted: boolean };
const KEY = "keep-up-gita-v1", DEFAULT: Save = { unlocked: 1, best: [0, 0, 0], muted: false };
let saved: Save | null = null;
const subs = new Set<() => void>();
function readSave(): Save {
  if (saved) return saved;
  try { saved = { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { saved = DEFAULT; }
  return saved!;
}
function writeSave(p: Partial<Save>) {
  saved = { ...readSave(), ...p };
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode: keep it for this visit */ }
  subs.forEach((f) => f());
}
const useSave = () => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, readSave, () => DEFAULT);

type Screen = "title" | "howto" | "levels" | "intro" | "play" | "paused" | "won" | "lost" | "done";
type Result = { score: number; time: number; got: number; total: number; reason?: LoseReason; best: number; newBest: boolean };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; s: number };

const LOSE: Record<LoseReason, { title: string; body: string }> = {
  stopped: { title: "You stopped.", body: "Gita stopped with you, and the pairing dropped. In the lounge recording, once it stopped beside me it stayed stopped until I pressed its shell." },
  sight: { title: "Gita lost sight of you.", body: "A wall or an armchair hid you for too long. On camera, when furniture hid me, Gita waited where it was instead of searching." },
  behind: { title: "Gita fell too far behind.", body: "It spins in place before every turn, so a run of tight corners costs it ground. Long straight stretches let it catch up." },
  crash: { title: "Gita ran into a cart.", body: "You slipped past, but Gita drives your exact path a moment later and can't swerve. Pick a moment that works for both of you." },
};
const KEYS: Record<string, Dir> = { ArrowUp: 0, KeyW: 0, ArrowRight: 1, KeyD: 1, ArrowDown: 2, KeyS: 2, ArrowLeft: 3, KeyA: 3 };

export default function GitaGame() {
  const save = useSave();
  const [screen, setScreen] = useState<Screen>("title");
  const [lvl, setLvl] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [total, setTotal] = useState(0);
  const [say, setSay] = useState("");

  const canvas = useRef<HTMLCanvasElement>(null), wrap = useRef<HTMLDivElement>(null), panel = useRef<HTMLDivElement>(null);
  const st = useRef<State | null>(null), room = useRef<HTMLCanvasElement | null>(null);
  const want = useRef<Dir | -1>(-1), scr = useRef<Screen>("title"), lvlRef = useRef(0);
  const fx = useRef({ parts: [] as Particle[], shake: 0, flash: 0, flashC: "#fff", warnT: 0, dustT: 0 });
  const motion = useRef(true);

  const go = useCallback((s: Screen) => { scr.current = s; setScreen(s); }, []);

  const loadLevel = useCallback((i: number) => {
    lvlRef.current = i; setLvl(i);
    st.current = makeState(LEVELS[i]); room.current = A.drawRoom(st.current); want.current = -1;
    fx.current.parts = []; fx.current.shake = 0; fx.current.flash = 0;
  }, []);

  const begin = useCallback((i: number) => { initAudio(); setMuted(readSave().muted); sfx.select(); loadLevel(i); go("intro"); }, [go, loadLevel]);
  const play = useCallback(() => {
    sfx.select(); go("play");
    const el = wrap.current;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 72 || r.bottom > window.innerHeight) el.scrollIntoView({ block: "center", behavior: "smooth" });
      el.focus({ preventScroll: true });
    }
    setSay(`${LEVELS[lvlRef.current].name}. Press an arrow key to start walking.`); }, [go]);

  /* Move focus into each new menu panel, so keyboard and screen-reader users land on it. */
  useEffect(() => {
    if (screen === "play") return;
    panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [screen]);

  /* The render loop: always draws; only advances the game while playing. */
  useEffect(() => {
    const cv = canvas.current!; const ctx = cv.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    try { motion.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { /* keep motion */ }
    let raf = 0, last = performance.now(), acc = 0, t = 0, visible = true;
    const F = fx.current;
    const burst = (x: number, y: number, n: number, colors: string[], speed = 60) => {
      if (!motion.current) n = Math.ceil(n / 3);
      for (let k = 0; k < n; k++) { const a = Math.random() * Math.PI * 2, v = speed * (0.4 + Math.random());
        F.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: 0, max: 0.5 + Math.random() * 0.5, c: colors[k % colors.length], s: Math.random() < 0.5 ? 1 : 2 }); }
    };

    const tickGame = (dt: number) => {
      const s = st.current; if (!s) return;
      step(s, want.current, dt);
      const px = s.p.x * A.TILE + 8, py = A.HUD + s.p.y * A.TILE + 8, gx = s.g.x * A.TILE + 8, gy = A.HUD + s.g.y * A.TILE + 12;
      for (const e of s.events) {
        if (e === "chip") { sfx.chip(); burst(px, py - 4, 10, ["#FFE14D", "#FFFFFF", "#FF7A30"]); }
        else if (e === "pivot") sfx.pivot();
        else if (e === "gstep" && s.sees) sfx.tick();
        else if (e === "sightLost") { sfx.lostSight(); setSay("Gita can't see you."); }
        else if (e === "sightFound") sfx.foundSight();
        else if (e === "dock") { sfx.dock(); burst(px, py, 8, [A.GITA_GREEN, "#FFFFFF"]); }
        else if (e === "won") {
          sfx.win(); burst(px, py, 40, [A.GITA_GREEN, "#FF3D9A", "#36C2D9", "#FFE14D"], 110);
          const i = lvlRef.current, sc = score(s), sv = readSave(), best = Math.max(sv.best[i] ?? 0, sc);
          const bests = [...sv.best]; bests[i] = best;
          writeSave({ best: bests, unlocked: Math.max(sv.unlocked, Math.min(LEVELS.length, i + 2)) });
          setResult({ score: sc, time: s.time, got: s.got, total: s.chipTotal, best, newBest: sc > (sv.best[i] ?? 0) });
          setTotal((v) => v + sc);
          setSay(`Docked together. Score ${sc}.`);
          window.setTimeout(() => go(i === LEVELS.length - 1 ? "done" : "won"), 700);
        } else if (e === "lost") {
          const r = s.reason!; if (r === "crash") sfx.crash(); else sfx.lose();
          if (motion.current) F.shake = r === "crash" ? 0.35 : 0.2;
          F.flash = 0.5; F.flashC = "#FF3B3B";
          if (r === "crash") burst(gx, gy, 18, ["#FF3B3B", "#FFB020", "#FFFFFF"], 90);
          setResult({ score: score(s), time: s.time, got: s.got, total: s.chipTotal, reason: r, best: readSave().best[lvlRef.current] ?? 0, newBest: false });
          setSay(`${LOSE[r].title} ${LOSE[r].body}`);
          window.setTimeout(() => go("lost"), 650);
        }
      }
      if (s.status === "play") { // repeating warnings while you're at risk
        F.warnT -= dt;
        if (F.warnT <= 0 && (!s.sees || s.stopT > 0.25)) { sfx.warn(); F.warnT = 0.32; }
        F.dustT -= dt;
        if (s.g.moving && F.dustT <= 0 && motion.current) { F.parts.push({ x: gx + (Math.random() * 6 - 3), y: gy + 2, vx: 0, vy: -6, life: 0, max: 0.35, c: "rgba(255,255,255,0.5)", s: 1 }); F.dustT = 0.06; }
      }
    };

    const draw = (dt: number) => {
      ctx.save();
      if (F.shake > 0) { F.shake -= dt; ctx.translate(Math.round((Math.random() - 0.5) * 6), Math.round((Math.random() - 0.5) * 6)); }
      const sc = scr.current, s = st.current;
      if (sc === "title" || sc === "howto" || sc === "levels" || !s) {
        A.drawTitle(ctx, t, motion.current);
        A.titleText(ctx, "KEEP UP,", A.W / 2, 14, 4, ["#FFE14D", "#FFE14D", "#FFC233", "#FF9A2E", "#FF7A30", "#FF3D9A", "#FF3D9A"], t, motion.current);
        A.titleText(ctx, "GITA!", A.W / 2, 50, 5, ["#F1FA8C", A.GITA_GREEN, A.GITA_GREEN, "#B8D12E", "#36C2D9", "#2B8FE0", "#2B6BE0"], t + 1, motion.current);
      } else {
        ctx.fillStyle = "#0B0B1A"; ctx.fillRect(0, 0, A.W, A.H);
        ctx.drawImage(room.current!, 0, A.HUD);
        A.drawDock(ctx, s, t); A.drawChips(ctx, s, t);
        if (s.status === "play" || s.status === "ready") A.drawSight(ctx, s, t);
        A.drawMovers(ctx, s.movers, t);
        if (s.g.y > s.p.y) { A.drawPlayer(ctx, s, t); A.drawGita(ctx, s, t); } else { A.drawGita(ctx, s, t); A.drawPlayer(ctx, s, t); }
        A.drawWarnings(ctx, s, t);
        for (const p of F.parts) { ctx.globalAlpha = Math.max(0, 1 - p.life / p.max); ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
        ctx.globalAlpha = 1;
        A.drawHud(ctx, s, lvlRef.current + 1, 0);
        if (s.status === "ready" && sc === "play" && Math.floor(t * 2.5) % 2 === 0) {
          const msg = "PRESS AN ARROW KEY TO WALK", w = A.textWidth(msg) + 12, x = Math.round(A.W / 2 - w / 2), y = A.H - 30;
          ctx.fillStyle = "#0B0B1A"; ctx.fillRect(x, y, w, 15); ctx.fillStyle = A.GITA_GREEN; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + 14, w, 1);
          A.text(ctx, msg, x + 6, y + 4, "#FFFFFF");
        }
      }
      if (F.flash > 0) { A.drawFlash(ctx, F.flashC, F.flash * 0.5); F.flash = Math.max(0, F.flash - dt * 1.6); }
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      if (scr.current === "play") { acc += dt; while (acc >= 1 / 60) { tickGame(1 / 60); acc -= 1 / 60; } } else acc = 0;
      for (const p of F.parts) { p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; }
      F.parts = F.parts.filter((p) => p.life < p.max);
      draw(dt);
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    raf = requestAnimationFrame(frame);

    const pause = () => { if (scr.current === "play" && st.current?.status !== "won" && st.current?.status !== "lost") go("paused"); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) pause();
      else if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(cv);
    const onVis = () => { if (document.hidden) pause(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [go]);

  const toggleMute = () => { const m = !readSave().muted; writeSave({ muted: m }); setMuted(m); if (!m) { initAudio(); sfx.select(); } };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.code === "KeyM") { toggleMute(); return; }
    if (scr.current === "play") {
      const d = KEYS[e.code];
      if (d !== undefined) { e.preventDefault(); want.current = d; return; }
      if (e.code === "Escape" || e.code === "KeyP") { e.preventDefault(); sfx.select(); go("paused"); }
    } else if (scr.current === "paused" && (e.code === "KeyP")) { e.preventDefault(); play(); }
  };

  /* Swipe to steer on touch screens. */
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") touch.current = { x: e.clientX, y: e.clientY }; };
  const onPointerMove = (e: React.PointerEvent) => {
    const s0 = touch.current; if (!s0 || scr.current !== "play") return;
    const dx = e.clientX - s0.x, dy = e.clientY - s0.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) { want.current = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0); touch.current = { x: e.clientX, y: e.clientY }; }
  };
  const pad = (d: Dir) => (e: React.PointerEvent) => { e.preventDefault(); if (scr.current === "play") want.current = d; };

  const L = LEVELS[lvl], last = lvl === LEVELS.length - 1;
  const overlay = screen !== "play";

  return (
    <div className={`kg ${pixel.className}`}>
      <div ref={wrap} className="kg__frame" tabIndex={0} onKeyDown={onKey} onBlur={() => window.setTimeout(() => { // pause if focus really left the game (not just a menu closing)
          if (scr.current === "play" && (!wrap.current?.contains(document.activeElement) || !document.hasFocus())) go("paused");
        }, 50)}
        aria-label="Keep Up, Gita! Use the arrow keys or W A S D to walk. P pauses, M toggles sound." role="application">
        <canvas ref={canvas} width={A.W} height={A.H} className="kg__canvas" aria-hidden="true"
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { touch.current = null; }} />
        {overlay && (
          <div className={`kg__overlay kg__overlay--${screen}`}>
            <div ref={panel} className="kg__panel" role="dialog" aria-label="Game menu">
              {screen === "title" && (<>
                <p className="kg__sub">A following game · 3 rooms</p>
                <div className="kg__row">
                  <button data-autofocus className="kg__btn kg__btn--go" onClick={() => begin(Math.min(save.unlocked, LEVELS.length) - 1)}>{save.unlocked > 1 ? "Continue" : "Play"}</button>
                  <button className="kg__btn" onClick={() => { sfx.move(); go("howto"); }}>How to play</button>
                  <button className="kg__btn" onClick={() => { sfx.move(); go("levels"); }}>Levels</button>
                </div>
                <p className="kg__keys">Arrows / WASD to walk · P pause · M sound</p>
              </>)}
              {screen === "howto" && (<>
                <h3 className="kg__h">How to play</h3>
                <ul className="kg__rules">
                  <li><i className="kg__ico kg__ico--move" />Keep walking. You move on your own until a wall stops you, and standing still for {RULES.stopLimit} s drops the pairing.</li>
                  <li><i className="kg__ico kg__ico--sight" />Stay in Gita&apos;s sight. Walls and armchair backs hide you; glass and tables don&apos;t. The dotted line turns red when it can&apos;t see you.</li>
                  <li><i className="kg__ico kg__ico--turn" />Gita drives your exact path and spins before every turn, so tight zig-zags leave it behind.</li>
                  <li><i className="kg__ico kg__ico--cart" />Carts and rolling chairs can&apos;t touch you, but Gita can&apos;t dodge them.</li>
                  <li><i className="kg__ico kg__ico--dock" />Reach the green dock, and wait there for Gita. Chips are bonus points.</li>
                </ul>
                <button data-autofocus className="kg__btn kg__btn--go" onClick={() => { sfx.select(); go("title"); }}>Got it</button>
              </>)}
              {screen === "levels" && (<>
                <h3 className="kg__h">Levels</h3>
                <ol className="kg__levels">
                  {LEVELS.map((l, i) => (
                    <li key={l.name}>
                      <button {...(i === 0 ? { "data-autofocus": true } : {})} className="kg__lvl" disabled={i >= save.unlocked} onClick={() => begin(i)}>
                        <b>{i + 1}. {l.name}</b><span>{i >= save.unlocked ? "Locked: finish the room before" : l.place}</span>
                        <small>{save.best[i] ? `Best ${save.best[i]}` : i < save.unlocked ? "Not cleared yet" : ""}</small>
                      </button>
                    </li>
                  ))}
                </ol>
                <button className="kg__btn" onClick={() => { sfx.move(); go("title"); }}>Back</button>
              </>)}
              {screen === "intro" && (<>
                <p className="kg__sub">Room {lvl + 1} of {LEVELS.length}</p>
                <h3 className="kg__h kg__h--big">{L.name}</h3>
                <p className="kg__body">{L.tip}</p>
                <div className="kg__row"><button data-autofocus className="kg__btn kg__btn--go" onClick={play}>Start</button><button className="kg__btn" onClick={() => go("title")}>Menu</button></div>
              </>)}
              {screen === "paused" && (<>
                <h3 className="kg__h kg__h--big">Paused</h3>
                <div className="kg__row">
                  <button data-autofocus className="kg__btn kg__btn--go" onClick={play}>Resume</button>
                  <button className="kg__btn" onClick={() => begin(lvl)}>Restart</button>
                  <button className="kg__btn" onClick={() => go("title")}>Menu</button>
                </div>
              </>)}
              {screen === "lost" && result?.reason && (<>
                <p className="kg__sub kg__sub--bad">Not this time</p>
                <h3 className="kg__h kg__h--big">{LOSE[result.reason].title}</h3>
                <p className="kg__body">{LOSE[result.reason].body}</p>
                <div className="kg__row"><button data-autofocus className="kg__btn kg__btn--go" onClick={() => begin(lvl)}>Try again</button><button className="kg__btn" onClick={() => go("levels")}>Levels</button></div>
              </>)}
              {(screen === "won" || screen === "done") && result && (<>
                <p className="kg__sub kg__sub--good">{screen === "done" ? "All three rooms cleared" : "Docked together"}</p>
                <h3 className="kg__h kg__h--big">{screen === "done" ? "You kept up!" : `${L.name}: clear`}</h3>
                <dl className="kg__stats">
                  <div><dt>Time</dt><dd>{result.time.toFixed(1)} s</dd></div>
                  <div><dt>Chips</dt><dd>{result.got}/{result.total}</dd></div>
                  <div><dt>Score</dt><dd>{result.score}{result.newBest ? " ★" : ""}</dd></div>
                  {screen === "done" && <div><dt>Run total</dt><dd>{total}</dd></div>}
                </dl>
                <div className="kg__row">
                  {!last && <button data-autofocus className="kg__btn kg__btn--go" onClick={() => begin(lvl + 1)}>Next room</button>}
                  {last && <button data-autofocus className="kg__btn kg__btn--go" onClick={() => { setTotal(0); begin(0); }}>Play again</button>}
                  <button className="kg__btn" onClick={() => begin(lvl)}>Replay</button>
                </div>
              </>)}
            </div>
          </div>
        )}
        <button type="button" className="kg__mute" onClick={toggleMute} aria-pressed={!save.muted} aria-label={save.muted ? "Sound off. Turn sound on" : "Sound on. Turn sound off"}>
          {save.muted ? "♪ off" : "♪ on"}
        </button>
      </div>
      <div className="kg__pad" aria-hidden={screen !== "play"}>
        {([["↑", 0, "up"], ["←", 3, "left"], ["→", 1, "right"], ["↓", 2, "down"]] as [string, Dir, string][]).map(([g, d, n]) => (
          <button key={n} type="button" className={`kg__padbtn kg__padbtn--${n}`} onPointerDown={pad(d)} aria-label={`Walk ${n}`} tabIndex={-1}>{g}</button>
        ))}
        <button type="button" className="kg__padbtn kg__padbtn--pause" tabIndex={-1} onClick={() => { if (scr.current === "play") go("paused"); else if (scr.current === "paused") play(); }}>{screen === "paused" ? "▶" : "❚❚"}</button>
        <button type="button" className="kg__padbtn kg__padbtn--mute" tabIndex={-1} onClick={toggleMute}>{save.muted ? "♪×" : "♪"}</button>
      </div>
      <p className="kg__live" aria-live="polite">{say}</p>
      <style>{KG_CSS}</style>
    </div>
  );
}

const KG_CSS = `
  .kg { position: relative; --gita: ${A.GITA_GREEN}; --kg-ink: #0B0B1A; --kg-pink: #FF3D9A; --kg-cyan: #36C2D9; --kg-gold: #FFE14D; }
  .kg__frame { position: relative; width: 100%; max-width: 1008px; margin: 0 auto; aspect-ratio: ${A.W} / ${A.H}; background: var(--kg-ink);
    border: 4px solid var(--kg-ink); box-shadow: 0 0 0 4px var(--gita), 10px 10px 0 4px var(--kg-pink); outline: none; touch-action: none; user-select: none; }
  .kg__frame:focus-visible { box-shadow: 0 0 0 4px #fff, 10px 10px 0 4px var(--kg-pink); }
  .kg__canvas { display: block; width: 100%; height: 100%; image-rendering: pixelated; image-rendering: crisp-edges; }
  .kg__overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 3%; background: rgba(11,11,26,0.55); animation: kg-in 0.18s steps(3) both; }
  .kg__overlay--title, .kg__overlay--howto, .kg__overlay--levels { background: none; align-items: flex-end; padding-bottom: 6%; }
  .kg__overlay--howto, .kg__overlay--levels { align-items: center; background: rgba(11,11,26,0.35); }
  @keyframes kg-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .kg__overlay { animation: none; } }
  .kg__panel { max-width: min(560px, 100%); max-height: 100%; overflow: auto; padding: clamp(10px, 2.2vw, 22px); background: #15163A; color: #fff; text-align: center;
    border: 3px solid var(--kg-ink); box-shadow: inset 0 0 0 3px var(--kg-cyan), 6px 6px 0 var(--kg-ink); }
  .kg__overlay--title .kg__panel { background: rgba(21,22,58,0.88); }
  .kg__sub { margin: 0 0 8px; font-size: clamp(8px, 1.1vw, 11px); letter-spacing: 0.04em; color: var(--gita); text-transform: uppercase; }
  .kg__sub--bad { color: #FF6B6B; } .kg__sub--good { color: var(--gita); }
  .kg__h { margin: 0 0 12px; font-size: clamp(11px, 1.6vw, 16px); line-height: 1.4; color: var(--kg-gold); text-shadow: 2px 2px 0 var(--kg-ink); }
  .kg__h--big { font-size: clamp(13px, 2.2vw, 22px); }
  .kg__body, .kg__rules { font-family: var(--font-body, system-ui), sans-serif; font-size: clamp(12px, 1.5vw, 15px); line-height: 1.55; color: rgba(255,255,255,0.9); margin: 0 auto 14px; max-width: 46ch; }
  .kg__rules { list-style: none; padding: 0; text-align: left; display: grid; gap: 8px; }
  .kg__rules li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; }
  .kg__ico { width: 18px; height: 18px; margin-top: 2px; display: block; box-shadow: 2px 2px 0 var(--kg-ink); }
  .kg__ico--move { background: linear-gradient(90deg, #FF3D9A 0 33%, #fff 33% 66%, #FF3D9A 66%); }
  .kg__ico--sight { background: repeating-linear-gradient(90deg, var(--gita) 0 3px, transparent 3px 6px); border: 2px solid var(--gita); }
  .kg__ico--turn { background: var(--gita); border-radius: 50%; border: 3px solid #1C1C22; }
  .kg__ico--cart { background: var(--kg-cyan); border: 2px solid #1E8FA8; }
  .kg__ico--dock { background: var(--kg-ink); border: 4px solid var(--gita); }
  .kg__row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
  .kg__btn, .kg__lvl { font: inherit; cursor: pointer; border: 3px solid var(--kg-ink); background: #fff; color: var(--kg-ink); padding: 10px 14px; font-size: clamp(9px, 1.2vw, 12px);
    box-shadow: 4px 4px 0 var(--kg-ink); transition: transform 0.08s steps(2), box-shadow 0.08s steps(2), background 0.1s; }
  .kg__btn:hover, .kg__lvl:hover:not(:disabled) { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--kg-ink); background: var(--kg-gold); }
  .kg__btn:active, .kg__lvl:active:not(:disabled) { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--kg-ink); }
  .kg__btn:focus-visible, .kg__lvl:focus-visible, .kg__mute:focus-visible { outline: 3px solid var(--kg-cyan); outline-offset: 3px; }
  .kg__btn--go { background: var(--gita); }
  .kg__keys { margin: 12px 0 0; font-size: clamp(7px, 0.9vw, 9px); color: rgba(255,255,255,0.7); line-height: 1.6; }
  .kg__levels { list-style: none; padding: 0; margin: 0 0 14px; display: grid; gap: 10px; }
  .kg__lvl { width: 100%; display: grid; gap: 6px; text-align: left; }
  .kg__lvl b { font-weight: 400; }
  .kg__lvl span, .kg__lvl small { font-family: var(--font-body, system-ui), sans-serif; font-size: 13px; }
  .kg__lvl small { color: #5B4FA8; }
  .kg__lvl:disabled { cursor: not-allowed; opacity: 0.55; background: #C9CBE0; }
  .kg__stats { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 22px; margin: 0 0 14px; }
  .kg__stats dt { font-size: 8px; color: var(--kg-cyan); text-transform: uppercase; margin-bottom: 4px; }
  .kg__stats dd { margin: 0; font-size: clamp(11px, 1.6vw, 15px); }
  .kg__mute { position: absolute; right: 6px; bottom: 6px; font: inherit; font-size: 9px; padding: 6px 8px; cursor: pointer; background: rgba(11,11,26,0.75); color: #fff; border: 2px solid rgba(255,255,255,0.5); }
  .kg__mute:hover { border-color: var(--gita); color: var(--gita); }
  @media (max-width: 600px) { /* phones: menus sit under the screen instead of covering it */
    .kg__frame { aspect-ratio: auto; background: #15163A; }
    .kg__canvas { height: auto; aspect-ratio: ${A.W} / ${A.H}; }
    .kg__overlay, .kg__overlay--title, .kg__overlay--howto, .kg__overlay--levels { position: static; padding: 0; background: none; display: block; }
    .kg__panel { max-width: none; max-height: none; box-shadow: inset 0 3px 0 var(--kg-cyan); border: 0; }
    .kg__mute { top: 6px; right: 6px; bottom: auto; }
  }
  .kg__pad { display: none; }
  @media (pointer: coarse) {
    .kg__pad { display: grid; grid-template-columns: repeat(3, 64px); grid-template-rows: repeat(2, 56px); gap: 6px; justify-content: center; margin: 18px auto 0; touch-action: none; }
    .kg__padbtn { font: inherit; font-size: 18px; border: 3px solid var(--kg-ink); background: #fff; box-shadow: 3px 3px 0 var(--kg-ink); color: var(--kg-ink); }
    .kg__padbtn:active { background: var(--gita); transform: translate(2px, 2px); box-shadow: none; }
    .kg__padbtn--up { grid-column: 2; grid-row: 1; } .kg__padbtn--left { grid-column: 1; grid-row: 2; }
    .kg__padbtn--down { grid-column: 2; grid-row: 2; } .kg__padbtn--right { grid-column: 3; grid-row: 2; }
    .kg__padbtn--pause { grid-column: 1; grid-row: 1; font-size: 12px; } .kg__padbtn--mute { grid-column: 3; grid-row: 1; font-size: 14px; }
    .kg__padbtn--pause, .kg__padbtn--mute { background: #15163A; color: #fff; }
    .kg__mute { display: none; }
  }
  .kg__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;

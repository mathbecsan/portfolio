"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { N, ring, type Board } from "./marker";
import s from "./game.module.css";

/* The room: a corridor of thin white lines on electric blue, after Charcuterie's Unicode explorer, with the marker
 * as the back wall. travel() flies the camera down the corridor to the next wall; scan() sweeps a "robot camera"
 * line over the marker and draws what it found (or flags what's wrong).
 *
 * Geometry: viewBox −100…100. A square of half-size 1 at depth d projects to half-size F/d (F = the resting back-wall
 * size). The camera sits at p; the wall at world depth W. Rings are spaced G apart in world depth, and one room is
 * ROOM = 10·G deep, so ring positions line up again after every move and the corridor never jumps. */

const F = 0.58, G = 0.225, ROOM = 10 * G;
const OUT_MS = 420, IN_MS = 680;
const easeIn = (x: number) => x * x * x;
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

export type ScanResult = { ok: boolean; label?: string; sub?: string; flag?: number[] };
export type RoomControls = { travel: (swap: () => void, dir?: 1 | -1) => void; scan: (r: ScanResult) => void };

type Props = {
  board: Board;
  editable?: (i: number) => boolean;
  onPaint?: (i: number, white: boolean) => void;
  /** Cells to outline in warning red while editing (not part of a scan). */
  warn?: number[];
  /** Cells to suggest changing (yellow dashed hints). */
  hint?: number[];
  /** Cells covered in mud; the mud washes off once the cell is painted. */
  smudge?: number[];
  /** Skip the camera moves (Settings → calm motion). */
  calm?: boolean;
  /** Fly in down the corridor when the room first appears. */
  arrive?: boolean;
  /** Called once at the start of every paint stroke (for undo). */
  onStroke?: () => void;
  controlsRef?: RefObject<RoomControls | null>;
  label: string;
  interactive?: boolean;
  onSound?: (kind: "tick" | "tock" | "ok" | "no" | "whoosh") => void;
};

export default function Room({ board, editable, onPaint, warn, hint, smudge, calm, arrive, onStroke, controlsRef, label, interactive = true, onSound }: Props) {
  const [rel, setRel] = useState(1); // wall depth relative to the camera (1 = resting)
  const [fade, setFade] = useState(1);
  const [scan, setScan] = useState<(ScanResult & { key: number }) | null>(null);
  const [glow, setGlow] = useState(0);
  const anim = useRef<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);
  const [focus, setFocus] = useState(N * 2 + 2);

  useEffect(() => { try { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {} }, []);
  useEffect(() => { if (calm) reduce.current = true; }, [calm]);
  useEffect(() => () => { if (anim.current) cancelAnimationFrame(anim.current); }, []);

  const tween = useCallback((ms: number, step: (k: number) => void, done: () => void) => {
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      step(k);
      if (k < 1) anim.current = requestAnimationFrame(tick); else done();
    };
    anim.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!arrive || calm) return;
    let r = false; try { r = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    if (r) return;
    const from = 1 - 0.86 + ROOM;
    tween(IN_MS + 120, (k) => { const e = easeOut(k); setRel(from + (1 - from) * e); setFade(Math.min(1, k * 2.2)); }, () => { setRel(1); setFade(1); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const travel = useCallback((swap: () => void, dir: 1 | -1 = 1) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    setScan(null);
    if (reduce.current) { swap(); return; }
    onSound?.("whoosh");
    if (dir === 1) {
      // fly toward the wall until it passes us, then the next wall comes up from the far end
      tween(OUT_MS, (k) => { const e = easeIn(k); setRel(1 - 0.86 * e); setFade(1 - e); }, () => {
        swap();
        const from = 1 - 0.86 + ROOM;
        tween(IN_MS, (k) => { const e = easeOut(k); setRel(from + (1 - from) * e); setFade(Math.min(1, k * 2.2)); }, () => { setRel(1); setFade(1); });
      });
    } else {
      // back up: the wall shrinks away, the previous one swoops in from behind
      tween(OUT_MS, (k) => { const e = easeIn(k); setRel(1 + (ROOM - 0.6) * e); setFade(1 - e); }, () => {
        swap();
        tween(IN_MS, (k) => { const e = easeOut(k); setRel(0.14 + 0.86 * e); setFade(Math.min(1, k * 2.2)); }, () => { setRel(1); setFade(1); });
      });
    }
  }, [tween, onSound]);

  const doScan = useCallback((r: ScanResult) => {
    setScan({ ...r, key: performance.now() });
    if (r.ok) setGlow((g) => g + 1);
    window.setTimeout(() => onSound?.(r.ok ? "ok" : "no"), reduce.current ? 0 : 560);
  }, [onSound]);

  useEffect(() => {
    if (!controlsRef) return;
    controlsRef.current = { travel, scan: doScan };
    return () => { controlsRef.current = null; };
  }, [controlsRef, travel, doScan]);

  // clear a finished scan when the board changes again
  const lastBoard = useRef(board);
  useEffect(() => {
    if (lastBoard.current !== board) { lastBoard.current = board; setScan((sc) => (sc && !sc.ok ? null : sc)); }
  }, [board]);

  /* ── painting: press a cell and drag to paint more of the same colour ── */
  const paint = useRef<{ white: boolean; last: number; x: number; y: number } | null>(null);
  const cellAt = (x: number, y: number) => {
    const el = boardRef.current; if (!el) return -1;
    const r = el.getBoundingClientRect();
    const c = Math.floor(((x - r.left) / r.width) * N), w = Math.floor(((y - r.top) / r.height) * N);
    return c < 0 || w < 0 || c >= N || w >= N ? -1 : w * N + c;
  };
  const onDown = (e: React.PointerEvent) => {
    if (!interactive || !onPaint || e.button !== 0) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i < 0 || !editable?.(i)) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    const white = !board[i];
    paint.current = { white, last: i, x: e.clientX, y: e.clientY };
    onStroke?.();
    setFocus(i);
    onPaint(i, white); onSound?.(white ? "tick" : "tock");
  };
  const onMove = (e: React.PointerEvent) => {
    const p = paint.current; if (!p || !onPaint) return;
    // walk the path since the last event in small steps, so a fast drag still paints every square it crosses
    const r = boardRef.current?.getBoundingClientRect(); if (!r) return;
    const step = r.width / N / 3, dx = e.clientX - p.x, dy = e.clientY - p.y;
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / step));
    for (let k = 1; k <= n; k++) {
      const i = cellAt(p.x + (dx * k) / n, p.y + (dy * k) / n);
      if (i < 0 || i === p.last) continue;
      p.last = i;
      if (editable?.(i) && board[i] !== p.white) { onPaint(i, p.white); onSound?.(p.white ? "tick" : "tock"); }
    }
    p.x = e.clientX; p.y = e.clientY;
  };
  const onUp = () => { paint.current = null; };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const r = Math.floor(i / N), c = i % N;
    const go = { ArrowUp: [r - 1, c], ArrowDown: [r + 1, c], ArrowLeft: [r, c - 1], ArrowRight: [r, c + 1] }[e.key];
    if (go) {
      e.preventDefault();
      const [nr, nc] = go;
      if (nr < 0 || nc < 0 || nr >= N || nc >= N) return;
      const j = nr * N + nc;
      setFocus(j);
      (boardRef.current?.querySelector(`[data-i="${j}"]`) as HTMLElement | null)?.focus();
    }
  };

  /* ── corridor lines for the current wall depth ── */
  const f = F / rel; // back-wall half-size, as a fraction of the stage
  const lines: string[] = [];
  for (let j = 0; j <= N; j++) {
    const x = -1 + (2 * j) / N;
    lines.push(`M${x * f * 100} ${-f * 100}L${x * 100} -100`, `M${x * f * 100} ${f * 100}L${x * 100} 100`,
      `M${-f * 100} ${x * f * 100}L-100 ${x * 100}`, `M${f * 100} ${x * f * 100}L100 ${x * 100}`);
  }
  const rings: number[] = [];
  for (let k = 1; k < 40; k++) { const d = rel - k * G; if (d <= F) break; rings.push((F / d) * 100); }
  // wall panels that light up on a successful scan (Charcuterie's lit cells), between ring k and k+1
  const panels: { d: string; delay: number }[] = [];
  if (glow) {
    const rs = [f * 100, ...rings, 100];
    for (let k = 0; k + 1 < rs.length; k++) for (let j = 0; j < N; j++) {
      if ((j * 7 + k * 3 + glow) % 5) continue;
      const a = -1 + (2 * j) / N, b = -1 + (2 * (j + 1)) / N, r0 = rs[k], r1 = rs[k + 1];
      const side = (j + k + glow) % 4;
      const q = side === 0 ? [[a * r0, -r0], [b * r0, -r0], [b * r1, -r1], [a * r1, -r1]]
        : side === 1 ? [[a * r0, r0], [b * r0, r0], [b * r1, r1], [a * r1, r1]]
        : side === 2 ? [[-r0, a * r0], [-r0, b * r0], [-r1, b * r1], [-r1, a * r1]]
        : [[r0, a * r0], [r0, b * r0], [r1, b * r1], [r1, a * r1]];
      panels.push({ d: `M${q.map((p) => p.join(" ")).join("L")}Z`, delay: 0.55 + k * 0.08 + (j % 3) * 0.04 });
    }
  }

  const scale = f / F;
  const warnSet = new Set(scan && !scan.ok ? scan.flag ?? [] : warn ?? []);
  const hintSet = new Set(scan ? [] : hint ?? []);
  const mudSet = new Set(smudge ?? []);

  return (
    <div className={s.room} role="group" aria-label={label}>
      <svg className={s.corridor} viewBox="-100 -100 200 200" aria-hidden="true" preserveAspectRatio="none">
        <g key={glow} className={s.panels}>
          {panels.map((p, k) => <path key={k} d={p.d} style={{ animationDelay: `${p.delay}s` }} />)}
        </g>
        <path d={lines.join("")} className={s.lines} />
        {rings.map((r, k) => <rect key={k} x={-r} y={-r} width={2 * r} height={2 * r} className={s.lines} />)}
        <rect x={-f * 100} y={-f * 100} width={f * 200} height={f * 200} className={s.wallEdge} />
      </svg>

      <div ref={boardRef} className={s.board}
        style={{ transform: `translate(-50%, -50%) scale(${scale})`, opacity: fade } as CSSProperties}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        {board.map((white, i) => {
          const can = interactive && !!editable?.(i);
          return (
            <button key={i} type="button" data-i={i} data-ring={Math.min(ring(i), 2)}
              className={`${s.cell} ${can ? s.can : ""} ${warnSet.has(i) ? s.warn : ""} ${hintSet.has(i) ? s.hintCell : ""}`}
              tabIndex={interactive && i === focus ? 0 : -1}
              aria-label={`Row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}: ${white ? "white" : "black"}${can ? "" : ", locked"}`}
              aria-disabled={!can}
              onFocus={() => setFocus(i)}
              onKeyDown={(e) => onKey(e, i)}
              onClick={(e) => { if (e.detail === 0 && can && onPaint) { onStroke?.(); onPaint(i, !white); onSound?.(!white ? "tick" : "tock"); } }}>
              <span key={white ? "w" : "b"} className={`${s.face} ${white ? s.white : s.black}`} />
              {mudSet.has(i) && <span className={s.mud} />}
            </button>
          );
        })}

        {scan && (
          <div key={scan.key} className={`${s.scan} ${scan.ok ? s.scanOk : s.scanNo}`} aria-hidden="true">
            <span className={s.sweep} />
            {scan.ok && (
              <svg viewBox="0 0 8 8" className={s.quad}>
                <path d="M1 1H7V7H1Z" pathLength={1} />
                {[[1, 1], [7, 1], [7, 7], [1, 7]].map(([x, y], k) => (
                  <circle key={k} cx={x} cy={y} r={k ? 0.16 : 0.24} className={k ? "" : s.tl} style={{ animationDelay: `${0.9 + k * 0.09}s` }} />
                ))}
              </svg>
            )}
            {scan.label && <span className={s.chip}>{scan.label}{scan.sub && <small>{scan.sub}</small>}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

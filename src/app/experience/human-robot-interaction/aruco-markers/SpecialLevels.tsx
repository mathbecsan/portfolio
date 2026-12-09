"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Panel, type LevelProps } from "./PaintLevel";
import { DICT_4X4 } from "./data";
import { lookup, markerSvg } from "./marker";
import { MiniMarker } from "./bits";
import s from "./game.module.css";

/* Levels 7, 8, 10, 11 and 12: no painting, each with its own little stage. */

const INK = "#0B0C1A";

/** A marker drawn in SVG units: 8×8 with its white border, at (x, y) with cell size c. */
function MarkerG({ bits, x = 0, y = 0, c = 1, border = true }: { bits: string; x?: number; y?: number; c?: number; border?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${c})`} shapeRendering="crispEdges">
      {border && <rect width={8} height={8} fill="#fff" />}
      <rect x={1} y={1} width={6} height={6} fill={INK} />
      {[...bits].map((b, d) => b === "1" ? <rect key={d} x={2 + (d % 4)} y={2 + Math.floor(d / 4)} width={1} height={1} fill="#fff" /> : null)}
    </g>
  );
}

/* ── Level 7: find the square ───────────────────────────── */
type Thing = { id: string; good: boolean; why: string; draw: ReactNode };
const THINGS: Thing[] = [
  { id: "ok", good: true, why: "Yes: a black square, white all round, and a pattern inside.",
    draw: <MarkerG bits={DICT_4X4[3]} c={6} /> },
  { id: "noborder", good: false, why: "No white border, so the black frame melts into the black plate.",
    draw: <g><rect x={-6} y={-6} width={60} height={60} fill={INK} /><MarkerG bits={DICT_4X4[9]} c={6} border={false} /></g> },
  { id: "blank", good: false, why: "A square, but nothing inside: no bits means no ID to read.",
    draw: <g><rect width={48} height={48} fill="#fff" /><rect x={6} y={6} width={36} height={36} fill={INK} /></g> },
  { id: "covered", good: false, why: "A sticker covers a corner, so the robot can't find all four corners.",
    draw: <g><MarkerG bits={DICT_4X4[5]} c={6} /><rect x={28} y={-4} width={24} height={22} rx={3} fill="#FFD43B" transform="rotate(12 40 7)" /></g> },
  { id: "tilted", good: true, why: "Yes: tilted is fine. The robot straightens it using its corners (next level).",
    draw: <g transform="translate(24 24) rotate(-18) skewX(10) translate(-24 -24)"><MarkerG bits={DICT_4X4[21]} c={6} /></g> },
  { id: "round", good: false, why: "Round, not square. The robot only looks for four-sided shapes.",
    draw: <g><circle cx={24} cy={24} r={24} fill="#fff" /><circle cx={24} cy={24} r={19} fill={INK} /><rect x={15} y={15} width={6} height={6} fill="#fff" /><rect x={27} y={21} width={6} height={12} fill="#fff" /></g> },
];

export function FindLevel({ level, sfx, onSolved, onNext }: LevelProps) {
  const [picked, setPicked] = useState<string[]>([]);
  const [last, setLast] = useState<Thing | null>(null);
  const [robot, setRobot] = useState(false);
  const found = picked.filter((id) => THINGS.find((t) => t.id === id)!.good).length;
  const solved = found === 2;
  useEffect(() => { if (solved) onSolved(); }, [solved, onSolved]);
  const tap = (t: Thing) => {
    setLast(t);
    if (picked.includes(t.id)) return;
    setPicked((p) => (p.includes(t.id) ? p : [...p, t.id]));
    sfx(t.good ? "ok" : "no");
  };
  return (
    <>
      <div className={`${s.stage} ${s.flatStage}`}>
        <div className={s.camera} data-robot={robot}>
          <span className={s.camLabel}>{robot ? "ROBOT VIEW · black & white only" : "CAMERA PICTURE"}</span>
          <div className={s.things}>
            {THINGS.map((t) => {
              const on = picked.includes(t.id);
              return (
                <button key={t.id} type="button" className={s.thing} data-state={on ? (t.good ? "good" : "bad") : undefined} onClick={() => tap(t)}
                  aria-label={`Object ${THINGS.indexOf(t) + 1}${on ? (t.good ? ": readable" : ": not readable") : ""}`}>
                  <svg viewBox="-8 -8 64 64" aria-hidden="true"><g className={s.thingArt}>{t.draw}</g></svg>
                  {on && <span className={s.thingMark}>{t.good ? "✓" : "✕"}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <p className={s.stageTip} aria-hidden="true">{solved ? "✓ Both markers found" : "Tap the ones a robot could read"}</p>
      </div>
      <Panel level={level} solved={solved} onNext={onNext}
        checks={[{ label: `Markers found: ${found} of 2`, ok: solved }]}
        extra={last && <p className={s.feedback} data-ok={last.good} aria-live="polite">{last.why}</p>}
        actions={<button type="button" className={s.act} aria-pressed={robot} onClick={() => { setRobot((r) => !r); sfx("tick"); }}>{robot ? "Normal view" : "Robot view"}</button>} />
    </>
  );
}

/* ── Level 8: flatten it ────────────────────────────────── */
const FLAT_ID = 21;
export function FlattenLevel({ level, settings, sfx, onSolved, onNext }: LevelProps) {
  const [k, setK] = useState(0); // 0 = tilted, 100 = flat
  const [read, setRead] = useState(false);
  const bits = DICT_4X4[FLAT_ID];
  const flat = k >= 96;
  useEffect(() => {
    if (!flat || read) return;
    const t = window.setTimeout(() => { setRead(true); sfx("ok"); onSolved(); }, settings.calm ? 0 : 1700);
    return () => window.clearTimeout(t);
  }, [flat, read, sfx, onSolved, settings.calm]);
  const e = 1 - k / 100;
  const tf = `rotateX(${52 * e}deg) rotateY(${-34 * e}deg) rotateZ(${14 * e}deg) scale(${0.82 + 0.18 * (1 - e)})`;
  return (
    <>
      <div className={`${s.stage} ${s.flatStage}`}>
        <div className={s.flattenBox}>
          <div className={s.tilt} style={{ transform: tf }}>
            <svg viewBox="0 0 8 8" aria-label={`A marker, ${flat ? "flat" : "tilted"}`} role="img"><MarkerG bits={bits} /></svg>
            {[0, 1, 2, 3].map((c) => <i key={c} className={s.corner} data-c={c} />)}
            {flat && (
              <div className={s.readGrid} aria-hidden="true">
                {[...bits].map((b, d) => <span key={d} style={{ "--d": d } as CSSProperties} data-b={b}>{b}</span>)}
              </div>
            )}
          </div>
        </div>
        <label className={s.slider}>
          <span>Tilted</span>
          <input type="range" min={0} max={100} value={k} onChange={(ev) => { const v = Number(ev.target.value); setK(v >= 96 ? 100 : v); }} aria-label="Straighten the marker" />
          <span>Flat</span>
        </label>
      </div>
      <Panel level={level} solved={read} onNext={onNext}
        checks={[
          { label: "1. Find the 4 corners", ok: true },
          { label: "2. Straighten it into a square", ok: flat },
          { label: "3. Read the middle of each square", ok: read },
          { label: `4. Look it up: ID ${FLAT_ID}`, ok: read },
        ]}
        extra={read && <div className={s.minis}><div className={s.mini} data-state="good"><MiniMarker bits={bits} label={`ID ${FLAT_ID}`} />ID {FLAT_ID}</div><p className={s.note}>{bits.match(/.{4}/g)?.join(" ")}</p></div>} />
    </>
  );
}

/* ── Level 10: big enough ───────────────────────────────── */
const FOCAL = 600, DIST = 3, NEED = 4; // camera focal length in pixels, metres away, pixels per square
export function SizeLevel({ level, sfx, onSolved, onNext, design }: LevelProps) {
  const [cm, setCm] = useState(6);
  const solvedRef = useRef(false);
  const px = (FOCAL * (cm / 100)) / DIST; // width of the black square in the camera picture
  const per = px / 6;
  const ok = per >= NEED;
  const canvas = useRef<HTMLCanvasElement>(null);
  const bits = design ?? DICT_4X4[7];
  useEffect(() => {
    const c = canvas.current; if (!c) return;
    // a camera never lines up with the squares: draw the marker sharp, slightly turned and off-grid, shrink it to the
    // pixels the camera would really get (averaging neighbours, like a sensor does), then blow it up without smoothing
    const big = c.getContext("2d"); if (!big) return;
    const W = c.width, view = 2.2; // the view shows 2.2 marker-widths of scene
    const sharp = document.createElement("canvas"); sharp.width = sharp.height = 480;
    const g = sharp.getContext("2d"); if (!g) return;
    g.fillStyle = "#c7cad6"; g.fillRect(0, 0, 480, 480);
    g.translate(240, 240); g.rotate(0.06);
    const side = 480 / view, u = side / 6; // black square = 6 squares
    g.fillStyle = "#fff"; g.fillRect(-4 * u, -4 * u, 8 * u, 8 * u);
    g.fillStyle = INK; g.fillRect(-3 * u, -3 * u, 6 * u, 6 * u);
    g.fillStyle = "#fff";
    [...bits].forEach((b, d) => { if (b === "1") g.fillRect((-2 + (d % 4)) * u, (-2 + Math.floor(d / 4)) * u, u, u); });
    const n = Math.max(3, Math.round(px * view)); // camera pixels across the view
    const small = document.createElement("canvas"); small.width = small.height = n;
    const sg = small.getContext("2d"); if (!sg) return;
    sg.imageSmoothingEnabled = true; sg.imageSmoothingQuality = "high";
    sg.drawImage(sharp, 0.37 * (480 / n), 0.21 * (480 / n), 480, 480, 0, 0, n, n);
    big.imageSmoothingEnabled = false;
    big.clearRect(0, 0, W, W);
    big.drawImage(small, 0, 0, W, W);
  }, [px, bits]);
  const solved = ok;
  useEffect(() => {
    if (ok && !solvedRef.current) { solvedRef.current = true; sfx("ok"); onSolved(); }
  }, [ok, sfx, onSolved]);
  return (
    <>
      <div className={`${s.stage} ${s.flatStage}`}>
        <div className={s.sizeScene}>
          <div className={s.sizeRow}>
            <span className={s.robotIcon} aria-hidden="true">▣</span>
            <span className={s.distLine}><b>{DIST} m</b></span>
            <span className={s.sizeMarker} style={{ width: `${Math.min(100, cm * 3.2)}px` }} aria-hidden="true"><MiniMarker bits={bits} /></span>
          </div>
          <div className={s.camView} data-ok={ok}>
            <span className={s.camLabel}>WHAT THE CAMERA SEES</span>
            <canvas ref={canvas} width={240} height={240} aria-label={`The marker as the camera sees it: ${Math.round(px)} pixels wide`} role="img" />
            <span className={s.camVerdict}>{ok ? "✓ Readable" : "✕ Too blurry to read"}</span>
          </div>
        </div>
        <label className={s.slider}>
          <span>Small</span>
          <input type="range" min={3} max={25} value={cm} onChange={(e) => { setCm(Number(e.target.value)); sfx("tick"); }} aria-label="Marker size in centimetres" />
          <span>Big</span>
        </label>
      </div>
      <Panel level={level} solved={solved} onNext={onNext}
        checks={[{ label: `Marker: ${cm} cm wide`, ok }, { label: `Camera sees ${Math.round(px)} pixels: ${per.toFixed(1)} per square`, ok }, { label: `Needs ${NEED} per square`, ok }]}
        extra={solved && <p className={s.note}>Try it: at 3 m, {Math.ceil((NEED * 6 * DIST * 100) / FOCAL)} cm is the smallest that works. Twice as far needs twice as big.</p>} />
    </>
  );
}

/* ── Level 11: a good spot ──────────────────────────────── */
type Spot = { id: string; x: number; y: number; good: boolean; name: string; why: string };
const SPOTS: Spot[] = [
  { id: "side", x: 232, y: 222, good: true, name: "Robot's flat side", why: "Flat, rigid and facing the camera." },
  { id: "wall", x: 82, y: 96, good: true, name: "Flat wall", why: "Flat, bright and easy to see." },
  { id: "wheel", x: 300, y: 252, good: false, name: "Wheel", why: "It spins, so the marker turns and blurs." },
  { id: "window", x: 300, y: 72, good: false, name: "Window", why: "Shiny glass reflects light and hides the squares." },
  { id: "under", x: 96, y: 226, good: false, name: "Under the table", why: "Too dark: the robot can't tell black from white." },
  { id: "bottle", x: 168, y: 150, good: false, name: "Bottle", why: "Curved, so the marker bends and the edges aren't straight." },
  { id: "cable", x: 190, y: 64, good: false, name: "Behind the cable", why: "The cable covers part of the marker." },
];
export function PlaceLevel({ level, sfx, onSolved, onNext }: LevelProps) {
  const [stuck, setStuck] = useState<string[]>([]);
  const [last, setLast] = useState<Spot | null>(null);
  const good = stuck.filter((id) => SPOTS.find((p) => p.id === id)!.good).length;
  const solved = good >= 2;
  useEffect(() => { if (solved) onSolved(); }, [solved, onSolved]);
  const tap = (p: Spot) => {
    setLast(p);
    if (stuck.includes(p.id)) return;
    setStuck((x) => (x.includes(p.id) ? x : [...x, p.id]));
    sfx(p.good ? "ok" : "no");
  };
  return (
    <>
      <div className={`${s.stage} ${s.flatStage}`}>
        <svg className={s.scene} viewBox="0 0 400 300" role="group" aria-label="A room with places to stick a marker">
          <g className={s.sceneArt} aria-hidden="true">
            <path d="M0 268H400" />
            <rect x={250} y={30} width={110} height={90} /><path d="M265 45l30 30M285 45l40 40M320 50l25 25" className={s.glare} />
            <path d="M150 14C170 74 210 34 230 104" />
            <rect x={30} y={160} width={130} height={108} className={s.shadow} />
            <rect x={20} y={150} width={150} height={10} /><path d="M35 160V268M155 160V268" />
            <path d="M158 150c0-20 4-30 10-34v-14h8v14c6 4 10 14 10 34" /><path d="M156 150h32" />
            <rect x={215} y={170} width={110} height={20} /><rect x={200} y={190} width={140} height={58} rx={8} />
            <circle cx={228} cy={252} r={14} /><circle cx={300} cy={252} r={14} /><path d="M300 238v28M286 252h28" />
          </g>
          <g className={s.sceneLabels} aria-hidden="true">
            <text x={305} y={136}>window</text><text x={232} y={116}>cable</text><text x={172} y={92}>bottle</text>
            <text x={95} y={144}>table</text><text x={270} y={206}>robot</text><text x={60} y={58}>wall</text>
          </g>
          {SPOTS.map((p) => {
            const on = stuck.includes(p.id);
            return (
              <g key={p.id} className={s.spot} data-state={on ? (p.good ? "good" : "bad") : undefined} transform={`translate(${p.x} ${p.y})`}>
                {on
                  ? <g className={s.stuck}><rect x={-13} y={-13} width={26} height={26} fill="#fff" /><g transform="translate(-11 -11) scale(2.75)"><rect x={0} y={0} width={8} height={8} fill="#fff" /><MarkerG bits={DICT_4X4[(SPOTS.indexOf(p) * 7) % 50]} border={false} /></g></g>
                  : <g><circle r={12} className={s.plus} /><path d="M-5 0H5M0 -5V5" /></g>}
                <circle r={18} className={s.spotHit} role="button" tabIndex={0} aria-label={`${p.name}${on ? (p.good ? ": good spot" : ": bad spot") : ""}`}
                  onClick={() => tap(p)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(p); } }} />
              </g>
            );
          })}
        </svg>
        <p className={s.stageTip} aria-hidden="true">{solved ? "✓ Two good spots" : "Tap a + to stick a marker"}</p>
      </div>
      <Panel level={level} solved={solved} onNext={onNext}
        checks={[{ label: `Good spots: ${Math.min(good, 2)} of 2`, ok: solved }]}
        extra={last && <p className={s.feedback} data-ok={last.good} aria-live="polite"><b>{last.name}.</b> {last.why}</p>} />
    </>
  );
}

/* ── Level 12: print it right ───────────────────────────── */
export function PrintLevel({ level, sfx, onSolved, onNext, design }: LevelProps) {
  const [mode, setMode] = useState<"fit" | "full" | null>(null);
  const [run, setRun] = useState(0);
  const solved = mode === "full";
  const bits = design ?? DICT_4X4[7];
  const id = lookup(bits).id;
  const mm = mode === "fit" ? 47 : 50;
  const pick = (m: "fit" | "full") => { setMode(m); setRun((r) => r + 1); sfx("whoosh"); window.setTimeout(() => { sfx(m === "full" ? "ok" : "no"); if (m === "full") onSolved(); }, 1100); };
  const download = () => {
    const svg = markerSvg(bits, `DICT_4X4_50 · ID ${id} · print at 100% · black square = 50 mm`);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    a.download = `aruco-4x4-id-${id}.svg`;
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  return (
    <>
      <div className={`${s.stage} ${s.flatStage}`}>
        <div className={s.printer}>
          <div className={s.slot} />
          {mode && (
            <div key={run} className={s.paper}>
              <div className={s.measure}>
                <div className={s.printed} style={{ width: `${(mm / 50) * 46}%` }}><MiniMarker bits={bits} margin={false} label={`Your marker, ID ${id}`} /></div>
                <div className={s.ruler}><div className={s.rulerTicks} /></div>
                <div className={s.bracket} data-ok={solved} style={{ width: `${(mm / 50) * 46}%` }}><span>{mm} mm</span></div>
              </div>
            </div>
          )}
          {!mode && <p className={s.printWait}>Choose a print setting →</p>}
        </div>
      </div>
      <Panel level={level} solved={solved} onNext={onNext} nextLabel="Finish"
        checks={[{ label: mode ? `Printed ${mm} mm wide` : "Not printed yet", ok: solved }, { label: "Needs exactly 50 mm", ok: solved }]}
        extra={
          <div className={s.choices}>
            <button type="button" className={s.choice} aria-pressed={mode === "fit"} onClick={() => pick("fit")}><b>Fit to page</b><span>The printer resizes it</span></button>
            <button type="button" className={s.choice} aria-pressed={mode === "full"} onClick={() => pick("full")}><b>Actual size (100%)</b><span>Prints the real size</span></button>
          </div>
        }
        actions={<button type="button" className={s.act} onClick={download} disabled={!solved}>Download ↓</button>} />
    </>
  );
}

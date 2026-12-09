"use client";
import { useEffect, useRef, useState } from "react";
import Room, { type RoomControls } from "./Room";
import { DICT_4X4, PHOTOS } from "./data";
import { makeBoard } from "./marker";
import s from "./game.module.css";

/* The room on autopilot: it flies from one DICT_4X4_50 marker to the next and scans each one. Paused while
 * off-screen; a single still marker for reduced or calm motion. Used behind the game menus and in the page hero. */
export function AutoRoom({ calm = false }: { calm?: boolean }) {
  const [id, setId] = useState(7);
  const room = useRef<RoomControls | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let reduce = calm;
    try { reduce = reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
    const first = window.setTimeout(() => room.current?.scan({ ok: true, label: "ID 7", sub: "DICT_4X4_50" }), 900);
    if (reduce) return () => window.clearTimeout(first);
    let visible = true, n = 7, timer = 0;
    const obs = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (wrap.current) obs.observe(wrap.current);
    const loop = () => {
      if (visible && !document.hidden) {
        n = (n * 7 + 11) % DICT_4X4.length;
        const next = n;
        room.current?.travel(() => {
          setId(next);
          window.setTimeout(() => room.current?.scan({ ok: true, label: `ID ${next}`, sub: "DICT_4X4_50" }), 700);
        });
      }
      timer = window.setTimeout(loop, 3600);
    };
    timer = window.setTimeout(loop, 3400);
    return () => { obs.disconnect(); window.clearTimeout(timer); window.clearTimeout(first); };
  }, [calm]);
  return (
    <div ref={wrap} aria-hidden="true">
      <Room board={makeBoard({ bits: DICT_4X4[id] })} controlsRef={room} interactive={false} label="" calm={calm} />
    </div>
  );
}

/* Hero: the autopilot room beside three of the SRC photos that inspired the game. */
export function HeroRoom() {
  const hero = [3, 7, 11].map((n) => PHOTOS[n - 1]);
  return (
    <div className={`${s.root} ${s.hero}`}>
      <div className={s.heroRoom}><AutoRoom /></div>
      <div className={s.heroSide}>
        {hero.map((p) => (
          <div key={p.n} className={s.heroPhoto}>
            <img src={`/case-studies/aruco-markers/${p.src}`} alt={`A marker at the Stanford Robotics Center (photo ${p.n})`} decoding="async" />
            <span>{p.markers.map((m) => `ID ${m.id}`).join(" · ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Anatomy: one marker, three layers. Pick a layer to light it up. */
const LAYERS = [
  { k: 0, name: "White margin", text: "A light border all round, at least one square wide. Without it a black square on a dark robot just disappears." },
  { k: 1, name: "Black frame", text: "One square thick, always black. The detector finds its four edges and four corners first, and uses them to work out distance and angle." },
  { k: 2, name: "Bits", text: "The squares inside, each black or white. They spell the marker's ID, and they must look different at every turn." },
];
export function Anatomy() {
  const [on, setOn] = useState<number | null>(null);
  const bits = DICT_4X4[7];
  const dim = (k: number) => (on === null || on === k ? 1 : 0.18);
  return (
    <div className={`${s.root} ${s.anatomy}`}>
      <svg viewBox="-1 -1 10 10" role="img" aria-label="An ArUco marker: a white margin, a black frame, and a 4 by 4 grid of bits" shapeRendering="crispEdges">
        <rect x={0} y={0} width={8} height={8} fill="#fff" opacity={dim(0)} />
        <rect x={1} y={1} width={6} height={6} fill="#0B0C1A" opacity={dim(1)} />
        <g opacity={dim(2)}>
          <rect x={2} y={2} width={4} height={4} fill="#0B0C1A" />
          {[...bits].map((b, d) => b === "1" ? <rect key={d} x={2 + (d % 4)} y={2 + Math.floor(d / 4)} width={1} height={1} fill="#fff" /> : null)}
        </g>
        {on === 2 && <rect x={2} y={2} width={4} height={4} fill="none" stroke="#3DF29B" strokeWidth={0.08} />}
        {on === 1 && <path d="M1 1H7V7H1Z" fill="none" stroke="#3DF29B" strokeWidth={0.08} />}
        {on === 0 && <rect x={0} y={0} width={8} height={8} fill="none" stroke="#3DF29B" strokeWidth={0.08} />}
      </svg>
      <div className={s.anatomyKeys}>
        {LAYERS.map((l) => (
          <button key={l.k} type="button" className={s.anatomyKey} aria-pressed={on === l.k}
            onMouseEnter={() => setOn(l.k)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(l.k)} onBlur={() => setOn(null)}
            onClick={() => setOn((o) => (o === l.k ? null : l.k))}>
            <i>{l.k + 1}</i>
            <span><b>{l.name}</b>{l.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

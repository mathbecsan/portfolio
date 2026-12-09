"use client";
import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import Room, { type RoomControls } from "./Room";
import { CHAPTERS, SMUDGE_ID, TARGET, TWINS, TWIN_GAP, type Check, type Level } from "./levels";
import { DICT_4X4 } from "./data";
import { bitsOf, codeInView, distance, lookup, makeBoard, rotations, type Board } from "./marker";
import { MiniMarker, type Sound } from "./bits";
import s from "./game.module.css";

export type Settings = { sound: boolean; hints: boolean; calm: boolean };
export type LevelProps = {
  level: Level;
  settings: Settings;
  sfx: (k: Sound) => void;
  onSolved: () => void;
  onNext: () => void;
  /** the marker designed in level 6, for printing in level 12 */
  design: string | null;
  setDesign: (bits: string) => void;
};

/* The right-hand panel every level shares: where you are, the goal, why it matters, then what you learned. */
export function Panel({ level, solved, checks, extra, actions, onNext, nextLabel }: {
  level: Level; solved: boolean; checks?: Check[]; extra?: ReactNode; actions?: ReactNode; onNext: () => void; nextLabel?: string;
}) {
  return (
    <div className={s.panel}>
      <div className={s.panelBody}>
        <p className={s.kicker}>Level {level.n} · {CHAPTERS[level.chapter].name}</p>
        <h3 className={s.title}>{level.title}</h3>
        <p className={s.goal}><span>Goal</span>{level.goal}</p>
        {solved
          ? <p className={s.lesson}><span>You learned</span>{level.lesson}</p>
          : <p className={s.body}>{level.why}</p>}
        {extra}
        {checks && checks.length > 0 && <ul className={s.checks}>{checks.map((c) => <li key={c.label} data-ok={c.ok}>{c.label}</li>)}</ul>}
      </div>
      <div className={s.actions}>
        {actions}
        <button type="button" className={`${s.act} ${solved ? `${s.primary} ${s.ready}` : s.skip}`} onClick={onNext}>
          {solved ? (nextLabel ?? "Next level") : "Skip"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

/* A level played on the marker board. */
export default function PaintLevel({ level, settings, sfx, onSolved, onNext, setDesign }: LevelProps) {
  const cfg = level.paint!;
  const [board, setBoard] = useState<Board>(cfg.start);
  const [mud, setMud] = useState<number[]>(cfg.smudge ?? []);
  const [peek, setPeek] = useState<number | null>(null);
  const boardRef = useRef(board);
  const history = useRef<{ b: Board; mud: number[] }[]>([]);
  const room = useRef<RoomControls | null>(null);
  const v = useMemo(() => cfg.judge(board), [cfg, board]);

  const commit = useCallback((nb: Board) => {
    const was = cfg.judge(boardRef.current).ok;
    boardRef.current = nb; setBoard(nb); setPeek(null);
    if (!was && cfg.judge(nb).ok) {
      room.current?.scan({ ok: true, ...cfg.winLabel(nb) });
      onSolved();
      if (level.key === "make") { const r = lookup(bitsOf(nb)); setDesign(codeInView(r.id, r.turn)); }
    }
  }, [cfg, onSolved, level.key, setDesign]);

  const paint = useCallback((i: number, white: boolean) => {
    const b = boardRef.current;
    if (b[i] === white) return;
    const nb = b.slice(); nb[i] = white;
    setMud((m) => m.filter((x) => x !== i));
    commit(nb);
  }, [commit]);

  const stroke = useCallback(() => { history.current.push({ b: boardRef.current, mud }); if (history.current.length > 60) history.current.shift(); }, [mud]);
  const undo = () => { const h = history.current.pop(); if (!h) return; setMud(h.mud); commit(h.b); sfx("tock"); };
  const reset = () => { history.current.push({ b: boardRef.current, mud }); setMud(cfg.smudge ?? []); commit(cfg.start()); };
  const hintOne = () => {
    const h = cfg.hints(boardRef.current);
    if (h.length) { setPeek(h[0]); sfx("tick"); }
    else room.current?.scan({ ok: false, label: v.hint || "Nothing to fix here", flag: v.flag });
  };
  const surprise = () => { stroke(); commit(makeBoard({ bits: DICT_4X4[Math.floor(Math.random() * DICT_4X4.length)] })); };

  const hints = v.ok ? [] : settings.hints ? cfg.hints(board) : peek !== null ? [peek] : [];
  const bits = bitsOf(board);

  let extra: ReactNode = null;
  if (level.key === "bits") extra = (
    <div className={s.minis}>
      <div className={s.mini} data-state={v.ok ? "good" : undefined}><MiniMarker bits={DICT_4X4[TARGET]} label={`Marker ID ${TARGET}`} />CARD · ID {TARGET}</div>
      <div className={s.mini}><MiniMarker bits={bits} label="Your marker" />YOURS</div>
      <p className={s.note}>white = 1 · black = 0<br />{bits.match(/.{4}/g)?.join(" ")}</p>
    </div>
  );
  if (level.key === "turn") {
    const r = rotations(bits);
    extra = (
      <div className={s.minis}>
        {r.map((x, k) => (
          <div key={k} className={s.mini} data-state={k === 0 ? undefined : x === r[0] ? "bad" : "good"}>
            <MiniMarker bits={x} label={`Turned ${k * 90} degrees`} />{k * 90}°{k > 0 && x === r[0] ? " SAME" : ""}
          </div>
        ))}
      </div>
    );
  }
  if (level.key === "twins") extra = (
    <div className={s.twins}>
      {TWINS.map((id) => {
        const d = distance(bits, DICT_4X4[id]).d;
        return (
          <div key={id} className={s.twin}>
            <div className={s.mini} data-state={d >= TWIN_GAP ? "good" : "bad"}><MiniMarker bits={DICT_4X4[id]} label={`Marker ID ${id}`} /></div>
            <div className={s.meter}>
              <span>ID {id} · {d} apart{d < TWIN_GAP ? " · too close" : ""}</span>
              <div className={s.meterBar}><span style={{ width: `${Math.min(100, (d / 8) * 100)}%`, background: d >= TWIN_GAP ? "var(--ok)" : "#fff" }} /><i style={{ left: `${(TWIN_GAP / 8) * 100}%` }} /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
  if (level.key === "make" || level.key === "smudge") {
    const r = lookup(bits);
    const target = level.key === "smudge" ? SMUDGE_ID : r.id;
    extra = (
      <div className={s.readout} data-ok={v.ok} aria-live="polite">
        <span>ROBOT CAMERA · DICT_4X4_50</span>
        <b>{v.ok ? `ID ${target}` : "No match"}</b>
        <span>{v.ok ? (r.d === 0 ? "Exact match." : "1 square off: the robot fixed it by itself.") : level.key === "smudge" ? "Too many wrong squares to fix." : `Yellow squares turn it into ID ${r.id}.`}</span>
      </div>
    );
  }
  if (level.key === "margin" || level.key === "frame") extra = <MiniLegend />;

  const actions = (
    <>
      <button type="button" className={s.act} onClick={undo} aria-label="Undo">↶ Undo</button>
      {level.key === "make"
        ? <button type="button" className={s.act} onClick={surprise}>Surprise me</button>
        : <button type="button" className={s.act} onClick={reset}>Reset</button>}
      <button type="button" className={s.act} onClick={hintOne} disabled={v.ok}>Hint</button>
    </>
  );

  return (
    <>
      <div className={s.stage}>
        <Room board={board} editable={cfg.editable} onPaint={paint} onStroke={stroke} controlsRef={room} onSound={sfx}
          hint={hints} smudge={mud} calm={settings.calm} arrive
          label={`Marker board, level ${level.n}. Arrow keys move, Enter flips a square.`} />
        <p className={s.stageTip} aria-hidden="true">{v.ok ? "✓ The robot can read it" : "Tap or drag to paint · yellow = change this"}</p>
      </div>
      <Panel level={level} solved={v.ok} checks={v.checks} extra={extra} actions={actions} onNext={onNext} />
    </>
  );
}

function MiniLegend() {
  return (
    <div className={s.legend} aria-hidden="true">
      <span><i data-k="0" />White border</span><span><i data-k="1" />Black frame</span><span><i data-k="2" />Bits</span>
    </div>
  );
}

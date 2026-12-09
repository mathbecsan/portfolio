"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { CHAPTERS, LEVELS } from "./levels";
import PaintLevel, { type LevelProps, type Settings } from "./PaintLevel";
import { FindLevel, FlattenLevel, PlaceLevel, PrintLevel, SizeLevel } from "./SpecialLevels";
import { AutoRoom } from "./Extras";
import { MiniMarker, play, type Sound } from "./bits";
import s from "./game.module.css";

/* Bit by Bit: a little game console. Title menu → Play / Levels / How to play / Settings, then 12 levels in 4
 * chapters (anatomy, data, algorithm, places) and a finish screen. The URL hash remembers the level (#level-3).
 * Progress and settings stay in this browser only. */

type Screen = "menu" | "levels" | "how" | "settings" | "play" | "end";
type Save = { done: number[]; settings: Settings; seenHow: boolean; design: string | null };
const STORE = "bitbybit:v2";
const DEFAULTS: Save = { done: [], settings: { sound: true, hints: true, calm: false }, seenHow: false, design: null };
const load = (): Save => {
  try { const v = JSON.parse(localStorage.getItem(STORE) || "null"); if (v && Array.isArray(v.done)) return { ...DEFAULTS, ...v, settings: { ...DEFAULTS.settings, ...v.settings } }; } catch {}
  return DEFAULTS;
};

const KINDS = { paint: PaintLevel, find: FindLevel, flatten: FlattenLevel, size: SizeLevel, place: PlaceLevel, print: PrintLevel } as const;
const SCREEN_NAMES: Record<Screen, string> = { menu: "", levels: "Levels", how: "How to play", settings: "Settings", play: "", end: "Well done" };

export default function MarkerGame() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [lv, setLv] = useState(0);
  const [save, setSave] = useState<Save>(DEFAULTS);
  const [confirmReset, setConfirmReset] = useState(false);
  const loaded = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { done, settings } = save;

  useEffect(() => {
    const t = window.setTimeout(() => {
      setSave(load()); loaded.current = true;
      const m = /^#level-(\d{1,2})$/.exec(window.location.hash);
      if (m && Number(m[1]) >= 1 && Number(m[1]) <= LEVELS.length) {
        setLv(Number(m[1]) - 1); setScreen("play");
        requestAnimationFrame(() => rootRef.current?.scrollIntoView({ block: "center" }));
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => { if (loaded.current) try { localStorage.setItem(STORE, JSON.stringify(save)); } catch {} }, [save]);

  const sfx = useCallback((k: Sound) => { if (settings.sound) play(k); }, [settings.sound]);
  const setHash = (h: string) => { try { history.replaceState(null, "", h); } catch {} };

  const go = (to: Screen) => { sfx("tick"); setScreen(to); setConfirmReset(false); setHash("#play"); };
  const startLevel = (n: number) => { sfx("whoosh"); setLv(n); setScreen("play"); setHash(`#level-${n + 1}`); };
  const open = LEVELS.findIndex((l) => !done.includes(l.n));
  const firstOpen = open === -1 ? 0 : open;
  const playNow = () => { if (!save.seenHow) { setSave((v) => ({ ...v, seenHow: true })); go("how"); } else startLevel(firstOpen); };
  const next = () => { if (lv === LEVELS.length - 1) go("end"); else startLevel(lv + 1); };
  const solved = useCallback((n: number) => setSave((v) => (v.done.includes(n) ? v : { ...v, done: [...v.done, n] })), []);
  const setDesign = useCallback((bits: string) => setSave((v) => ({ ...v, design: bits })), []);
  const setSetting = (k: keyof Settings) => { setSave((v) => ({ ...v, settings: { ...v.settings, [k]: !v.settings[k] } })); if (settings.sound) play("tick"); };

  const L = LEVELS[lv];
  const Kind = KINDS[L.kind];
  const onSolved = useCallback(() => solved(L.n), [solved, L.n]);
  const levelProps: LevelProps = { level: L, settings, sfx, onSolved, onNext: next, design: save.design, setDesign };

  return (
    <div ref={rootRef} className={`${s.root} ${s.game}`}>
      {/* the status line along the top, like a console's */}
      <div className={s.hud}>
        {screen === "menu"
          ? <div className={s.hudTitle}><b>Bit by Bit</b></div>
          : <button type="button" className={s.hudBtn} onClick={() => go("menu")}>☰ Menu</button>}
        {screen === "play" && <div className={s.hudTitle}><b>{String(L.n).padStart(2, "0")} · {L.title}</b></div>}
        {screen !== "play" && screen !== "menu" && <div className={s.hudTitle}><b>{SCREEN_NAMES[screen]}</b></div>}
        <div className={s.rail} aria-label={`${done.length} of ${LEVELS.length} levels done`}>
          {CHAPTERS.map((c, ci) => (
            <span key={c.name} className={s.railGroup}>
              {LEVELS.filter((l) => l.chapter === ci).map((l) => (
                <button key={l.key} type="button" className={s.railBit} data-done={done.includes(l.n)}
                  aria-current={screen === "play" && l.n === L.n ? "step" : undefined} aria-label={`Level ${l.n}: ${l.title}${done.includes(l.n) ? " (done)" : ""}`}
                  onClick={() => startLevel(l.n - 1)} />
              ))}
            </span>
          ))}
        </div>
        <button type="button" className={s.hudBtn} onClick={() => setSetting("sound")} aria-pressed={settings.sound} aria-label="Sound">{settings.sound ? "♪ on" : "♪ off"}</button>
      </div>

      <div className={s.screen}>
        {screen === "play"
          ? <Kind key={L.key} {...levelProps} />
          : <>
            <div className={s.stage}><AutoRoom calm={settings.calm} /></div>
            <div key={screen} className={s.panel}>
              {screen === "menu" && (
                <div className={`${s.panelBody} ${s.menu}`}>
                  <p className={s.kicker}>A game about robot markers</p>
                  <h3 className={s.bigTitle}>Bit<br />by Bit</h3>
                  <p className={s.body}>Robots find their way by reading little black and white squares called ArUco markers. Learn to design one a robot can read, in 12 short levels.</p>
                  <nav className={s.menuList} aria-label="Game menu">
                    <button type="button" className={`${s.menuBtn} ${s.menuMain}`} onClick={playNow}>
                      <span aria-hidden="true">▶</span>{done.length ? `Continue: level ${firstOpen + 1}` : "Play"}
                    </button>
                    <button type="button" className={s.menuBtn} onClick={() => go("levels")}><span aria-hidden="true">▦</span>Levels<small>{done.length}/{LEVELS.length}</small></button>
                    <button type="button" className={s.menuBtn} onClick={() => go("how")}><span aria-hidden="true">?</span>How to play</button>
                    <button type="button" className={s.menuBtn} onClick={() => go("settings")}><span aria-hidden="true">⚙</span>Settings</button>
                  </nav>
                </div>
              )}

              {screen === "levels" && (
                <div className={s.panelBody}>
                  <p className={s.kicker}>Pick any level. They build on each other.</p>
                  <div className={s.chapters}>
                    {CHAPTERS.map((c, ci) => (
                      <section key={c.name} className={s.chapter}>
                        <h4><span>{ci + 1}</span>{c.name}<small>{c.sub}</small></h4>
                        <div className={s.tiles}>
                          {LEVELS.filter((l) => l.chapter === ci).map((l) => (
                            <button key={l.key} type="button" className={s.tile} data-done={done.includes(l.n)} data-next={l.n === firstOpen + 1 && !done.includes(l.n)} onClick={() => startLevel(l.n - 1)}>
                              <b>{String(l.n).padStart(2, "0")}</b><span>{l.title}</span>{done.includes(l.n) && <i aria-label="done">✓</i>}
                            </button>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              )}

              {screen === "how" && (
                <div className={s.panelBody}>
                  <ol className={s.howList}>
                    <li><i className={s.howFlip} aria-hidden="true" /><div><b>Tap a square to flip it</b> between black and white. Drag to paint lots at once.</div></li>
                    <li><i className={s.howHint} aria-hidden="true" /><div><b>Yellow dashed squares are hints.</b> Change those to reach the goal. Turn them off in Settings for a challenge.</div></li>
                    <li><i className={s.howScan} aria-hidden="true" /><div><b>The robot checks it for you.</b> When it works, a green square is drawn round it. Press Next level.</div></li>
                    <li><i className={s.howUndo} aria-hidden="true" /><div><b>Stuck?</b> Use Undo, Hint or Reset, or Skip. You can come back to any level.</div></li>
                  </ol>
                  <p className={s.note}>Some levels aren&apos;t painting: you&apos;ll tap things, drag a slider or pick a print setting. Keyboard: arrow keys move, Enter flips.</p>
                  <div className={s.howBtns}>
                    <button type="button" className={`${s.menuBtn} ${s.menuMain}`} onClick={() => startLevel(firstOpen)}><span aria-hidden="true">▶</span>Start playing</button>
                  </div>
                </div>
              )}

              {screen === "settings" && (
                <div className={s.panelBody}>
                  <div className={s.toggles}>
                    <Toggle on={settings.sound} onClick={() => setSetting("sound")} name="Sound" desc="Little clicks and chimes." />
                    <Toggle on={settings.hints} onClick={() => setSetting("hints")} name="Always show hints" desc="Yellow squares show what to change. Off: press Hint when you need one." />
                    <Toggle on={settings.calm} onClick={() => setSetting("calm")} name="Calm motion" desc="No flying down the corridor between levels." />
                  </div>
                  <button type="button" className={s.danger} onClick={() => {
                    if (!confirmReset) { setConfirmReset(true); return; }
                    setSave((v) => ({ ...DEFAULTS, settings: v.settings })); setConfirmReset(false);
                  }}>{confirmReset ? "Tap again to erase all progress" : `Reset progress (${done.length} done)`}</button>
                </div>
              )}

              {screen === "end" && (
                <div className={s.panelBody}>
                  <p className={s.kicker}>{done.length} of {LEVELS.length} levels done</p>
                  <h3 className={s.title}>You can design a robot marker</h3>
                  <div className={s.recap}>
                    {save.design && <div className={s.mini} data-state="good"><MiniMarker bits={save.design} label="Your marker" />YOURS</div>}
                    <ul className={s.checks}>
                      {LEVELS.map((l) => <li key={l.key} data-ok={done.includes(l.n)}>{l.lesson.split(/(?<=\.)\s/)[0]}</li>)}
                    </ul>
                  </div>
                  <div className={s.howBtns}>
                    <button type="button" className={s.menuBtn} onClick={() => go("levels")}><span aria-hidden="true">▦</span>Levels</button>
                    <button type="button" className={s.menuBtn} onClick={() => go("menu")}><span aria-hidden="true">☰</span>Menu</button>
                  </div>
                </div>
              )}
            </div>
          </>}
      </div>
    </div>
  );
}

function Toggle({ on, onClick, name, desc }: { on: boolean; onClick: () => void; name: string; desc: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={s.toggle} onClick={onClick}>
      <span className={s.switch} data-on={on}><i /></span>
      <span><b>{name}</b><small>{desc}</small></span>
    </button>
  );
}

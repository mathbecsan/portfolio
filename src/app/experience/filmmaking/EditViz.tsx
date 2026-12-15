import type { CSSProperties } from "react";
import { CUTS, FPS, SCORE } from "./editData";
import type { PlannedShot, Scene } from "./films";
import { LoopVideo } from "./FilmMedia";
import styles from "./film.module.css";

/* ── "In the edit" visuals ──────────────────────────────────────────────
 * CutTimelines + ScoreWaves (Overthinking) are drawn from editData.ts, which was read out of the
 * DaVinci Resolve project; SceneMap, TitleDesign and ShotList (Playback) use frames from the final export. */

const tc = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
const REPEAT: Record<string, string> = { C0053: "var(--bauhaus-yellow)", C0068: "var(--bauhaus-red)" };

/** The four Overthinking timelines on one time scale: one block per shot. */
export function CutTimelines() {
  const maxFrames = Math.max(...CUTS.map((c) => Math.max(...c.clips.map(([s, d]) => s + d))));
  const total = maxFrames / FPS;
  const ticks = Array.from({ length: Math.floor(total / 30) + 1 }, (_, i) => i * 30);
  const v7 = SCORE.find((s) => s.id === "v7")!;
  return (
    <div className={styles.cuts}>
      <ul className={styles.cutsLegend} aria-label="Legend">
        <li><i style={{ background: REPEAT.C0068 }} />Clip C0068, used 5 times</li>
        <li><i style={{ background: REPEAT.C0053 }} />Clip C0053, used 3 times</li>
        <li><i style={{ background: "rgba(240,237,230,0.55)" }} />Every other shot</li>
        <li><i style={{ background: "var(--bauhaus-blue)" }} />End credits</li>
        <li><i className={styles.tick} />Fade or dissolve</li>
      </ul>

      {CUTS.map((cut, ci) => {
        const end = Math.max(...cut.clips.map(([s, d]) => s + d));
        const shots = cut.clips.filter(([, , n]) => n !== "credits").length;
        const last = ci === CUTS.length - 1;
        return (
          <div key={cut.name} className={styles.cutRow}>
            <div className={styles.cutHead}>
              <strong>{cut.label}</strong>
              <span>{shots} shots · {tc(end / FPS)}</span>
              <small>{cut.name}</small>
            </div>
            <div className={styles.cutBody}>
              <svg className={styles.cutTrack} viewBox={`0 0 ${maxFrames} 40`} preserveAspectRatio="none" role="img"
                aria-label={`${cut.label}: ${shots} shots, ${tc(end / FPS)}`}>
                <rect x="0" y="8" width={maxFrames} height="28" fill="rgba(240,237,230,0.06)" />
                {cut.clips.map(([s, d, n], k) => (
                  <rect key={k} x={s + 3} y="8" width={Math.max(d - 6, 2)} height="28"
                    fill={n === "credits" ? "var(--bauhaus-blue)" : REPEAT[n] ?? (k % 2 ? "rgba(240,237,230,0.48)" : "rgba(240,237,230,0.62)")}>
                    <title>{`${n === "credits" ? "End credits" : n} · ${tc(s / FPS)}–${tc((s + d) / FPS)}`}</title>
                  </rect>
                ))}
                {cut.transitions.map(([s], k) => <rect key={`t${k}`} x={s - 6} y="0" width="12" height="6" fill="var(--bauhaus-yellow)" />)}
              </svg>
              {last && (
                <svg className={styles.scoreTrack} viewBox={`0 0 ${maxFrames} 30`} preserveAspectRatio="none" role="img" aria-label="Score track under the final cut">
                  {v7.env.map((e, k) => {
                    const h = Math.max(e * 26, 1);
                    return <rect key={k} x={k * FPS + 2} y={15 - h / 2} width={FPS - 4} height={h} fill="rgba(240,237,230,0.4)" />;
                  })}
                </svg>
              )}
              <p className={styles.cutNote}>
                <span className={styles.cutSound}>{cut.sound === "score" ? "Score" : "Set sound"}</span>{cut.note}
              </p>
            </div>
          </div>
        );
      })}

      <div className={styles.cutAxis} aria-hidden="true">
        <span />
        <div>
          {ticks.map((t) => <span key={t} style={{ left: `${(t / total) * 100}%` }}>{tc(t)}</span>)}
        </div>
      </div>
    </div>
  );
}

/** Each exported version of the Overthinking score, as one loudness bar per second. */
export function ScoreWaves() {
  const longest = Math.max(...SCORE.map((s) => s.seconds));
  return (
    <ol className={styles.waves}>
      {SCORE.map((s, i) => (
        <li key={s.id}>
          <div className={styles.waveHead}>
            <span className={styles.waveNum}>{String(i + 1).padStart(2, "0")}</span>
            <strong>{s.label}</strong>
            <span>{tc(s.seconds)}</span>
          </div>
          <svg viewBox={`0 0 ${longest} 40`} preserveAspectRatio="none" role="img" aria-label={`${s.label}, ${tc(s.seconds)} long`}>
            {s.env.map((e, k) => {
              const h = Math.max(e * 38, 1);
              return <rect key={k} x={k + 0.15} y={20 - h / 2} width="0.7" height={h}
                fill={i === SCORE.length - 1 ? "var(--bauhaus-yellow)" : "rgba(240,237,230,0.55)"} />;
            })}
          </svg>
        </li>
      ))}
    </ol>
  );
}

const SCENE_COLORS = ["var(--bauhaus-red)", "var(--bauhaus-yellow)", "var(--bauhaus-blue)", "var(--cream)", "var(--bauhaus-red)", "var(--bauhaus-yellow)"];

/** Playback's six movements: a proportional bar, then one frame per movement. */
export function SceneMap({ scenes }: { scenes: Scene[] }) {
  const total = scenes.reduce((a, s) => a + s.seconds, 0);
  return (
    <div className={styles.scenes}>
      <ol className={styles.sceneBar} aria-label={`Scene map, ${tc(total)} in total`}>
        {scenes.map((s, i) => (
          <li key={s.title} style={{ flexGrow: s.seconds, "--c": SCENE_COLORS[i] } as CSSProperties}>
            <span>{s.start}</span>
          </li>
        ))}
      </ol>
      <ol className={styles.sceneGrid}>
        {scenes.map((s, i) => (
          <li key={s.title} style={{ "--c": SCENE_COLORS[i] } as CSSProperties}>
            <figure>
              <img src={s.frame} alt={`${s.title}: ${s.line}`} loading="lazy" decoding="async" />
              <figcaption>
                <span className={styles.sceneTc}>{String(i + 1).padStart(2, "0")} · {s.start}</span>
                <strong>{s.title}</strong>
                <span>{s.line}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The animated Playback title card, looping, beside a note about how it changed. */
export function TitleDesign({ src, poster }: { src: string; poster: string }) {
  return (
    <div className={styles.titleDesign}>
      <div className={styles.titleMedia}><LoopVideo src={src} poster={poster} alt="The Playback title card glowing on and flickering" /></div>
      <div>
        <h3 className={styles.h3}>The title card</h3>
        <p className={styles.p}>
          The shot list planned the title as white letters on black. In the edit it grew into warm letters that
          glow up and flicker beside a red record light, on a film-frame border: the film&rsquo;s name, as a
          recording coming back on.
        </p>
      </div>
    </div>
  );
}

/** Shot-list rows next to the frames they became. */
export function ShotList({ shots }: { shots: PlannedShot[] }) {
  return (
    <ol className={styles.shotList}>
      {shots.map((s) => (
        <li key={s.shot}>
          <figure>
            <img src={s.frame} alt={s.result} loading="lazy" decoding="async" />
            <figcaption>
              <span className={styles.slip}><b>{s.shot}</b><i>{s.size}</i>{s.planned}</span>
              <span>{s.result}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useState } from "react";
import ReachyBot, { type Gesture } from "./ReachyBot";

/* Try the gesture vocabulary. Each reply from our agent starts with one tag; the voice acts it out and the robot
 * plays the matching gesture. Pick a tag to see the pose on a drawn Reachy, with a line from the sessions where it fits.
 * The heartbeat tag takes a pulse: drag it and the antennas twitch on each beat. */
export type BodyTag = { tag: string; gesture: Gesture; d: string; c: string; say?: string; who?: string };

export default function GestureDemo({ tags }: { tags: BodyTag[] }) {
  const [k, setK] = useState(0);
  const [bpm, setBpm] = useState(72);
  const cur = tags[k];

  return (
    <div className="gd" style={{ ["--c" as string]: cur.c }}>
      <div className="gd__stage">
        <div className="gd__bot"><ReachyBot gesture={cur.gesture} bpm={bpm} title={`Drawing of Reachy Mini performing ${cur.tag}`} /></div>
        <div className="gd__reply" aria-live="polite">
          <code>{cur.tag.startsWith("[") ? cur.tag : `(${cur.tag})`}</code>
          {cur.say && <p>“{cur.say}”{cur.who && <small>{cur.who}</small>}</p>}
        </div>
        {cur.gesture === "heartbeat" && (
          <label className="gd__bpm">
            <span>Pulse <b>{bpm}</b> bpm</span>
            <input type="range" min={50} max={130} step={1} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
          </label>
        )}
      </div>
      <div className="gd__pick">
        <div className="gd__tags" role="group" aria-label="Choose a gesture tag">
          {tags.map((t, i) => (
            <button key={t.tag} type="button" aria-pressed={i === k} onClick={() => setK(i)} style={{ ["--c" as string]: t.c }}>
              <code>{t.tag}</code>
            </button>
          ))}
        </div>
        <p className="gd__d">{cur.d}</p>
      </div>
      <style>{`
        .gd { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(18px, 3vw, 40px); align-items: center;
          padding: clamp(18px, 2.6vw, 32px); border: 2px solid rgba(240,237,230,0.22); background: #15161A; }
        @media (max-width: 820px) { .gd { grid-template-columns: 1fr; } }
        .gd__stage { position: relative; display: grid; justify-items: center; gap: 14px; padding: 18px 12px 16px; background: #F0EDE6; border: 3px solid #0D0D0D;
          box-shadow: 8px 8px 0 var(--c); transition: box-shadow 0.25s; }
        .gd__bot { width: min(230px, 70%); }
        .gd__reply { justify-self: stretch; display: grid; align-content: start; gap: 6px; text-align: center; color: #1F2937; min-height: 64px; }
        .gd__reply code { justify-self: center; padding: 3px 8px; background: #1F2937; color: var(--bauhaus-yellow, #FBBF24); font: 700 13px var(--font-geist-mono), monospace; }
        .gd__reply p { margin: 0; font-family: var(--font-body); font-size: 16px; line-height: 1.4; font-weight: 600; }
        .gd__reply small { display: block; margin-top: 2px; font: 500 11px var(--font-geist-mono), monospace; opacity: 0.6; }
        .gd__bpm { justify-self: stretch; display: grid; gap: 4px; color: #1F2937; font: 700 12px var(--font-geist-mono), monospace; }
        .gd__bpm input { width: 100%; accent-color: var(--bauhaus-red, #E63329); height: 28px; }
        .gd__bpm input:focus-visible { outline: 3px solid var(--bauhaus-blue, #3B82F6); outline-offset: 2px; }
        .gd__tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .gd__tags button { min-height: 44px; padding: 0 14px; cursor: pointer; background: transparent; color: #F0EDE6; border: 2px solid rgba(240,237,230,0.35);
          border-bottom: 5px solid var(--c); transition: background 0.15s, color 0.15s, transform 0.12s, border-color 0.15s; }
        .gd__tags code { font: 700 14px var(--font-geist-mono), monospace; }
        .gd__tags button:hover { border-color: #F0EDE6; border-bottom-color: var(--c); transform: translateY(-2px); }
        .gd__tags button:active { transform: translateY(1px); }
        .gd__tags button[aria-pressed="true"] { background: #F0EDE6; color: #1F2937; border-color: #F0EDE6; border-bottom-color: var(--c); }
        .gd__tags button:focus-visible { outline: 3px solid var(--bauhaus-yellow, #FBBF24); outline-offset: 2px; }
        .gd__d { margin: 18px 0 0; max-width: 46ch; font-family: var(--font-body); font-size: clamp(17px, 1.6vw, 20px); line-height: 1.55; color: rgba(240,237,230,0.9); }
        @media (prefers-reduced-motion: reduce) { .gd__stage, .gd__tags button { transition: none; } }
      `}</style>
    </div>
  );
}

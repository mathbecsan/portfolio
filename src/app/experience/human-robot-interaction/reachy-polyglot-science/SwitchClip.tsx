"use client";

import { useEffect, useRef, useState } from "react";

/* The opening clip: a participant asks in Spanish, Reachy answers in English, then switches when asked.
 * It starts muted (browsers only allow that) with the transcript on the picture, each line tagged with its language,
 * so it reads without sound. A strip under it shows the language of every line, so the switch is visible at a glance. */
export type SwitchLine = { t: number; who: "P" | "R"; text: string; en?: string; lang: string };

export default function SwitchClip({ src, poster, lines, label }: { src: string; poster: string; lines: SwitchLine[]; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(20);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);
  const user = useRef(false);

  useEffect(() => {
    const v = ref.current; if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => { setPaused(v.paused); setMuted(v.muted); };
    const meta = () => { if (isFinite(v.duration)) setDur(v.duration); };
    v.addEventListener("play", sync); v.addEventListener("pause", sync); v.addEventListener("volumechange", sync); v.addEventListener("loadedmetadata", meta);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { v.pause(); return; }
      if (!user.current && !reduce) v.play().catch(() => {});
    }, { threshold: 0.3 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("play", sync); v.removeEventListener("pause", sync); v.removeEventListener("volumechange", sync); v.removeEventListener("loadedmetadata", meta); };
  }, []);

  const act = (fn: (v: HTMLVideoElement) => void) => { const v = ref.current; if (!v) return; user.current = true; fn(v); };
  const togglePlay = () => act((v) => { if (v.paused) void v.play().catch(() => {}); else v.pause(); });
  const sound = () => act((v) => { v.muted = !v.muted; if (!v.muted) { v.volume = 1; if (v.paused) void v.play().catch(() => {}); } });
  const jump = (s: number) => act((v) => { v.currentTime = s; void v.play().catch(() => {}); });

  const i = lines.reduce((a, l, k) => (l.t <= t + 0.15 ? k : a), 0);
  const line = lines[i];
  const pct = (s: number) => `${Math.min(100, (s / dur) * 100).toFixed(2)}%`;

  return (
    <div className="sc">
      <div className="sc__stage">
        <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onClick={togglePlay} />
        <p className={`sc__cap is-${line.who}`}>
          <span className="sc__who">{line.who === "R" ? "Reachy" : "Participant"}<i>{line.lang}</i></span>
          <span className="sc__text">{line.text}{line.en && <em>{line.en}</em>}</span>
        </p>
        <div className="sc__btns">
          <button type="button" onClick={togglePlay} aria-label={paused ? "Play clip" : "Pause clip"}><span aria-hidden="true">{paused ? "▶" : "❚❚"}</span></button>
          <button type="button" className="sc__sound" onClick={sound} aria-pressed={!muted}>{muted ? "🔊 Sound on" : "🔇 Mute"}</button>
        </div>
      </div>
      <ol className="sc__strip" aria-label="Language of each line; press one to jump there">
        {lines.map((l, k) => (
          <li key={k} style={{ left: pct(l.t), width: pct((lines[k + 1]?.t ?? dur) - l.t) }}>
            <button type="button" className={`is-${l.who}${k === i ? " is-on" : ""}`} onClick={() => jump(l.t)}
              aria-label={`${l.who === "R" ? "Reachy" : "Participant"}, ${l.lang}: ${l.text}`}>
              {l.lang}
            </button>
          </li>
        ))}
        <span className="sc__head" style={{ left: pct(t) }} aria-hidden="true" />
      </ol>
      <style>{`
        .sc__stage { position: relative; background: #000; border: 3px solid var(--cream, #F0EDE6); box-shadow: 10px 10px 0 var(--bauhaus-red, #E63329); overflow: hidden; }
        .sc__stage video { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; cursor: pointer; }
        .sc__cap { position: absolute; left: 14px; right: 14px; bottom: 14px; margin: 0; max-width: 62ch; display: grid; gap: 4px; padding: 12px 16px 14px;
          background: rgba(13,13,13,0.84); color: #F0EDE6; border-left: 5px solid var(--bauhaus-red, #E63329); }
        .sc__cap.is-R { border-left-color: var(--bauhaus-blue, #3B82F6); }
        .sc__who { display: flex; gap: 8px; align-items: center; font: 800 11px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(240,237,230,0.75); }
        .sc__who i { font-style: normal; padding: 2px 6px; background: var(--bauhaus-yellow, #FBBF24); color: #1F2937; letter-spacing: 0.08em; }
        .sc__text { font-family: var(--font-body); font-size: clamp(15px, 1.5vw, 19px); line-height: 1.4; font-weight: 600; }
        .sc__text em { display: block; margin-top: 2px; font-style: normal; font-weight: 500; font-size: 0.82em; color: rgba(240,237,230,0.65); }
        .sc__btns { position: absolute; top: 12px; right: 12px; display: flex; gap: 8px; }
        .sc__btns button { height: 40px; min-width: 40px; padding: 0 12px; display: grid; place-items: center; cursor: pointer; font: 800 13px var(--font-body);
          background: #FFFDF7; color: #1F2937; border: 2px solid #1F2937; box-shadow: 3px 3px 0 #1F2937; transition: transform 0.12s, box-shadow 0.12s, background 0.15s; }
        .sc__btns .sc__sound { background: var(--bauhaus-yellow, #FBBF24); }
        .sc__btns button:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 #1F2937; }
        .sc__btns button:active { transform: translate(1px, 1px); box-shadow: 0 0 0 #1F2937; }
        .sc__btns button:focus-visible, .sc__strip button:focus-visible { outline: 3px solid var(--bauhaus-yellow, #FBBF24); outline-offset: 2px; }
        .sc__strip { position: relative; list-style: none; margin: 14px 0 0; padding: 0; height: 40px; border: 2px solid rgba(240,237,230,0.3); }
        .sc__strip li { position: absolute; top: 0; bottom: 0; }
        .sc__strip button { width: 100%; height: 100%; padding: 0 6px; cursor: pointer; text-align: left; overflow: hidden; white-space: nowrap;
          font: 700 11px var(--font-geist-mono), monospace; letter-spacing: 0.08em; color: rgba(240,237,230,0.8); border: 0; border-right: 1px solid rgba(240,237,230,0.25);
          background: rgba(230,51,41,0.22); transition: background 0.15s; }
        .sc__strip button.is-R { background: rgba(59,130,246,0.25); }
        .sc__strip button:hover { background: rgba(251,191,36,0.4); color: #fff; }
        .sc__strip button.is-on { background: var(--bauhaus-yellow, #FBBF24); color: #1F2937; }
        .sc__head { position: absolute; top: -6px; bottom: -6px; width: 3px; margin-left: -1px; background: #fff; pointer-events: none; }
        @media (max-width: 640px) { .sc__cap { position: static; max-width: none; border-left-width: 4px; } .sc__btns button { height: 36px; } }
        @media (prefers-reduced-motion: reduce) { .sc__btns button, .sc__strip button { transition: none; } }
      `}</style>
    </div>
  );
}

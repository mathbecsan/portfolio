"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

/* One picture-locked clip, four soundtracks.
 * The <video> is always muted and acts as the clock. All four tracks are decoded with Web Audio and
 * started together at the video's current time; switching only crossfades their gains, so the
 * picture never jumps and play/pause state is kept. Seeking restarts the sources at the new time,
 * and a drift check re-aligns them if the video stalls. Sound starts only after a click.
 * Fallback (no Web Audio, or every track failed): four matched cuts with the sound baked in,
 * swapped at the same timestamp. */

export type Cue = { start: number; end: number; text: string };
export type Track = {
  id: string; label: string; mood: string; color: string;
  src: string; cut: string; cues: Cue[];
};

const READINGS = ["Help me", "Keep me company", "Play with me", "Catch me"] as const;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type Engine = {
  ctx: AudioContext; master: GainNode;
  gains: Record<string, GainNode>; buffers: Record<string, AudioBuffer>;
  sources: AudioBufferSourceNode[]; startedAt: number; offset: number;
};

export default function SoundtrackSwitcher({ picture, poster, duration, tracks }: {
  picture: string; poster: string; duration: number; tracks: Track[];
}) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fallbackVideo = useRef<HTMLVideoElement>(null);
  const engine = useRef<Engine | null>(null);
  const loading = useRef<Promise<void> | null>(null);
  const [active, setActive] = useState(tracks[0].id);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [captions, setCaptions] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const activeRef = useRef(active);
  useEffect(() => { activeRef.current = active; }, [active]);

  const track = tracks.find((t) => t.id === active) ?? tracks[0];
  const cue = track.cues.find((c) => time >= c.start && time < c.end);

  /* ── Web Audio engine ─────────────────────────────────────────── */
  const stopSources = useCallback(() => {
    const e = engine.current; if (!e) return;
    e.sources.forEach((s) => { try { s.stop(); } catch { /* already stopped */ } });
    e.sources = [];
  }, []);
  const startSources = useCallback((at: number) => {
    const e = engine.current; if (!e) return;
    stopSources();
    const when = e.ctx.currentTime + 0.03;
    for (const t of tracks) {
      const b = e.buffers[t.id]; if (!b) continue;
      const s = e.ctx.createBufferSource(); s.buffer = b; s.connect(e.gains[t.id]);
      s.start(when, Math.min(at, b.duration - 0.01)); e.sources.push(s);
    }
    e.startedAt = when; e.offset = at;
  }, [tracks, stopSources]);
  const setGains = (id: string, ramp = 0.08) => {
    const e = engine.current; if (!e) return;
    const now = e.ctx.currentTime;
    for (const t of tracks) {
      const g = e.gains[t.id].gain; g.cancelScheduledValues(now); g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(t.id === id ? 1 : 0, now + ramp);
    }
  };

  /* Must run synchronously inside the click: creating + resuming the context in the gesture is what
   * unlocks audio on Safari/iOS. Only the downloads happen after that. */
  const ensureEngine = useCallback((): Promise<void> => {
    if (engine.current) { engine.current.ctx.resume().catch(() => {}); return Promise.resolve(); }
    if (loading.current) return loading.current;
    const AC = typeof window !== "undefined" ? (window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
    if (!AC) { setStatus("fallback"); return Promise.resolve(); }
    setStatus("loading");
    const ctx = new AC(); ctx.resume().catch(() => {});
    loading.current = (async () => {
      const master = ctx.createGain(); master.connect(ctx.destination);
      const gains: Record<string, GainNode> = {}; const buffers: Record<string, AudioBuffer> = {};
      const results = await Promise.allSettled(tracks.map(async (t) => {
        const g = ctx.createGain(); g.gain.value = t.id === activeRef.current ? 1 : 0; g.connect(master); gains[t.id] = g;
        const res = await fetch(t.src); if (!res.ok) throw new Error(String(res.status));
        buffers[t.id] = await ctx.decodeAudioData(await res.arrayBuffer());
      }));
      const bad: Record<string, boolean> = {};
      results.forEach((r, i) => { if (r.status === "rejected") bad[tracks[i].id] = true; });
      setFailed(bad);
      if (Object.keys(bad).length === tracks.length) { ctx.close(); setStatus("fallback"); return; }
      engine.current = { ctx, master, gains, buffers, sources: [], startedAt: 0, offset: 0 };
      setStatus("ready");
    })();
    return loading.current;
  }, [tracks]);

  useEffect(() => {
    const e = engine.current; if (!e) return;
    e.master.gain.setTargetAtTime(muted ? 0 : volume, e.ctx.currentTime, 0.02);
  }, [muted, volume, status]);

  // Drift check while playing: re-align audio to the picture if they slip apart.
  useEffect(() => {
    if (!playing || status !== "ready") return;
    const id = window.setInterval(() => {
      const e = engine.current, v = video.current; if (!e || !v || v.paused) return;
      const audioPos = e.offset + (e.ctx.currentTime - e.startedAt - (e.ctx.baseLatency || 0));
      const drift = audioPos - v.currentTime;
      if (root.current) root.current.dataset.drift = drift.toFixed(3); // measured audio−picture offset, for debugging
      if (Math.abs(drift) > 0.12) startSources(v.currentTime);
    }, 500);
    return () => window.clearInterval(id);
  }, [playing, status, startSources]);

  useEffect(() => () => { stopSources(); engine.current?.ctx.close(); }, [stopSources]);

  /* ── Controls ─────────────────────────────────────────────────── */
  const play = async () => {
    await ensureEngine();
    if (!engine.current) return; // fell back to matched cuts; that player has its own controls
    const v = video.current; if (!v) return;
    if (v.ended || v.currentTime >= duration - 0.05) v.currentTime = 0;
    setGains(activeRef.current, 0.01);
    await v.play().catch(() => {});
    startSources(v.currentTime);
    setPlaying(true);
  };
  const pause = () => {
    if (status === "fallback") { fallbackVideo.current?.pause(); return; }
    video.current?.pause(); stopSources(); setPlaying(false);
  };
  const seek = (to: number) => {
    const t = Math.max(0, Math.min(duration, to)); setTime(t);
    if (status === "fallback") { if (fallbackVideo.current) fallbackVideo.current.currentTime = t; return; }
    const v = video.current; if (!v) return;
    v.currentTime = t;
    if (playing) startSources(t);
  };
  const replay = () => { seek(0); if (!playing) play(); };
  const choose = async (id: string) => {
    if (failed[id]) return;
    setActive(id);
    if (status === "fallback") {
      const fv = fallbackVideo.current; if (!fv) return;
      const t = fv.currentTime, wasPlaying = !fv.paused;
      const nt = tracks.find((x) => x.id === id)!;
      fv.src = nt.cut; fv.currentTime = t; if (wasPlaying) fv.play().catch(() => {});
      return;
    }
    await ensureEngine();
    setGains(id);
  };
  const onRadioKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tracks.findIndex((t) => t.id === active);
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    let j = i; do { j = (j + step + tracks.length) % tracks.length; } while (failed[tracks[j].id] && j !== i);
    choose(tracks[j].id);
    (e.currentTarget.querySelectorAll("button")[j] as HTMLButtonElement)?.focus();
  };

  const fallback = status === "fallback";
  return (
    <div className="ss" ref={root} style={{ "--c": track.color } as CSSProperties}>
      <style>{SS_CSS}</style>
      <div className="ss__stage">
        <div className="ss__frame">
          {fallback ? (
            <video ref={fallbackVideo} key="fallback" src={track.cut} poster={poster} playsInline controls preload="metadata"
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} aria-label={`The locked clip with the ${track.label} soundtrack`} />
          ) : (
            <video ref={video} src={picture} poster={poster} muted playsInline preload="metadata"
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onEnded={() => { stopSources(); setPlaying(false); }}
              onClick={() => (playing ? pause() : play())}
              aria-label="Me walking back down a long hallway toward the camera, with Gita following behind me" />
          )}
          {captions && cue && <p className="ss__cap" aria-hidden="true">{cue.text}</p>}
          <span className="ss__badge" aria-hidden="true">{track.label}</span>
        </div>
      </div>

      <div className="ss__panel">
        <p className="ss__prompt">Play the clip. Switch the soundtrack. <b>What does Gita seem to want?</b></p>

        <div className="ss__tracks" role="radiogroup" aria-label="Soundtrack" onKeyDown={onRadioKey}>
          {tracks.map((t, i) => (
            <button key={t.id} type="button" role="radio" aria-checked={t.id === active}
              tabIndex={t.id === active ? 0 : -1} disabled={failed[t.id]}
              onClick={() => choose(t.id)} style={{ "--c": t.color } as CSSProperties}>
              <small>{i + 1}</small><b>{t.label}</b><span>{failed[t.id] ? "Couldn't load this track" : t.mood}</span>
            </button>
          ))}
        </div>

        <div className="ss__controls">
          {!fallback && (
            <>
              <button type="button" className="ss__play" onClick={() => (playing ? pause() : play())} aria-label={playing ? "Pause" : "Play with sound"}>
                {playing ? "❚❚ Pause" : "▶ Play"}
              </button>
              <button type="button" onClick={replay} aria-label="Replay from the start">↺ Replay</button>
              <label className="ss__seek">
                <span className="sr-only">Seek</span>
                <input type="range" min={0} max={duration} step={0.1} value={time}
                  onChange={(e) => seek(Number(e.target.value))} aria-valuetext={`${fmt(time)} of ${fmt(duration)}`} />
                <output>{fmt(time)} / {fmt(duration)}</output>
              </label>
              <button type="button" aria-pressed={muted} onClick={() => setMuted((m) => !m)}>{muted ? "Unmute" : "Mute"}</button>
              <label className="ss__vol">
                <span>Volume</span>
                <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
              </label>
            </>
          )}
          <label className="ss__cc"><input type="checkbox" checked={captions} onChange={(e) => setCaptions(e.target.checked)} /> Sound captions</label>
        </div>
        <p className="ss__status" role="status">
          {status === "loading" && "Loading the four soundtracks…"}
          {fallback && "Live switching isn't available in this browser, so each soundtrack is a matched cut. Switching keeps your place in the clip."}
          {status === "ready" && !playing && time === 0 && "Sound plays only after you press play."}
        </p>

        <fieldset className="ss__poll">
          <legend>With <b>{track.label}</b>, Gita seems to want to…</legend>
          {READINGS.map((r) => (
            <label key={r}>
              <input type="radio" name={`reading-${track.id}`} checked={answers[track.id] === r} onChange={() => setAnswers((a) => ({ ...a, [track.id]: r }))} />
              {r}
            </label>
          ))}
          {Object.keys(answers).length > 1 && (
            <p className="ss__tally">Your readings: {tracks.filter((t) => answers[t.id]).map((t) => `${t.label} → ${answers[t.id].toLowerCase()}`).join(" · ")}.<br />
              <small>Same picture, same 17.5 seconds. Only the sound changed. (Stays in this tab; nothing is sent anywhere.)</small></p>
          )}
        </fieldset>
      </div>
    </div>
  );
}

const SS_CSS = `
  .ss { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: clamp(20px, 3vw, 40px); align-items: start; }
  @media (max-width: 860px) { .ss { grid-template-columns: 1fr; } }
  .ss__frame { position: relative; aspect-ratio: 9 / 16; max-height: 78vh; margin: 0 auto; background: #000; border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--c); transition: box-shadow 0.3s; }
  .ss__frame video { width: 100%; height: 100%; object-fit: cover; display: block; cursor: pointer; }
  .ss__badge { position: absolute; top: 12px; left: 12px; padding: 4px 10px; background: var(--c); color: var(--ink); font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
  .ss__cap { position: absolute; left: 10px; right: 10px; bottom: 14px; margin: 0; padding: 6px 10px; background: rgba(0,0,0,0.72); color: #fff; font-family: var(--font-body); font-size: 14px; line-height: 1.4; text-align: center; }
  .ss__prompt { margin: 0 0 16px; font-family: var(--font-body); font-size: clamp(18px, 2vw, 22px); line-height: 1.35; }
  .ss__tracks { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .ss__tracks button { display: grid; grid-template-columns: auto 1fr; column-gap: 10px; text-align: left; padding: 14px 16px; cursor: pointer;
    border: 2px solid var(--ink); background: #FFFDF7; color: var(--charcoal); border-left: 8px solid var(--c); transition: transform 0.15s, box-shadow 0.15s; }
  .ss__tracks button small { grid-row: span 2; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(31,41,55,0.5); padding-top: 3px; }
  .ss__tracks button b { font-family: var(--font-body); font-size: 17px; }
  .ss__tracks button span { font-family: var(--font-body); font-size: 13px; line-height: 1.4; color: rgba(31,41,55,0.7); }
  .ss__tracks button:hover:not(:disabled) { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--ink); }
  .ss__tracks button[aria-checked="true"] { background: var(--ink); color: var(--cream); }
  .ss__tracks button[aria-checked="true"] span, .ss__tracks button[aria-checked="true"] small { color: rgba(240,237,230,0.75); }
  .ss__tracks button:disabled { opacity: 0.45; cursor: not-allowed; }
  .ss button:focus-visible, .ss input:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .ss__controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 18px; }
  .ss__controls > button { padding: 10px 14px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); cursor: pointer; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.08em; }
  .ss__controls > button.ss__play { background: var(--bauhaus-red); border-color: var(--bauhaus-red); color: #fff; min-width: 108px; }
  .ss__controls > button[aria-pressed="true"] { background: var(--ink); color: var(--cream); }
  .ss__seek { flex: 1 1 220px; display: flex; align-items: center; gap: 10px; }
  .ss__seek input { flex: 1; accent-color: var(--bauhaus-red); }
  .ss__seek output { font-family: var(--font-geist-mono), monospace; font-size: 12px; white-space: nowrap; }
  .ss__vol { display: flex; align-items: center; gap: 8px; font-family: var(--font-body); font-size: 12px; font-weight: 700; }
  .ss__vol input { width: 90px; accent-color: var(--ink); }
  .ss__cc { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-body); font-size: 13px; font-weight: 700; }
  .ss__status { min-height: 1.4em; margin: 10px 0 0; font-family: var(--font-body); font-size: 13px; color: rgba(31,41,55,0.65); }
  .ss__poll { margin: 18px 0 0; padding: 14px 16px; border: 2px dashed rgba(31,41,55,0.35); display: flex; flex-wrap: wrap; gap: 8px 16px; }
  .ss__poll legend { padding: 0 6px; font-family: var(--font-body); font-size: 14px; }
  .ss__poll label { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-body); font-size: 14px; }
  .ss__tally { flex-basis: 100%; margin: 6px 0 0; font-family: var(--font-body); font-size: 14px; line-height: 1.5; }
  .ss__tally small { color: rgba(31,41,55,0.6); }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;

"use client";

import { useEffect, useRef, useState } from "react";
import { LEVELS } from "./game/levels";
import { useSave, writeSave } from "./game/save";

export type Clip = { v: string; p: string; title: string; cap: string; src: string; room?: number; tall?: boolean };

/* Extra footage. Open clips play in a lightbox; locked ones open when you clear their room in the game,
 * or all at once with "Show them all". */
export default function Gallery({ clips, base }: { clips: Clip[]; base: string }) {
  const save = useSave();
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null), vid = useRef<HTMLVideoElement>(null), opener = useRef<HTMLElement | null>(null);
  const unlocked = (c: Clip) => c.room === undefined || save.showAll || (save.stars[c.room] ?? 0) > 0;
  const avail = clips.map((c, i) => (unlocked(c) ? i : -1)).filter((i) => i >= 0);
  const lockedN = clips.length - avail.length;

  const show = (i: number) => { opener.current = document.activeElement as HTMLElement; setOpen(i); };
  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);
  const close = () => { vid.current?.pause(); setOpen(null); opener.current?.focus(); };
  const move = (k: number) => { if (open === null) return; const at = avail.indexOf(open); setOpen(avail[(at + k + avail.length) % avail.length]); };

  const c = open !== null ? clips[open] : null;
  return (
    <div className="gg">
      <div className="gg__bar">
        <p><b>{avail.length}</b> of {clips.length} open{lockedN ? ` · clear rooms in the game to open the rest` : ""}</p>
        {lockedN > 0 && <button type="button" className="gg__all" onClick={() => writeSave({ showAll: true })}>Skip the game, show them all</button>}
      </div>
      <ul className="gg__grid">
        {clips.map((clip, i) => {
          const ok = unlocked(clip);
          return (
            <li key={clip.v} data-reveal>
              <button type="button" className={`gg__card${ok ? "" : " is-locked"}`} disabled={!ok} onClick={() => show(i)}
                aria-label={ok ? `Play: ${clip.title}` : `Locked. Clear room ${clip.room! + 1}, ${LEVELS[clip.room!].name}, to unlock.`}>
                <span className="gg__thumb">
                  <img src={`${base}/${clip.p}.jpg`} alt="" loading="lazy" />
                  {ok ? <span className="gg__play" aria-hidden="true">▶</span>
                    : <span className="gg__lock" aria-hidden="true"><i />Room {clip.room! + 1}</span>}
                </span>
                <b>{ok ? clip.title : "Locked"}</b>
                <small>{ok ? clip.src : `Clear ${LEVELS[clip.room!].name} to open`}</small>
              </button>
            </li>
          );
        })}
      </ul>
      <dialog ref={dlg} className="gg__dlg" onClose={() => { if (open !== null) close(); }} onClick={(e) => { if (e.target === dlg.current) close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }} aria-label={c?.title}>
        {c && (
          <div className={`gg__box${c.tall ? " gg__box--tall" : ""}`}>
            <video ref={vid} key={c.v} src={`${base}/${c.v}.mp4`} poster={`${base}/${c.p}.jpg`} controls autoPlay playsInline />
            <div className="gg__meta">
              <h3>{c.title}</h3>
              <p>{c.cap}</p>
              <small>{c.src}</small>
              <div className="gg__nav">
                <button type="button" onClick={() => move(-1)} aria-label="Previous clip">←</button>
                <button type="button" onClick={() => move(1)} aria-label="Next clip">→</button>
                <button type="button" onClick={close} autoFocus>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

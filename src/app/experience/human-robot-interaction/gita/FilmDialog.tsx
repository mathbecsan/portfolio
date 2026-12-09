"use client";

import { useRef } from "react";
import FilmPlayer, { type Chapter } from "./FilmPlayer";

/* The 3:56 project film, opened from a button in a modal dialog so it doesn't repeat the footage on the page. */
export default function FilmDialog({ label, src, poster, captions, chapters, className }: {
  label: string; src: string; poster: string; captions: string; chapters: Chapter[]; className?: string;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const close = () => { dlg.current?.querySelector("video")?.pause(); dlg.current?.close(); };
  return (
    <>
      <button type="button" className={className} onClick={() => dlg.current?.showModal()} aria-haspopup="dialog">{label}</button>
      <dialog ref={dlg} className="fd" aria-label="Project film: Following or Chasing?" onClose={() => dlg.current?.querySelector("video")?.pause()}
        onClick={(e) => { if (e.target === dlg.current) close(); }}>
        <div className="fd__inner">
          <div className="fd__top">
            <p>Project film · 3:56 · edited in DaVinci Resolve</p>
            <button type="button" className="fd__close" onClick={close} aria-label="Close the film">✕</button>
          </div>
          <FilmPlayer src={src} poster={poster} captions={captions} chapters={chapters} title="Following or Chasing? Project film, 3 minutes 56 seconds" />
        </div>
      </dialog>
      <style>{`
        .fd { width: min(1180px, calc(100vw - 32px)); max-height: calc(100vh - 32px); padding: 0; border: 2px solid var(--gita, #D4E43A); background: #0E0F0A; color: var(--cream, #F0EDE6); }
        .fd::backdrop { background: rgba(5,6,3,0.82); }
        .fd__inner { padding: clamp(14px, 2.4vw, 28px); }
        .fd__top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
        .fd__top p { margin: 0; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--gita, #D4E43A); }
        .fd__close { width: 40px; height: 40px; border: 2px solid currentColor; background: none; color: inherit; font-size: 16px; cursor: pointer; transition: background 0.15s, color 0.15s; }
        .fd__close:hover { background: var(--gita, #D4E43A); color: #0E0F0A; border-color: var(--gita, #D4E43A); }
        .fd__close:focus-visible { outline: 3px solid var(--gita, #D4E43A); outline-offset: 2px; }
      `}</style>
    </>
  );
}

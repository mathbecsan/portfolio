"use client";
import { useState, type CSSProperties } from "react";

/* An image with numbered notes: tap a number on the image, or a note in the list, to highlight both. */
export type Note = { x: number; y: number; t: string; d: string };

export default function Annotated({ src, alt, notes, light = false }: { src: string; alt: string; notes: Note[]; light?: boolean }) {
  const [on, setOn] = useState<number | null>(0);
  return (
    <div className={`bs-ann ${light ? "is-light" : ""}`}>
      <div className="bs-ann__img">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        {notes.map((n, i) => (
          <button key={i} type="button" className={`bs-ann__dot ${on === i ? "is-on" : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` } as CSSProperties}
            aria-label={`${i + 1}: ${n.t}`} aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)}>{i + 1}</button>
        ))}
      </div>
      <ol className="bs-ann__list">
        {notes.map((n, i) => (
          <li key={i}>
            <button type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)}>
              <b>{i + 1}</b><span><strong>{n.t}</strong>{n.d}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

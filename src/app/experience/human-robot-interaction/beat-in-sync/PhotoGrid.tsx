"use client";
import { useEffect, useRef, useState } from "react";

/* Photo grid with a simple lightbox (native <dialog>): click a photo to see it large,
 * arrow keys or the buttons move between photos, Esc closes. */

export type Photo = { src: string; alt: string; caption: string; wide?: boolean };

export default function PhotoGrid({ photos, landscape = false }: { photos: Photo[]; landscape?: boolean }) {
  const [i, setI] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (i !== null && !d.open) d.showModal();
    if (i === null && d.open) d.close();
  }, [i]);

  const step = (n: number) => setI((v) => (v === null ? v : (v + n + photos.length) % photos.length));

  return (
    <>
      <ul className={`bs-photos ${landscape ? "bs-photos--land" : ""}`}>
        {photos.map((p, n) => (
          <li key={p.src} className={p.wide ? "is-wide" : ""}>
            <button type="button" onClick={() => setI(n)} aria-label={`Open photo ${n + 1}: ${p.caption}`}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
            </button>
            <span>{String(n + 1).padStart(2, "0")} · {p.caption}</span>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} className="bs-lightbox" onClose={() => setI(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setI(null); }}>
        {i !== null && (
          <figure>
            <img src={photos[i].src} alt={photos[i].alt} />
            <figcaption>
              <span>{i + 1} / {photos.length} · {photos[i].caption}</span>
              <span className="bs-lightbox__btns">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo">→</button>
                <button type="button" onClick={() => setI(null)} aria-label="Close">✕</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

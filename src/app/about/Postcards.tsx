"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./about.module.css";

/* Postcards: photos from community work, travel through Peru and Latin
 * America, and cities in the US. Filter by tab; click a card to open it
 * full size (arrow keys step through, Esc closes). */

type Group = "community" | "peru" | "us" | "work";
type Card = { src: string; w: number; h: number; caption: string; group: Group; place?: string; year?: number };

/* place and year: years come from the original files' dates; places only where
 * the photo makes them certain. Add the missing ones here as they're confirmed. */
const P = (f: string) => `/about/postcards/${f}.webp`;
const CARDS: Card[] = [
  { src: P("community-market"), w: 1600, h: 1200, caption: "Community visit at a local market", group: "community", year: 2025 },
  { src: P("totora-sunset"),    w: 1100, h: 820,  caption: "Caballitos de totora at sunset", group: "peru", place: "Huanchaco, Peru" },
  { src: P("artisan-shop"),     w: 1200, h: 1600, caption: "Visiting an artisan's workshop", group: "community" },
  { src: P("lighthouse"),       w: 1200, h: 1600, caption: "Point Bonita Lighthouse", group: "us", place: "Marin Headlands, California", year: 2025 },
  { src: P("colonial-street"),  w: 840,  h: 560,  caption: "Where I spent much of my childhood", group: "peru", place: "Cusco, Peru" },
  { src: P("bauhaus-duo"),      w: 1381, h: 768,  caption: "Bauhaus × Duo: a colour-block sticker set", group: "work", year: 2026 },
  { src: P("hillside-street"),  w: 1200, h: 1600, caption: "Steep streets above the city", group: "peru", place: "Cusco, Peru" },
  { src: P("friends"),          w: 900,  h: 1600, caption: "Catching up with a friend", group: "community" },
  { src: P("downtown"),         w: 1200, h: 1600, caption: "Downtown walk", group: "us", year: 2025 },
  { src: P("hand-monument"),    w: 1600, h: 1200, caption: "Red and white", group: "peru", place: "Peru" },
  { src: P("crafts-table"),     w: 1200, h: 1600, caption: "Handmade crafts at a local market", group: "community" },
  { src: P("marina"),           w: 1200, h: 1600, caption: "Masts at the marina", group: "us", place: "California", year: 2025 },
  { src: P("night-street"),     w: 1200, h: 1600, caption: "Cobblestones after the rain", group: "peru", year: 2025 },
  { src: P("lake-sunset"),      w: 1200, h: 1600, caption: "Sunset on the water", group: "us" },
  { src: P("forest"),           w: 1200, h: 1600, caption: "Into the green", group: "peru" },
  { src: P("breakfast"),        w: 1600, h: 1200, caption: "Arepa breakfast, Latin America on a plate", group: "peru", year: 2025 },
  { src: P("campus-park"),      w: 1200, h: 1600, caption: "City park", group: "us" },
  { src: P("dog"),              w: 1200, h: 1600, caption: "Not everything is work", group: "community", year: 2025 },
];

const TABS: { key: "all" | Group; label: string; color: string }[] = [
  { key: "all",       label: "All",                    color: "var(--ink)" },
  { key: "community", label: "Community",              color: "var(--bauhaus-red)" },
  { key: "peru",      label: "Peru & Latin America",   color: "var(--bauhaus-yellow)" },
  { key: "us",        label: "US cities",              color: "var(--bauhaus-blue)" },
  { key: "work",      label: "Work",                   color: "var(--charcoal)" },
];
const TINT: Record<Group, string> = {
  community: "var(--bauhaus-red)", peru: "var(--bauhaus-yellow)", us: "var(--bauhaus-blue)", work: "var(--ink)",
};

export default function Postcards() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = tab === "all" ? CARDS : CARDS.filter((c) => c.group === tab);

  const step = useCallback((d: number) => {
    setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length));
  }, [shown.length]);

  useEffect(() => {
    const dl = dialog.current;
    if (!dl) return;
    if (open !== null && !dl.open) dl.showModal();
    if (open === null && dl.open) dl.close();
  }, [open]);

  const card = open !== null ? shown[open] : null;

  return (
    <section className={s.pc} aria-labelledby="postcards-title">
      <div className={s.secHead}>
        <p className={s.eyebrow}>Postcards</p>
        <h2 id="postcards-title" className={s.secTitle}>Places &amp; people</h2>
        <p className={s.secIntro}>
          Community work, the roads I grew up on in Peru, trips across Latin America, and cities in the US.
        </p>
      </div>

      <div className={s.pcTabs} role="tablist" aria-label="Filter photos">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            style={{ "--tc": t.color } as React.CSSProperties}
            onClick={() => setTab(t.key)}
          >
            <i aria-hidden="true" />{t.label}
            <span className={s.pcCount}>{t.key === "all" ? CARDS.length : CARDS.filter((c) => c.group === t.key).length}</span>
          </button>
        ))}
      </div>

      <ul className={s.pcGrid} key={tab}>
        {shown.map((c, i) => (
          <li key={c.src} style={{ "--i": i, "--tint": TINT[c.group], "--r": `${((i * 37) % 7) - 3}deg` } as React.CSSProperties}>
            <button type="button" className={s.pcCard} onClick={() => setOpen(i)} aria-label={`Open photo: ${[c.caption, c.place, c.year].filter(Boolean).join(", ")}`}>
              <span className={s.pcPhoto}>
                <img src={c.src} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
                {c.year && <span className={s.pcStamp} aria-hidden="true"><b>{c.year}</b></span>}
              </span>
              <span className={s.pcMeta}>
                <span className={s.pcCap}>{c.caption}</span>
                {c.place && (
                  <span className={s.pcPlace}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" fill="currentColor" /></svg>
                    {c.place}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={s.lb}
        aria-label={card ? card.caption : "Photo"}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {card && (
          <figure key={card.src}>
            <img src={card.src} alt={card.caption} width={card.w} height={card.h} />
            <figcaption>
              <span>{card.caption}{(card.place || card.year) && <em className={s.lbWhere}>{[card.place, card.year].filter(Boolean).join(" · ")}</em>}</span>
              <span className={s.lbNum}>{(open ?? 0) + 1} / {shown.length}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className={s.lbPrev} onClick={() => step(-1)} aria-label="Previous photo">←</button>
        <button type="button" className={s.lbNext} onClick={() => step(1)} aria-label="Next photo">→</button>
        <button type="button" className={s.lbClose} onClick={() => setOpen(null)} aria-label="Close">×</button>
      </dialog>
    </section>
  );
}

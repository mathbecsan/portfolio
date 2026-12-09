"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Weekly check-ins for Beat in Sync, shown as a progress stepper: one big card per check-in on a track that
 * fills up as check-ins are posted. Clicking a card opens that check-in below it. The open check-in is kept in
 * the URL hash (#week-1, #week-2, …) so a link can open a given week. Check-ins without content show what's
 * planned instead. Every panel ends with a link to the next check-in so the story keeps moving forward. */

export type Week = {
  id: string;
  /** "Check-in 1" */
  label: string;
  /** short title, e.g. "Mid-point" */
  title: string;
  /** one line under the title */
  teaser: string;
  /** content of a posted check-in; leave empty for one still coming */
  content?: ReactNode;
  /** what's planned, shown while a check-in is still coming */
  planned?: string[];
  /** number of sections, shown on the card */
  sections?: number;
};

export default function WeekTabs({ weeks }: { weeks: Week[] }) {
  const [open, setOpen] = useState(weeks[0].id);
  const root = useRef<HTMLDivElement>(null);
  const posted = weeks.filter((w) => w.content).length;

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (weeks.some((w) => w.id === h)) setOpen(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [weeks]);

  const pick = (id: string, scroll = false) => {
    setOpen(id);
    try { history.replaceState(null, "", `#${id}`); } catch {}
    if (scroll) {
      let reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch {}
      root.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = weeks[(i + n + weeks.length) % weeks.length];
    pick(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div className="bs-weeks" ref={root} id="check-ins">
      <div className="bs-step">
        <div className="bs-step__inner">
          <div className="bs-step__head">
            <div>
              <p className="bs-step__eyebrow">Weekly check-ins</p>
              <h2 className="bs-step__title">Follow the build, one check‑in at a time</h2>
            </div>
            <p className="bs-step__hint">
              <span className="bs-step__tap" aria-hidden="true" />
              Pick a check-in to open it. {posted} of {weeks.length} posted so far.
            </p>
          </div>

          <div className="bs-step__track" aria-hidden="true">
            <span style={{ "--fill": `${(posted / weeks.length) * 100}%` } as CSSProperties} />
          </div>

          <div className="bs-step__cards" role="tablist" aria-label="Weekly check-ins">
            {weeks.map((w, i) => {
              const on = open === w.id;
              const live = !!w.content;
              return (
                <button key={w.id} id={`tab-${w.id}`} type="button" role="tab" aria-selected={on} aria-controls={`panel-${w.id}`}
                  tabIndex={on ? 0 : -1} onClick={() => pick(w.id)} onKeyDown={(e) => onKey(e, i)}
                  className={`bs-card ${on ? "is-on" : ""} ${live ? "is-live" : "is-soon"}`}>
                  <span className="bs-card__dot" aria-hidden="true">{live ? String(i + 1) : "…"}</span>
                  <span className="bs-card__top">
                    <span className="bs-card__label">{w.label}</span>
                    <span className="bs-card__pill">{live ? "Posted" : "Coming soon"}</span>
                  </span>
                  <b className="bs-card__title">{w.title}</b>
                  <span className="bs-card__teaser">{w.teaser}</span>
                  <span className="bs-card__foot">
                    <span>{live ? `${w.sections ?? ""} sections` : "See what's planned"}</span>
                    <span className="bs-card__go">{on ? "Viewing" : "Open"} <i aria-hidden="true">{on ? "↓" : "→"}</i></span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {weeks.map((w, i) => {
        const next = weeks[i + 1];
        const prev = weeks[i - 1];
        return (
          <div key={w.id} id={`panel-${w.id}`} role="tabpanel" aria-labelledby={`tab-${w.id}`} hidden={open !== w.id} className="bs-panel">
            <div className="bs-panel__bar">
              <div className="bs-panel__bar-inner">
                <span>Now viewing</span>
                <b>{w.label} · {w.title}</b>
                <span className="bs-panel__count">{i + 1} / {weeks.length}</span>
              </div>
            </div>

            {w.content ?? (
              <section className="cs-sec bs-empty">
                <div className="cs-sec__inner">
                  <span className="cs-status">Coming soon</span>
                  <h2 className="cs-h2">{w.label}: {w.title}</h2>
                  <p className="cs-p">This check-in isn&apos;t posted yet. Here is what we are working toward.</p>
                  {w.planned && (
                    <ul className="bs-planned">
                      {w.planned.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            )}

            <nav className="bs-pager" aria-label="Check-in navigation">
              <div className="bs-pager__inner">
                {prev ? (
                  <button type="button" className="bs-pager__btn" onClick={() => pick(prev.id, true)}>
                    <small>← Previous</small><b>{prev.label} · {prev.title}</b>
                  </button>
                ) : <span />}
                {next ? (
                  <button type="button" className="bs-pager__btn bs-pager__btn--next" onClick={() => pick(next.id, true)}>
                    <small>Next check-in →</small><b>{next.label} · {next.title}</b>
                  </button>
                ) : (
                  <button type="button" className="bs-pager__btn bs-pager__btn--next" onClick={() => pick(weeks[0].id, true)}>
                    <small>Back to the start ↺</small><b>{weeks[0].label} · {weeks[0].title}</b>
                  </button>
                )}
              </div>
            </nav>
          </div>
        );
      })}
    </div>
  );
}

"use client";
import { useEffect, useState, type ReactNode } from "react";

/* Week tabs for Beat in Sync. Each week is one panel; the open tab is kept in the URL hash
 * (#week-1, #week-2, …) so a link can open a given week. Weeks without content show a placeholder. */

export type Week = { id: string; label: string; sub: string; status?: string; content?: ReactNode };

export default function WeekTabs({ weeks }: { weeks: Week[] }) {
  const [open, setOpen] = useState(weeks[0].id);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (weeks.some((w) => w.id === h)) setOpen(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [weeks]);

  const pick = (id: string) => {
    setOpen(id);
    try { history.replaceState(null, "", `#${id}`); } catch {}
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
    <div className="bs-weeks">
      <div className="bs-tabs" role="tablist" aria-label="Project weeks">
        <div className="bs-tabs__inner">
          {weeks.map((w, i) => (
            <button key={w.id} id={`tab-${w.id}`} type="button" role="tab" aria-selected={open === w.id} aria-controls={`panel-${w.id}`}
              tabIndex={open === w.id ? 0 : -1} onClick={() => pick(w.id)} onKeyDown={(e) => onKey(e, i)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <b>{w.label}</b>
              <small>{w.status ?? w.sub}</small>
            </button>
          ))}
        </div>
      </div>
      {weeks.map((w) => (
        <div key={w.id} id={`panel-${w.id}`} role="tabpanel" aria-labelledby={`tab-${w.id}`} hidden={open !== w.id}>
          {w.content ?? (
            <section className="cs-sec bs-empty">
              <div className="cs-sec__inner">
                <span className="cs-status">Coming soon</span>
                <h2 className="cs-h2">{w.label}</h2>
                <p className="cs-p">The {w.sub.toLowerCase()} check-in will be posted here.</p>
              </div>
            </section>
          )}
        </div>
      ))}
    </div>
  );
}

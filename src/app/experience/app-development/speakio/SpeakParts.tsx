"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Client pieces of the Speak.io case study: the demo player, the screen tabs and the charts. */

/* Loads YouTube only when the visitor presses play. */
export function DemoFacade({ id, poster }: { id: string; poster: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="sp-demo">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title="Speak.io app demo"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label="Play the Speak.io demo video">
          <img src={poster} alt="" loading="lazy" decoding="async" />
          <span className="sp-demo__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
          <span className="sp-demo__label">Watch the app demo</span>
        </button>
      )}
    </div>
  );
}

/* Adds .is-in once the element scrolls into view, so bars can grow. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); obs.disconnect(); } }, { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

export type Screen = { src: string; title: string; d: string };
export function ScreenTabs({ groups }: { groups: { label: string; screens: Screen[] }[] }) {
  const [g, setG] = useState(0);
  return (
    <div className="sp-tabs">
      <div className="sp-tabs__bar" role="tablist" aria-label="App areas">
        {groups.map((x, i) => (
          <button key={x.label} role="tab" type="button" aria-selected={g === i} className={g === i ? "is-on" : ""} onClick={() => setG(i)}>
            {x.label}<span>{x.screens.length}</span>
          </button>
        ))}
      </div>
      <div className="sp-rail" role="tabpanel" aria-label={groups[g].label} key={g}>
        {groups[g].screens.map((s, i) => (
          <figure key={s.src} className="sp-phone" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="sp-phone__frame"><img src={s.src} alt={`${s.title}: ${s.d}`} loading="lazy" decoding="async" /></div>
            <figcaption><b>{s.title}</b><span>{s.d}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* Horizontal bars: one series, so one colour and no legend; values are labelled on every bar. */
export function TapBars({ rows, note }: { rows: { label: string; v: number }[]; note: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <div ref={ref} className={`sp-bars${inView ? " is-in" : ""}`}>
      {rows.map((r, i) => (
        <div key={r.label} className="sp-bars__row" title={`${r.label}: ${r.v.toLocaleString("en-US")} taps`}>
          <span className="sp-bars__label">{r.label}</span>
          <span className="sp-bars__track">
            <i style={{ width: inView ? `${(r.v / max) * 100}%` : 0, transitionDelay: `${i * 60}ms` }} />
          </span>
          <span className="sp-bars__v">{r.v.toLocaleString("en-US")}</span>
        </div>
      ))}
      <p className="sp-chart__note">{note}</p>
    </div>
  );
}

/* Onboarding funnel: two steps. */
export function Funnel({ from, to, fromLabel, toLabel }: { from: number; to: number; fromLabel: string; toLabel: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const pct = (to / from) * 100;
  return (
    <div ref={ref} className={`sp-funnel${inView ? " is-in" : ""}`}>
      <div className="sp-funnel__step" title={`${fromLabel}: ${from}`}>
        <span className="sp-funnel__bar" style={{ width: inView ? "100%" : 0 }} />
        <b>{from}</b><span>{fromLabel}</span>
      </div>
      <div className="sp-funnel__step" title={`${toLabel}: ${to} (${pct.toFixed(1)}%)`}>
        <span className="sp-funnel__bar sp-funnel__bar--b" style={{ width: inView ? `${pct}%` : 0 }} />
        <b>{to}</b><span>{toLabel} · {pct.toFixed(1)}%</span>
      </div>
    </div>
  );
}

/* Retention: two groups at three days. Legend above, and every bar carries its value. */
export function RetentionChart({ days, a, b, aLabel, bLabel }: { days: string[]; a: number[]; b: number[]; aLabel: string; bLabel: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = 70;
  return (
    <div ref={ref} className={`sp-ret${inView ? " is-in" : ""}`}>
      <div className="sp-ret__legend">
        <span><i className="sp-ret__sw sp-ret__sw--a" />{aLabel}</span>
        <span><i className="sp-ret__sw sp-ret__sw--b" />{bLabel}</span>
      </div>
      <div className="sp-ret__plot" role="img" aria-label={days.map((d, i) => `${d}: ${aLabel} ${a[i]}%, ${bLabel} ${b[i]}%`).join("; ")}>
        {[0, 20, 40, 60].map((g) => <span key={g} className="sp-ret__grid" style={{ bottom: `${(g / max) * 100}%` }}><em>{g}%</em></span>)}
        {days.map((d, i) => (
          <div key={d} className="sp-ret__group">
            {[{ v: a[i], c: "a", l: aLabel }, { v: b[i], c: "b", l: bLabel }].map((x, k) => (
              <div key={k} className="sp-ret__col" title={`${d} · ${x.l}: ${x.v}%`}>
                <span className="sp-ret__val" style={{ bottom: inView ? `calc(${(x.v / max) * 100}% + 4px)` : "4px" }}>{x.v}%</span>
                <span className={`sp-ret__bar sp-ret__bar--${x.c}`} style={{ height: inView ? `${(x.v / max) * 100}%` : 0, transitionDelay: `${(i * 2 + k) * 80}ms` }} />
              </div>
            ))}
            <span className="sp-ret__day">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

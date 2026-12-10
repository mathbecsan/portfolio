"use client";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Loop, type Clip } from "./Players";

/* "Projects I studied" as a tabbed board: commercial dance games as short silent clips, and open-source repos
 * as link cards. Each item says in a few words what I kept from it. Tabs use arrow keys, Home and End. */

export type StudyGame = { name: string; by: string; kept: string; clip: Clip; alt: string };
export type StudyRepo = { repo: string; href: string; line: ReactNode; kept: string };
export type StudyTab = { id: string; label: string; color: string; games?: StudyGame[]; repos?: StudyRepo[]; note?: ReactNode };

const cv = (o: Record<string, string>) => o as CSSProperties;

function GitMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="9" cy="7" r="3.2" /><circle cx="9" cy="25" r="3.2" /><circle cx="23" cy="11" r="3.2" /><path d="M9 10.2v11.6M23 14.2c0 6-9 5-12.4 9" /></g>
    </svg>
  );
}

export function StudiedPanel({ title, loop, tabs }: { title: ReactNode; loop: string[]; tabs: StudyTab[] }) {
  const uid = useId();
  const [t, setT] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + tabs.length) % tabs.length; setT(k); refs.current[k]?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(t + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(t - 1); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(tabs.length - 1); }
  };
  const tab = tabs[t];
  const count = (x: StudyTab) => (x.games?.length ?? 0) + (x.repos?.length ?? 0);
  return (
    <div className="rc-st" style={cv({ "--c": tab.color })}>
      <div className="rc-st__top">
        <h3>{title}</h3>
        <ol className="rc-st__loop" aria-label="The core loop I kept">
          {loop.map((l, i) => <li key={l}><b>{i + 1}</b>{l}</li>)}
        </ol>
      </div>
      <div className="rc-st__tabs" role="tablist" aria-label="Kinds of projects" onKeyDown={onKey}>
        {tabs.map((x, n) => (
          <button key={x.id} ref={(el) => { refs.current[n] = el; }} type="button" role="tab" id={`${uid}-t-${x.id}`}
            aria-selected={n === t} aria-controls={`${uid}-p`} tabIndex={n === t ? 0 : -1} style={cv({ "--s": x.color })} onClick={() => setT(n)}>
            <i aria-hidden="true" />{x.label}<small>{count(x)}</small>
          </button>
        ))}
      </div>
      <div className="rc-st__panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t-${tab.id}`} key={tab.id}>
        {tab.games && (
          <ul className="rc-st__games">
            {tab.games.map((g) => (
              <li key={g.name}>
                <Loop src={g.clip.src} poster={g.clip.poster} label={g.alt} className="rc-st__vid" />
                <div className="rc-st__cap">
                  <b>{g.name}</b><small>{g.by}</small>
                  <span className="rc-st__kept"><em>Kept</em>{g.kept}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
        {tab.repos && (
          <ul className="rc-st__repos">
            {tab.repos.map((r) => {
              const [owner, name] = r.repo.split("/");
              return (
                <li key={r.repo}>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    <span className="rc-st__gh"><GitMark /></span>
                    <span className="rc-st__rtxt">
                      <small>{owner} /</small><b>{name}</b>
                      <span className="rc-st__line">{r.line}</span>
                      <span className="rc-st__kept"><em>Kept</em>{r.kept}</span>
                    </span>
                    <span className="rc-st__go" aria-hidden="true">↗</span>
                    <span className="rc-sr"> (opens GitHub)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
        {tab.note && <p className="rc-st__note">{tab.note}</p>}
      </div>
    </div>
  );
}

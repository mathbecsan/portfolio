"use client";
import { useState } from "react";

/* Browse the participant questionnaire section by section.
 * Results are deliberately absent until responses are in — no placeholder numbers. */

export type Q = { q: string; kind: string; scale?: string };
export type SurveySection = { id: string; title: string; why: string; color: string; questions: Q[] };

export default function SurveyExplorer({ sections, formUrl }: { sections: SurveySection[]; formUrl: string }) {
  const [id, setId] = useState(sections[0].id);
  const s = sections.find((x) => x.id === id) ?? sections[0];
  return (
    <div className="sv">
      <style>{SV_CSS}</style>
      <div className="sv__tabs" role="tablist" aria-label="Survey sections">
        {sections.map((x, i) => (
          <button key={x.id} role="tab" type="button" aria-selected={x.id === id} onClick={() => setId(x.id)}
            style={{ "--c": x.color } as React.CSSProperties}>
            <span>{String(i + 1).padStart(2, "0")}</span>{x.title}<i>{x.questions.length}</i>
          </button>
        ))}
      </div>
      <div className="sv__panel" role="tabpanel" style={{ "--c": s.color } as React.CSSProperties}>
        <p className="sv__why"><b>Why we ask:</b> {s.why}</p>
        <ol className="sv__qs">
          {s.questions.map((q, i) => (
            <li key={i}>
              <span className="sv__kind">{q.kind}</span>
              <span className="sv__q">{q.q}{q.scale && <small>{q.scale}</small>}</span>
            </li>
          ))}
        </ol>
        <div className="sv__status">
          <span className="sv__dot" aria-hidden="true" />
          Responses are being collected now. Results will appear here once the first round is complete.
          <a href={formUrl} target="_blank" rel="noopener noreferrer">Open the questionnaire ↗</a>
        </div>
      </div>
    </div>
  );
}

const SV_CSS = `
  .sv__tabs { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 6px; }
  .sv__tabs::-webkit-scrollbar { display: none; }
  .sv__tabs button { flex-shrink: 0; display: inline-flex; align-items: center; gap: 10px; padding: 12px 16px; cursor: pointer;
    border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); font-family: var(--font-body); font-size: 13px; font-weight: 800; }
  .sv__tabs button span { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: var(--c); }
  .sv__tabs button i { font-style: normal; font-family: var(--font-geist-mono), monospace; font-size: 11px; padding: 1px 7px; background: rgba(31,41,55,0.08); }
  .sv__tabs button[aria-selected="true"] { background: var(--ink); color: var(--cream); box-shadow: 5px 5px 0 var(--c); }
  .sv__tabs button[aria-selected="true"] i { background: rgba(255,255,255,0.15); }
  .sv__panel { margin-top: 14px; border: 2px solid var(--ink); background: #FFFDF7; padding: clamp(18px, 2.6vw, 32px); box-shadow: 8px 8px 0 var(--c); }
  .sv__why { font-family: var(--font-body); font-size: 16px; line-height: 1.6; margin: 0 0 18px; max-width: 820px; }
  .sv__qs { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 28px; }
  @media (max-width: 800px) { .sv__qs { grid-template-columns: 1fr; } }
  .sv__qs li { display: grid; grid-template-columns: 96px 1fr; gap: 12px; padding: 10px 0; border-top: 1px solid rgba(31,41,55,0.12); }
  .sv__kind { font-family: var(--font-geist-mono), monospace; font-size: 11px; text-transform: uppercase; color: rgba(31,41,55,0.55); padding-top: 3px; }
  .sv__q { font-family: var(--font-body); font-size: 15px; line-height: 1.5; }
  .sv__q small { display: block; margin-top: 2px; font-size: 12px; color: rgba(31,41,55,0.55); }
  .sv__status { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 22px; padding-top: 16px; border-top: 2px solid var(--ink);
    font-family: var(--font-body); font-size: 14px; font-weight: 700; }
  .sv__status a { margin-left: auto; color: var(--bauhaus-red); text-decoration: none; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; font-size: 12px; }
  .sv__dot { width: 10px; height: 10px; border-radius: 50%; background: var(--bauhaus-yellow); box-shadow: 0 0 0 4px rgba(255,200,0,0.25); animation: svp 1.6s ease-in-out infinite; }
  @keyframes svp { 50% { box-shadow: 0 0 0 8px rgba(255,200,0,0.05); } }
  @media (prefers-reduced-motion: reduce) { .sv__dot { animation: none; } }
`;

import type { ReactNode } from "react";
import { Reveal } from "./Motion";

/* Shared building blocks for the Beat in Sync check-ins. */

/** Section heading: a small kicker, a display title and a lede paragraph. */
export function Head({ k, t, children }: { k: string; t: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="bs-head">
      <p className="bs-k">{k}</p>
      <h2 className="bs-h2">{t}</h2>
      {children && <p className="bs-lede">{children}</p>}
    </Reveal>
  );
}

export type QAItem = { q: string; a: string[]; list?: string[]; after?: string };

/** The written reflection: each question is a row, numbered, with the answer beside it. */
export function QA({ items }: { items: QAItem[] }) {
  return (
    <dl className="bs-qa">
      {items.map((x, i) => (
        <Reveal key={x.q} className="bs-qa__row">
          <dt><span>Q{i + 1}</span>{x.q}</dt>
          <dd>
            {x.a.map((p) => <p key={p}>{p}</p>)}
            {x.list && <ul>{x.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            {x.after && <p>{x.after}</p>}
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

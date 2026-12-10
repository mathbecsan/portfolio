"use client";
import type { CSSProperties, ReactNode } from "react";
import { Player } from "./Crew";
import type { Clip } from "./Players";

/* 2.3 on a light panel: four videos in the order they happened (HRI-EU's teleoperation research, then the game,
 * then a player leading the physical robot), the three roles of the technology, and a headset-to-robot flow. */

export type TechClip = { id: string; step: string; title: string; line: ReactNode; clip: Clip; alt: string; sound?: boolean; color: string };
export type TechRole = { title: string; body: ReactNode; color: string };

const cv = (o: Record<string, string>) => o as CSSProperties;

export function TechPanel({ n, title, question, clips, roles, flow, stack, credit }: {
  n: string; title: ReactNode; question: ReactNode; clips: TechClip[]; roles: TechRole[]; flow: string[]; stack: ReactNode; credit: ReactNode;
}) {
  return (
    <div className="rc-tx">
      <div className="rc-tx__main">
        <div className="rc-tx__top">
          <span className="rc-tx__n">{n}</span>
          <div>
            <h3 className="rc-tx__h">{title}</h3>
            <p className="rc-tx__q">{question}</p>
          </div>
        </div>
        <ol className="rc-tx__clips" aria-label="From research to the game to a player, in order">
          {clips.map((c) => (
            <li key={c.id} style={cv({ "--c": c.color })}>
              <Player clip={c.clip} alt={c.alt} sound={c.sound} label={c.sound ? "Play with sound" : "Play video"} className="rc-tx__media" />
              <p className="rc-tx__step">{c.step}</p>
              <h4><i aria-hidden="true" />{c.title}</h4>
              <p className="rc-tx__line">{c.line}</p>
            </li>
          ))}
        </ol>
      </div>
      <aside className="rc-tx__flow" aria-label="From headset to robot">
        <h4>From headset to robot</h4>
        <ol>{flow.map((f) => <li key={f}>{f}</li>)}</ol>
        <p>{stack}</p>
      </aside>
      <div className="rc-tx__foot">
        <ul className="rc-tx__roles">
          {roles.map((r) => (
            <li key={r.title} style={cv({ "--c": r.color })}>
              <i aria-hidden="true" />
              <div><h5>{r.title}</h5><p>{r.body}</p></div>
            </li>
          ))}
        </ul>
        <p className="rc-tx__credit">{credit}</p>
      </div>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { Figure } from "@/components/CaseStudy";
import { Loop } from "./Players";
import { MEDIA } from "./media";

/* Shared helpers for the Reachoreo sections. */
export const m = (k: string) => {
  const v = MEDIA[k];
  if (!v) throw new Error(`Missing Reachoreo media: ${k}`);
  return v;
};
export const clip = (k: string) => ({ src: m(k), poster: m(`${k}-poster`) });
export const css = (o: Record<string, string | number>) => o as CSSProperties;
export const BIS = "/case-studies/beat-in-sync";
export const CON = "/case-studies/connection";
export const RED = "var(--bauhaus-red)", YEL = "var(--bauhaus-yellow)", BLU = "var(--bauhaus-blue)", SKY = "#38BDF8";
export const bis = (name: string) => `${BIS}/${name}`;
export const con = (name: string) => `${CON}/${name}`;

/* A spec question, used as the subtitle inside each section. */
export const Q = ({ n, q, id }: { n: string; q: string; id?: string }) => (
  <h3 className="rc-q" id={id}><span>{n}</span>{q}</h3>
);
/* A smaller heading inside a question. */
export const H = ({ children, shape = "c" }: { children: ReactNode; shape?: "c" | "sq" | "tri" }) => (
  <h4 className={`rc-h4 rc-h4--${shape}`}>{children}</h4>
);

export const Card = ({ c, n, t, children }: { c?: string; n?: string; t: string; children: ReactNode }) => (
  <div className="rc-card" style={c ? css({ "--c": c }) : undefined}>{n && <span className="rc-card__n">{n}</span>}<h3>{t}</h3><div className="rc-card__b">{children}</div></div>
);
export const Voice = ({ c, who, children }: { c: string; who: string; children: ReactNode }) => (
  <blockquote className="rc-voice" style={css({ "--c": c })}><p>{children}</p><cite>{who}</cite></blockquote>
);

/* Figure with a looping clip (with its own pause button) or an image. */
export const FigLoop = ({ k, src, poster, alt, cap, tall }: { k?: string; src?: string; poster?: string; alt: string; cap: ReactNode; tall?: boolean }) => (
  <div className={tall ? "rc-tall" : undefined}>
    <Figure caption={cap}>
      <Loop src={k ? m(k) : src!} poster={k ? m(`${k}-poster`) : poster!} label={alt} fit={tall ? "contain" : undefined} />
    </Figure>
  </div>
);
export const FigImg = ({ src, alt, cap, ar }: { src: string; alt: string; cap: ReactNode; ar?: string }) => (
  <Figure caption={cap}><img src={src} alt={alt} loading="lazy" decoding="async" style={ar ? css({ "--ar": ar }) : undefined} /></Figure>
);

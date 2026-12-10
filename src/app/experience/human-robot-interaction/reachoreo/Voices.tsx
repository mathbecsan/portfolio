import type { CSSProperties, ReactNode } from "react";

/* "Voices from the gallery" + "Playtest feedback" on a light panel: short voices with a small geometric robot
 * for each person (decorative), a reflection bar, other notes, and what surprised me most. */

export type Icon = "capsule" | "triangle" | "block" | "target" | "cart";
export type VoiceItem = { who: string; role?: string; say: ReactNode; c: string; icon: Icon };

const R = "#E63A2E", Y = "#F5C400", B = "#1747C9", K = "#111", W = "#fff";

function Bot({ icon }: { icon: Icon }) {
  const svg = (children: ReactNode) => <svg className="rc-vx__bot" viewBox="0 0 100 110" aria-hidden="true" focusable="false">{children}</svg>;
  switch (icon) {
    case "capsule": return svg(<>
      <line x1="58" y1="24" x2="68" y2="8" stroke={K} strokeWidth="4" /><circle cx="70" cy="8" r="7" fill={Y} />
      <path d="M22 50a28 28 0 0 1 56 0v20H22z" fill={B} /><path d="M22 70h56v8a28 28 0 0 1-56 0z" fill={R} />
      <rect x="36" y="48" width="8" height="8" fill={W} /><rect x="56" y="48" width="8" height="8" fill={W} /></>);
    case "triangle": return svg(<>
      <line x1="50" y1="14" x2="50" y2="32" stroke={K} strokeWidth="4" /><circle cx="50" cy="12" r="7" fill={B} />
      <path d="M50 30 92 100H8z" fill={Y} /><rect x="30" y="64" width="40" height="16" fill={K} />
      <rect x="36" y="69" width="7" height="6" fill={W} /><rect x="57" y="69" width="7" height="6" fill={W} /></>);
    case "block": return svg(<>
      <path d="M52 44a22 22 0 0 1 40 0v12H52z" fill={B} />
      <rect x="10" y="44" width="62" height="56" rx="12" fill={Y} />
      <rect x="27" y="66" width="8" height="8" fill={K} /><rect x="49" y="66" width="8" height="8" fill={K} /></>);
    case "target": return svg(<>
      <circle cx="50" cy="56" r="42" fill={B} /><circle cx="50" cy="56" r="32" fill={W} /><circle cx="50" cy="56" r="24" fill={R} />
      <rect x="38" y="51" width="8" height="8" fill={W} /><rect x="55" y="51" width="8" height="8" fill={W} /></>);
    case "cart": return svg(<>
      <line x1="50" y1="18" x2="50" y2="40" stroke={K} strokeWidth="4" /><circle cx="50" cy="14" r="8" fill={Y} />
      <rect x="14" y="40" width="72" height="50" rx="5" fill={B} />
      <rect x="34" y="56" width="8" height="8" fill={W} /><rect x="58" y="56" width="8" height="8" fill={W} />
      <ellipse cx="30" cy="94" rx="12" ry="9" fill={Y} /><ellipse cx="70" cy="94" rx="12" ry="9" fill={Y} /></>);
  }
}

const cv = (o: Record<string, string>) => o as CSSProperties;

function Card({ v }: { v: VoiceItem }) {
  return (
    <li className="rc-vx__card" style={cv({ "--c": v.c })}>
      <Bot icon={v.icon} />
      <div>
        <h4>{v.who}</h4>
        {v.role && <p className="rc-vx__role">{v.role}</p>}
        <p className="rc-vx__say">{v.say}</p>
      </div>
    </li>
  );
}

export function VoicesPanel({ gallery, reflection, playtests, notes, surprise, funFact }: {
  gallery: VoiceItem[]; reflection: ReactNode; playtests: VoiceItem[]; notes: ReactNode; surprise: ReactNode; funFact?: ReactNode;
}) {
  return (
    <div className="rc-vx">
      <div className="rc-vx__top">
        <h3 className="rc-vx__h">Voices from the gallery</h3>
        <p className="rc-vx__tag">The headset is private, but the dancing is shared.</p>
        <span className="rc-vx__dots" aria-hidden="true"><i /><i /><i /></span>
      </div>
      <div className="rc-vx__box">
        <ul className="rc-vx__row rc-vx__row--2">{gallery.map((v) => <Card key={v.who} v={v} />)}</ul>
        <p className="rc-vx__bar rc-vx__bar--y"><b>Design reflection</b><span>{reflection}</span></p>
      </div>

      <h3 className="rc-vx__h rc-vx__h--dot"><i aria-hidden="true" />Playtest feedback</h3>
      <div className="rc-vx__box">
        <ul className="rc-vx__row rc-vx__row--3">{playtests.map((v) => <Card key={v.who} v={v} />)}</ul>
        <p className="rc-vx__bar"><b>Other playtest notes</b><span>{notes}</span></p>
      </div>
      <p className="rc-vx__bar rc-vx__bar--b"><b>What surprised me most</b><span>{surprise}</span></p>
      {funFact && <p className="rc-vx__bar rc-vx__bar--fun"><b>Fun fact</b><span>{funFact}</span></p>}
    </div>
  );
}

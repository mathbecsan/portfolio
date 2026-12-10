import type { CSSProperties, ReactNode } from "react";

/* 4.1 as a visual tool board: each group is a colored band of tiles. A tile is an original pictogram (not a
 * brand logo), the tool's name linking to its official page, and a few words on why it was used. */

export type Glyph =
  | "cube" | "headset" | "body" | "pointer" | "blocks" | "record" | "spark" | "robot" | "smile" | "arm" | "leaf"
  | "wheel" | "shapes" | "mesh" | "mocap" | "figure" | "wave" | "note" | "code" | "eye" | "globe" | "server"
  | "chat" | "mic" | "heart" | "film" | "pen" | "branch";

export type Tool = { name: string; why: ReactNode; href?: string; g: Glyph };
export type ToolGroup = { title: string; color: string; tools: Tool[] };

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function G({ g }: { g: Glyph }) {
  const p: Record<Glyph, ReactNode> = {
    cube: <><path {...S} d="M16 4 27 10v12L16 28 5 22V10z" /><path {...S} d="M5 10l11 6 11-6M16 16v12" /></>,
    headset: <><rect {...S} x="4" y="10" width="24" height="12" rx="4" /><circle cx="11" cy="16" r="2.4" fill="currentColor" /><circle cx="21" cy="16" r="2.4" fill="currentColor" /></>,
    body: <><circle cx="16" cy="6" r="3" fill="currentColor" /><path {...S} d="M16 10v9M8 13l8 2 8-2M12 28l4-9 4 9" /></>,
    pointer: <><path {...S} d="M7 5l16 9-7 2-3 7z" /><path {...S} d="M16 16l8 8" /></>,
    blocks: <><rect {...S} x="4" y="16" width="11" height="11" /><rect {...S} x="17" y="16" width="11" height="11" /><rect {...S} x="10.5" y="4" width="11" height="11" /></>,
    record: <><rect {...S} x="3" y="8" width="19" height="16" rx="2" /><path {...S} d="M22 13l7-4v14l-7-4" /><circle cx="12.5" cy="16" r="3" fill="currentColor" /></>,
    spark: <><path {...S} d="M16 3v8M16 21v8M3 16h8M21 16h8" /><path {...S} d="M16 11l2 5-2 5-2-5z" /></>,
    robot: <><rect {...S} x="6" y="9" width="20" height="14" rx="6" /><circle cx="12" cy="16" r="2.2" fill="currentColor" /><circle cx="20" cy="16" r="2.2" fill="currentColor" /><path {...S} d="M11 9 9 3M21 9l2-6M10 27h12" /></>,
    smile: <><circle {...S} cx="16" cy="16" r="12" /><circle cx="11.5" cy="13" r="1.8" fill="currentColor" /><circle cx="20.5" cy="13" r="1.8" fill="currentColor" /><path {...S} d="M10 19c3 4 9 4 12 0" /></>,
    arm: <><path {...S} d="M8 28V4M8 10h14v6" /><path {...S} d="M19 16h6M4 28h8" /></>,
    leaf: <><path {...S} d="M6 26C6 12 14 6 27 5c0 13-7 21-21 21z" /><path {...S} d="M6 26 18 14" /></>,
    wheel: <><circle {...S} cx="10" cy="22" r="6" /><circle {...S} cx="22" cy="22" r="6" /><path {...S} d="M5 14h22l-4-8H9z" /></>,
    shapes: <><circle {...S} cx="10" cy="10" r="6" /><rect {...S} x="17" y="17" width="11" height="11" /><path {...S} d="M22 4l6 9h-12z" /></>,
    mesh: <><path {...S} d="M4 24 16 4l12 20zM10 14h12M16 4v20M4 24l12-10 12 10" /></>,
    mocap: <><circle cx="16" cy="5" r="2.5" fill="currentColor" /><circle cx="8" cy="12" r="2.5" fill="currentColor" /><circle cx="24" cy="12" r="2.5" fill="currentColor" /><circle cx="16" cy="17" r="2.5" fill="currentColor" /><circle cx="11" cy="27" r="2.5" fill="currentColor" /><circle cx="21" cy="27" r="2.5" fill="currentColor" /><path {...S} strokeDasharray="2 3" d="M16 5v12M8 12l8 5 8-5M11 27l5-10 5 10" /></>,
    figure: <><circle cx="17" cy="5" r="3" fill="currentColor" /><path {...S} d="M17 9l-2 9 6 10M15 18l-6 8M6 10l9 1 9-5" /></>,
    wave: <path {...S} d="M3 16h3l3-8 4 16 4-20 4 18 3-6h5" />,
    note: <><path {...S} d="M12 24V6l14-3v18" /><circle cx="8.5" cy="24" r="3.5" fill="currentColor" /><circle cx="22.5" cy="21" r="3.5" fill="currentColor" /></>,
    code: <path {...S} d="M11 8 3 16l8 8M21 8l8 8-8 8M18 5l-4 22" />,
    eye: <><path {...S} d="M3 16s5-9 13-9 13 9 13 9-5 9-13 9S3 16 3 16z" /><circle cx="16" cy="16" r="4" fill="currentColor" /></>,
    globe: <><circle {...S} cx="16" cy="16" r="12" /><path {...S} d="M4 16h24M16 4c-6 7-6 17 0 24M16 4c6 7 6 17 0 24" /></>,
    server: <><rect {...S} x="5" y="5" width="22" height="9" rx="2" /><rect {...S} x="5" y="18" width="22" height="9" rx="2" /><circle cx="10" cy="9.5" r="1.6" fill="currentColor" /><circle cx="10" cy="22.5" r="1.6" fill="currentColor" /></>,
    chat: <path {...S} d="M5 6h22v15H14l-6 6v-6H5z" />,
    mic: <><rect {...S} x="11" y="3" width="10" height="16" rx="5" /><path {...S} d="M6 15c0 6 4 9 10 9s10-3 10-9M16 24v5" /></>,
    heart: <path {...S} d="M16 27S4 19 4 11a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 16-12 16zM8 15h4l2-4 3 7 2-3h5" />,
    film: <><rect {...S} x="4" y="5" width="24" height="22" rx="2" /><path {...S} d="M4 11h24M4 21h24M10 5v6M16 5v6M22 5v6M10 21v6M16 21v6M22 21v6" /></>,
    pen: <><path {...S} d="M6 26l3-9L21 5l6 6-12 12z" /><path {...S} d="M18 8l6 6" /></>,
    branch: <><circle {...S} cx="9" cy="6" r="3" /><circle {...S} cx="9" cy="26" r="3" /><circle {...S} cx="23" cy="10" r="3" /><path {...S} d="M9 9v14M23 13c0 6-8 6-12 10" /></>,
  };
  return <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">{p[g]}</svg>;
}

const cv = (o: Record<string, string>) => o as CSSProperties;

export function ToolBoard({ groups }: { groups: ToolGroup[] }) {
  const total = groups.reduce((n, g) => n + g.tools.length, 0);
  return (
    <div className="rc-tb">
      <div className="rc-tb__key" aria-hidden="true">
        {groups.map((g) => <span key={g.title} style={cv({ "--c": g.color })}><i />{g.title}</span>)}
        <b>{total} tools</b>
      </div>
      {groups.map((g) => (
        <section key={g.title} className="rc-tb__group" style={cv({ "--c": g.color, "--f": /yellow/i.test(g.color) ? "var(--ink)" : "#fff" })} aria-label={g.title}>
          <h4><i aria-hidden="true" />{g.title}<small>{g.tools.length}</small></h4>
          <ul>
            {g.tools.map((t) => {
              const inner = <><span className="rc-tb__ico"><G g={t.g} /></span><span className="rc-tb__txt"><b>{t.name}{t.href && <em aria-hidden="true"> ↗</em>}</b><small>{t.why}</small></span></>;
              return (
                <li key={t.name}>
                  {t.href
                    ? <a className="rc-tb__tile" href={t.href} target="_blank" rel="noreferrer">{inner}<span className="rc-sr"> (opens the official site)</span></a>
                    : <div className="rc-tb__tile">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

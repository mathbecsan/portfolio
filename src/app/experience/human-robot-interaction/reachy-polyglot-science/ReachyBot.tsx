/* Reachy Mini as a line drawing: a white rounded head with two big camera-lens eyes and two springy antennas,
 * on a tapered white body. It acts out the gesture tags our agent emits (see BODY on the page). The poses are CSS only,
 * so the drawing can be server-rendered; with reduced motion each gesture holds one still pose. */
export type Gesture = "idle" | "hello" | "nods" | "laughs" | "happy" | "thinking" | "heartbeat" | "sleep";

export default function ReachyBot({ gesture = "idle", bpm = 72, className = "", title }: { gesture?: Gesture; bpm?: number; className?: string; title?: string }) {
  return (
    <svg className={`rb is-${gesture} ${className}`} viewBox="0 0 200 220" style={{ ["--beat" as string]: `${(60 / bpm).toFixed(3)}s` }}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <ellipse cx="100" cy="208" rx="62" ry="7" className="rb__shadow" />
      <path className="rb__body" d="M64 150 H136 Q142 150 143 156 L150 198 Q151 206 143 206 H57 Q49 206 50 198 L57 156 Q58 150 64 150 Z" />
      <path className="rb__seam" d="M62 176 H138" />
      <g className="rb__head">
        <g className="rb__ant rb__ant--l"><path d="M82 74 Q74 50 66 22" /><circle cx="66" cy="20" r="4.5" /></g>
        <g className="rb__ant rb__ant--r"><path d="M118 74 Q126 50 134 22" /><circle cx="134" cy="20" r="4.5" /></g>
        <rect className="rb__skull" x="40" y="70" width="120" height="82" rx="40" />
        <g className="rb__eyes">
          <g className="rb__eye"><circle cx="77" cy="110" r="17" className="rb__lens" /><circle cx="77" cy="110" r="9" className="rb__iris" /><circle cx="72" cy="104" r="3.4" className="rb__glint" /></g>
          <g className="rb__eye"><circle cx="123" cy="110" r="17" className="rb__lens" /><circle cx="123" cy="110" r="9" className="rb__iris" /><circle cx="118" cy="104" r="3.4" className="rb__glint" /></g>
        </g>
      </g>
    </svg>
  );
}

export const REACHY_CSS = `
  .rb { display: block; width: 100%; height: auto; overflow: visible; --line: #1F2937; }
  .rb__shadow { fill: rgba(0,0,0,0.18); }
  .rb__body, .rb__skull { fill: #F7F6F2; stroke: var(--line); stroke-width: 3; }
  .rb__seam { stroke: rgba(31,41,55,0.25); stroke-width: 2; }
  .rb__ant path { fill: none; stroke: var(--line); stroke-width: 3.2; stroke-linecap: round; }
  .rb__ant circle { fill: var(--rb-tip, var(--bauhaus-red, #E63329)); stroke: var(--line); stroke-width: 2; }
  .rb__lens { fill: #15171C; stroke: var(--line); stroke-width: 2; }
  .rb__iris { fill: #2B3240; }
  .rb__glint { fill: #fff; }
  .rb__head, .rb__ant, .rb__eye { transform-box: view-box; transition: transform 0.45s cubic-bezier(.3,.7,.3,1); }
  .rb__head { transform-origin: 100px 150px; }
  .rb__ant--l { transform-origin: 82px 74px; } .rb__ant--r { transform-origin: 118px 74px; }
  .rb__eye:first-child { transform-origin: 77px 110px; } .rb__eye:last-child { transform-origin: 123px 110px; }

  .rb.is-nods .rb__head { animation: rb-nod 0.62s ease-in-out infinite; }
  .rb.is-laughs .rb__head { animation: rb-laugh 0.26s ease-in-out infinite alternate; }
  .rb.is-laughs .rb__ant--l { animation: rb-wobble-l 0.26s ease-in-out infinite alternate; }
  .rb.is-laughs .rb__ant--r { animation: rb-wobble-r 0.26s ease-in-out infinite alternate; }
  .rb.is-happy .rb__ant--l { animation: rb-wig-l 0.36s ease-in-out infinite alternate; }
  .rb.is-happy .rb__ant--r { animation: rb-wig-r 0.36s ease-in-out infinite alternate; }
  .rb.is-thinking .rb__head { animation: rb-think 1.3s ease-in-out infinite alternate; }
  .rb.is-thinking .rb__eye { transform: translate(-3px, -4px); }
  .rb.is-heartbeat .rb__ant--l { animation: rb-beat-l var(--beat) linear infinite; }
  .rb.is-heartbeat .rb__ant--r { animation: rb-beat-r var(--beat) linear infinite; }
  .rb.is-sleep .rb__head { transform: translateY(10px) rotate(7deg); }
  .rb.is-sleep .rb__ant--l { transform: rotate(-38deg); } .rb.is-sleep .rb__ant--r { transform: rotate(30deg); }
  .rb.is-sleep .rb__eye { transform: scaleY(0.12); }
  .rb.is-hello .rb__ant--l { animation: rb-wig-l 0.18s ease-in-out 4 alternate; }
  .rb.is-hello .rb__ant--r { animation: rb-wig-r 0.18s ease-in-out 4 alternate; }

  @keyframes rb-nod { 0%, 100% { transform: none; } 40% { transform: translateY(6px) rotate(-2deg); } }
  @keyframes rb-laugh { from { transform: translateY(0); } to { transform: translateY(-7px) rotate(1.5deg); } }
  @keyframes rb-wobble-l { from { transform: rotate(-4deg); } to { transform: rotate(6deg); } }
  @keyframes rb-wobble-r { from { transform: rotate(4deg); } to { transform: rotate(-6deg); } }
  @keyframes rb-wig-l { from { transform: rotate(-22deg); } to { transform: rotate(-4deg); } }
  @keyframes rb-wig-r { from { transform: rotate(22deg); } to { transform: rotate(4deg); } }
  @keyframes rb-think { from { transform: rotate(-5deg); } to { transform: rotate(4deg) translateY(2px); } }
  @keyframes rb-beat-l { 0%, 30%, 100% { transform: none; } 8% { transform: rotate(-12deg); } 18% { transform: rotate(-5deg); } }
  @keyframes rb-beat-r { 0%, 30%, 100% { transform: none; } 8% { transform: rotate(12deg); } 18% { transform: rotate(5deg); } }

  @media (prefers-reduced-motion: reduce) {
    .rb *, .rb.is-hello * { animation: none !important; transition: none !important; }
    .rb.is-nods .rb__head { transform: translateY(5px); }
    .rb.is-laughs .rb__head { transform: translateY(-5px) rotate(1.5deg); }
    .rb.is-happy .rb__ant--l, .rb.is-hello .rb__ant--l { transform: rotate(-18deg); } .rb.is-happy .rb__ant--r, .rb.is-hello .rb__ant--r { transform: rotate(18deg); }
    .rb.is-thinking .rb__head { transform: rotate(-5deg); }
    .rb.is-heartbeat .rb__ant--l { transform: rotate(-8deg); } .rb.is-heartbeat .rb__ant--r { transform: rotate(8deg); }
  }
`;

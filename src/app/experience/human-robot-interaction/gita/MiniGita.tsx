/* A small Gita, drawn from the footage: a chartreuse shell, rounder than a box, riding between two big wheels
 * with white rims. "top" is seen from above, nose toward +x (rotate the group to steer it); "front" faces you.
 * Units are px at size 1; the group is centred on the robot, so place it with translate(). */
const SHELL = "#D4E43A", SHADE = "#A9B82A", TYRE = "#2A2B24", RIM = "#F4F2EA";

export function MiniGitaTop({ x = 0, y = 0, heading = 0, size = 1, lit = true }: { x?: number; y?: number; heading?: number; size?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${heading}) scale(${size})`}>
      <ellipse cx="1" cy="1.5" rx="15" ry="14" fill="rgba(0,0,0,0.28)" />
      {/* wheels: left and right of the direction of travel */}
      <rect x="-9" y="-15.5" width="18" height="6" rx="3" fill={TYRE} />
      <rect x="-9" y="9.5" width="18" height="6" rx="3" fill={TYRE} />
      <rect x="-7" y="-14" width="14" height="1.6" rx="0.8" fill={RIM} />
      <rect x="-7" y="12.4" width="14" height="1.6" rx="0.8" fill={RIM} />
      {/* shell */}
      <rect x="-12" y="-10.5" width="24" height="21" rx="9" fill={SHELL} stroke={SHADE} strokeWidth="1.2" />
      <path d="M8 -6.5 Q12 0 8 6.5" fill="none" stroke={SHADE} strokeWidth="1.6" strokeLinecap="round" />
      {/* the light on top (green when paired) */}
      <circle cx="-1.5" cy="0" r="3.2" fill={lit ? "#4BFF6B" : "#E4A23A"} stroke="#0E0F0A" strokeWidth="0.8" />
    </g>
  );
}

export function MiniGitaFront({ x = 0, y = 0, size = 1 }: { x?: number; y?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="0" cy="17" rx="17" ry="2.6" fill="rgba(0,0,0,0.25)" />
      <rect x="-14" y="-15" width="28" height="30" rx="11" fill={SHELL} stroke={SHADE} strokeWidth="1.2" />
      <path d="M-9 -10 Q0 -14 9 -10" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="-6" y="-3" width="12" height="5" rx="2.5" fill="#0E0F0A" opacity="0.75" />
      {/* the big side wheels, rims toward the camera */}
      <path d="M-14 1 A 9 9 0 0 0 -11 15" fill="none" stroke={RIM} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M14 1 A 9 9 0 0 1 11 15" fill="none" stroke={RIM} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );
}

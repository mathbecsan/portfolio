"use client";
/* Small shared pieces: a tiny SVG marker and the game's sounds. */

/** A 4×4 marker drawn with its black frame (and optionally its white margin). Bits: 16 chars, "1" = white. */
export function MiniMarker({ bits, margin = true, label, flag = [] }: { bits: string; margin?: boolean; label?: string; flag?: number[] }) {
  const o = margin ? 1 : 0, size = 6 + 2 * o;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} shapeRendering="crispEdges">
      <rect width={size} height={size} fill={margin ? "#fff" : "#0B0C1A"} />
      <rect x={o} y={o} width={6} height={6} fill="#0B0C1A" />
      {[...bits].map((b, d) => b === "1"
        ? <rect key={d} x={o + 1 + (d % 4)} y={o + 1 + Math.floor(d / 4)} width={1} height={1} fill="#fff" />
        : null)}
      {flag.map((d) => <rect key={`f${d}`} x={o + 1 + (d % 4) + 0.08} y={o + 1 + Math.floor(d / 4) + 0.08} width={0.84} height={0.84} fill="none" stroke="#FF4D4D" strokeWidth={0.16} />)}
    </svg>
  );
}

/* Sounds: short synthesized blips, created on first use (browsers only allow audio after a tap or key press). */
let ctx: AudioContext | null = null;
function tone(freq: number, at: number, dur: number, type: OscillatorType = "sine", gain = 0.05) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + at);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + at + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + dur + 0.02);
}
export type Sound = "tick" | "tock" | "ok" | "no" | "whoosh";
export function play(kind: Sound) {
  try {
    if (!ctx) { const A = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; ctx = new A(); }
    if (ctx.state === "suspended") ctx.resume();
    if (kind === "tick") tone(1180, 0, 0.06, "triangle", 0.04);
    if (kind === "tock") tone(620, 0, 0.07, "triangle", 0.045);
    if (kind === "ok") [523, 659, 784, 1047].forEach((f, k) => tone(f, k * 0.075, 0.32, "triangle", 0.05));
    if (kind === "no") { tone(196, 0, 0.18, "square", 0.025); tone(185, 0.12, 0.22, "square", 0.025); }
    if (kind === "whoosh") { [220, 330, 440, 660].forEach((f, k) => tone(f, k * 0.05, 0.12, "sine", 0.018)); }
  } catch {}
}

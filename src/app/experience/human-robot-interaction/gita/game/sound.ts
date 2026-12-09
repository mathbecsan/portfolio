/* Chiptune sound cues, synthesized with Web Audio (no files). They try out the cues the case study asks for:
 * a soft tick while Gita follows ("I see you"), a falling two-tone when it loses you ("I lost you"),
 * and a rising one when it finds you again. */
let ctx: AudioContext | null = null;
let muted = false;

export function initAudio() {
  if (ctx) { void ctx.resume(); return; }
  try { ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)(); } catch { ctx = null; }
}
export const setMuted = (m: boolean) => { muted = m; if (m) stopMusic(); };

function tone(freq: number, dur: number, type: OscillatorType = "square", vol = 0.08, at = 0, slide?: number) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur: number, vol = 0.12) {
  if (!ctx || muted) return;
  const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = vol; s.buffer = b; s.connect(g).connect(ctx.destination); s.start();
}

export const sfx = {
  select: () => { tone(660, 0.06); tone(990, 0.08, "square", 0.07, 0.06); },
  move: () => tone(520, 0.04, "square", 0.04),
  tick: () => tone(1400, 0.025, "triangle", 0.025),          // "I see you": Gita's footstep
  chip: () => { tone(988, 0.05, "square", 0.06); tone(1319, 0.09, "square", 0.06, 0.05); },
  pivot: () => tone(300, 0.04, "triangle", 0.03, 0, 420),
  lostSight: () => { tone(740, 0.09, "square", 0.06); tone(494, 0.14, "square", 0.06, 0.09); }, // "I lost you"
  foundSight: () => { tone(494, 0.06, "square", 0.05); tone(740, 0.1, "square", 0.05, 0.06); },
  warn: () => tone(220, 0.07, "square", 0.05),
  dock: () => tone(880, 0.1, "triangle", 0.07),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.14, "square", 0.06, i * 0.09)),
  lose: () => { tone(440, 0.45, "sawtooth", 0.05, 0, 110); noise(0.18, 0.06); },
  crash: () => { noise(0.3, 0.16); tone(160, 0.3, "square", 0.06, 0, 60); },
  unlock: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.08, "square", 0.05, i * 0.05)),
  star: (k: number) => tone(880 + k * 220, 0.12, "square", 0.06),
  wait: () => tone(330, 0.05, "triangle", 0.04),
};

/* A quiet two-voice loop while you play: bass on the beat, an arpeggio on top. Different key per room. */
let timer: number | null = null, beat = 0;
const ROOTS = [110, 98, 123.5, 87.3, 82.4, 103.8];
const ARP = [0, 7, 12, 7, 3, 7, 12, 15], BASS = [0, 0, -5, -3];
export function startMusic(room: number) {
  stopMusic(); if (!ctx || muted) return;
  const root = ROOTS[room % ROOTS.length], st = (n: number) => root * Math.pow(2, n / 12);
  beat = 0;
  timer = window.setInterval(() => {
    if (!ctx || muted) return;
    const b = beat++;
    tone(st(ARP[b % 8] + 12), 0.09, "square", 0.018);
    if (b % 2 === 0) tone(st(BASS[Math.floor(b / 8) % 4]), 0.2, "triangle", 0.05);
  }, 150);
}
export function stopMusic() { if (timer !== null) { window.clearInterval(timer); timer = null; } }

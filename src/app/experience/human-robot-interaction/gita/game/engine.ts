/* Keep Up, Gita! — game rules, kept free of rendering so they can be tested headless.
 * Each rule comes from something I saw Gita do on camera:
 *  - it replays my route instead of cutting across  → Gita walks your exact trail
 *  - it spins in place before it changes direction   → every turn costs a pause, U-turns cost more
 *  - it waits when furniture hides me                → walls and armchair backs block its view; lose sight too long and it's lost
 *  - once it stopped beside me, it stayed stopped    → stand still too long and the pairing drops
 *  - it drove its wheel into a table foot            → moving carts and chairs cross your old path; Gita can't dodge them
 * Units: tiles. A tile's centre is at integer (col, row). */

export type Dir = 0 | 1 | 2 | 3; // up, right, down, left
export const DX = [0, 1, 0, -1];
export const DY = [-1, 0, 1, 0];
const opposite = (d: Dir) => ((d + 2) % 4) as Dir;
/* Input: a direction, -1 for "no new input" (keep walking), or WAIT to stop at the next tile. */
export const WAIT = 4;
export type Input = Dir | -1 | typeof WAIT;

export const RULES = {
  playerSpeed: 4.0,   // tiles per second
  gitaSpeed: 4.0,
  gitaCatchUp: 6.0,   // when it has fallen behind, it hurries
  catchUpAt: 2.2,     // trail distance (tiles) where it starts hurrying
  gap: 1.5,           // how far behind you it likes to ride
  pivot90: 0.15,      // seconds spent turning in place
  pivot180: 0.35,
  stopLimit: 1.2,     // seconds you can stand still
  sightLimit: 1.5,    // seconds Gita can go without seeing you
  lostGap: 7,         // trail distance at which it gives up
  crashRadius: 0.72,
  dockRadius: 1.25,
};
export type Rules = typeof RULES;

export type Character = {
  id: "mathias" | "yalcin" | "catie"; name: string; tag: string;
  speed: number; stopLimit: number; chipValue: number; blurb: string;
};
export const CHARACTERS: Character[] = [
  { id: "mathias", name: "Mathias", tag: "Balanced", speed: 4.0, stopLimit: 1.2, chipValue: 100, blurb: "Walks at Gita's pace. Normal patience." },
  { id: "yalcin", name: "Yalcin", tag: "Steady", speed: 3.6, stopLimit: 1.6, chipValue: 100, blurb: "Slower, so Gita keeps up easily. Can pause longer." },
  { id: "catie", name: "Catie", tag: "Quick", speed: 4.5, stopLimit: 0.9, chipValue: 150, blurb: "Fast and hard to follow. Chips pay more." },
];

export type Theme = "hall" | "atrium" | "kitchen" | "lounge" | "night" | "floor";
export type MoverDef = { x: number; y: number; axis: "x" | "y"; min: number; max: number; speed: number; kind: "cart" | "chair" };
export type LevelDef = {
  name: string; place: string; theme: Theme; tip: string; map: string[]; movers?: MoverDef[];
  need?: number;          // chips to collect before the dock opens
  par: number;            // seconds for the time star
  rules?: Partial<Rules>; // per-room tweaks
  dark?: boolean;         // lights off: Gita only sees you up close
};
export type Mover = MoverDef & { dir: 1 | -1 };

export type LoseReason = "stopped" | "sight" | "behind" | "crash";
export type GameEvent = "start" | "chip" | "unlock" | "pivot" | "gstep" | "sightLost" | "sightFound" | "dock" | "won" | "lost";

export type State = {
  level: LevelDef; char: Character; r: Rules; grid: string[]; w: number; h: number;
  p: { x: number; y: number; tx: number; ty: number; dir: Dir | -1; face: Dir; want: Input; moving: boolean; walk: number };
  trail: { x: number; y: number }[];
  g: { x: number; y: number; i: number; heading: Dir; pivot: number; moving: boolean; turnTo: Dir };
  movers: Mover[];
  chips: Set<string>; chipTotal: number; got: number; need: number;
  time: number; started: boolean; docked: boolean;
  stopT: number; sightT: number; sees: boolean; gapTiles: number;
  status: "ready" | "play" | "won" | "lost"; reason?: LoseReason;
  events: GameEvent[];
};

/* Movement and sight, per tile character. */
export const walkable = (c: string) => c === "." || c === "S" || c === "E" || c === "*";
const blocksSight = (c: string) => c === "#" || c === "A";
/* In the dark Gita's camera only reaches this far (tiles). */
export const DARK_RANGE = 3.2;

export function makeState(level: LevelDef, char: Character = CHARACTERS[0]): State {
  const grid = level.map;
  let sx = 1, sy = 1;
  const chips = new Set<string>();
  grid.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === "S") { sx = x; sy = y; }
    if (c === "*") chips.add(`${x},${y}`);
  }));
  // Gita starts paired at your feet, facing the first open side.
  let heading: Dir = 2;
  for (const d of [2, 1, 3, 0] as Dir[]) if (walkable(grid[sy + DY[d]]?.[sx + DX[d]] ?? "#")) { heading = d; break; }
  return {
    level, char, r: { ...RULES, ...level.rules, playerSpeed: char.speed, stopLimit: char.stopLimit },
    grid, w: grid[0].length, h: grid.length,
    p: { x: sx, y: sy, tx: sx, ty: sy, dir: -1, face: 2, want: -1, moving: false, walk: 0 },
    trail: [{ x: sx, y: sy }],
    g: { x: sx, y: sy, i: 1, heading, pivot: 0, moving: false, turnTo: heading },
    movers: (level.movers ?? []).map((m) => ({ ...m, dir: 1 })),
    chips, chipTotal: chips.size, got: 0, need: Math.min(level.need ?? 0, chips.size),
    time: 0, started: false, docked: false,
    stopT: 0, sightT: 0, sees: true, gapTiles: 1,
    status: "ready", events: [],
  };
}

export const dockOpen = (s: State) => s.got >= s.need;

const tile = (s: State, x: number, y: number) => s.grid[y]?.[x] ?? "#";
const open = (s: State, x: number, y: number) => walkable(tile(s, x, y));

/* Line of sight from Gita to you, sampled every fifth of a tile. Tall carts block it too. */
export function canSee(s: State) {
  const { x: ax, y: ay } = s.g, { x: bx, y: by } = s.p;
  const dist = Math.hypot(bx - ax, by - ay);
  if (s.level.dark && dist > DARK_RANGE) return false;
  const n = Math.max(1, Math.ceil(dist / 0.2));
  for (let k = 1; k < n; k++) {
    const x = ax + ((bx - ax) * k) / n, y = ay + ((by - ay) * k) / n;
    if (blocksSight(tile(s, Math.round(x), Math.round(y)))) return false;
    for (const m of s.movers) if (m.kind === "cart" && Math.abs(m.x - x) < 0.45 && Math.abs(m.y - y) < 0.45) return false;
  }
  return true;
}

/* Distance along the trail from Gita to you. */
function trailGap(s: State) {
  const t = s.trail; let d = 0, x = s.g.x, y = s.g.y;
  for (let k = s.g.i; k < t.length; k++) { d += Math.abs(t[k].x - x) + Math.abs(t[k].y - y); x = t[k].x; y = t[k].y; }
  return d + Math.abs(s.p.x - x) + Math.abs(s.p.y - y);
}

function lose(s: State, r: LoseReason) { if (s.status === "play") { s.status = "lost"; s.reason = r; s.events.push("lost"); } }

function movePlayer(s: State, dt: number) {
  const p = s.p;
  let left = s.r.playerSpeed * dt;
  // Reversing is allowed mid-tile, like turning on your heel.
  if (p.dir >= 0 && p.want === opposite(p.dir as Dir) && (p.x !== p.tx || p.y !== p.ty)) {
    p.tx -= DX[p.dir]; p.ty -= DY[p.dir]; p.dir = p.face = p.want as Dir;
  }
  let moved = false;
  while (left > 1e-9) {
    if (p.x === p.tx && p.y === p.ty) {
      if (tile(s, p.x, p.y) === "E" && s.started && dockOpen(s)) { p.dir = -1; break; } // you're on the dock
      if (p.want === WAIT) { p.dir = -1; break; }
      if (p.want >= 0 && open(s, p.x + DX[p.want], p.y + DY[p.want])) p.dir = p.want as Dir;
      else if (p.dir >= 0 && !open(s, p.x + DX[p.dir], p.y + DY[p.dir])) p.dir = -1;
      if (p.dir < 0) break;
      p.face = p.dir as Dir; p.tx = p.x + DX[p.dir]; p.ty = p.y + DY[p.dir];
    }
    const d = p.dir as Dir, rem = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y), step = Math.min(rem, left);
    p.x += DX[d] * step; p.y += DY[d] * step; left -= step; moved = true;
    if (step >= rem - 1e-9) {
      p.x = p.tx; p.y = p.ty;
      const last = s.trail[s.trail.length - 1];
      if (last.x !== p.x || last.y !== p.y) s.trail.push({ x: p.x, y: p.y });
      const key = `${p.x},${p.y}`;
      if (s.chips.has(key)) {
        s.chips.delete(key); s.got++; s.events.push("chip");
        if (s.need > 0 && s.got === s.need) s.events.push("unlock");
      }
    }
  }
  p.moving = moved;
  if (moved) p.walk += dt;
}

function moveGita(s: State, dt: number) {
  const g = s.g, t = s.trail, R = s.r;
  s.gapTiles = trailGap(s);
  g.moving = false;
  if (g.pivot > 0) { g.pivot = Math.max(0, g.pivot - dt); if (g.pivot === 0) g.heading = g.turnTo; return; }
  if (s.gapTiles <= R.gap && !s.docked) return; // close enough: it waits for you
  let left = (s.gapTiles > R.catchUpAt ? R.gitaCatchUp : R.gitaSpeed) * dt;
  const stopAt = s.docked ? 0 : R.gap;
  while (left > 1e-9 && g.i < t.length) {
    const n = t[g.i];
    if (g.x === n.x && g.y === n.y) { g.i++; continue; }
    const dir = (n.x > g.x ? 1 : n.x < g.x ? 3 : n.y > g.y ? 2 : 0) as Dir;
    if (dir !== g.heading) { // spin in place first
      g.turnTo = dir; g.pivot = dir === opposite(g.heading) ? R.pivot180 : R.pivot90; s.events.push("pivot"); return;
    }
    const rem = Math.abs(n.x - g.x) + Math.abs(n.y - g.y);
    const slack = Math.max(0, trailGap(s) - stopAt);
    const step = Math.min(rem, left, slack);
    if (step <= 1e-9) break;
    g.x += DX[dir] * step; g.y += DY[dir] * step; left -= step; g.moving = true;
    if (step >= rem - 1e-9) { g.x = n.x; g.y = n.y; g.i++; s.events.push("gstep"); }
  }
  // Drop trail Gita has already driven, so the array stays small.
  if (g.i > 64) { s.trail.splice(0, g.i - 1); g.i = 1; }
}

function moveMovers(s: State, dt: number) {
  for (const m of s.movers) {
    const k = m.axis;
    m[k] += m.dir * m.speed * dt;
    if (m[k] > m.max) { m[k] = m.max; m.dir = -1; }
    if (m[k] < m.min) { m[k] = m.min; m.dir = 1; }
  }
}

/* Advance the game by dt seconds. `want` is the direction the player is holding or last pressed. */
export function step(s: State, want: Input, dt: number) {
  s.events.length = 0;
  if (s.status === "won" || s.status === "lost") return s;
  const R = s.r;
  s.p.want = want;
  moveMovers(s, dt);
  if (s.status === "ready") { // the clock starts with your first step, not your first key press
    if (want < 0 || want === WAIT) return s;
    movePlayer(s, dt);
    if (!s.p.moving) return s;
    s.status = "play"; s.started = true; s.events.push("start");
  } else movePlayer(s, dt);
  s.time += dt;
  if (!s.docked && dockOpen(s) && tile(s, s.p.x, s.p.y) === "E" && s.p.x === s.p.tx && s.p.y === s.p.ty) { s.docked = true; s.events.push("dock"); }
  moveGita(s, dt);

  // Rule: keep moving.
  if (s.p.moving || s.docked) s.stopT = 0;
  else { s.stopT += dt; if (s.stopT > R.stopLimit) lose(s, "stopped"); }
  // Rule: stay in its sight.
  const sees = canSee(s);
  if (sees !== s.sees) s.events.push(sees ? "sightFound" : "sightLost");
  s.sees = sees;
  s.sightT = sees ? Math.max(0, s.sightT - dt * 3) : s.sightT + dt;
  if (s.sightT > R.sightLimit) lose(s, "sight");
  // Rule: don't leave it behind.
  if (s.gapTiles > R.lostGap) lose(s, "behind");
  // Rule: it can't dodge.
  for (const m of s.movers) if (Math.hypot(m.x - s.g.x, m.y - s.g.y) < R.crashRadius) lose(s, "crash");
  // Win: both of you on the dock.
  if (s.status === "play" && s.docked) {
    const e = s.p;
    if (Math.abs(s.g.x - e.x) + Math.abs(s.g.y - e.y) <= R.dockRadius && s.g.pivot === 0) { s.status = "won"; s.events.push("won"); }
  }
  return s;
}

export const score = (s: State) =>
  s.got * s.char.chipValue +
  (s.status === "won" ? Math.max(0, Math.round(600 - s.time * 10)) + (s.got === s.chipTotal ? 300 : 0) : 0);

/* 1 star for getting Gita home, 1 for every chip, 1 for beating par. */
export const stars = (s: State) =>
  s.status !== "won" ? 0 : 1 + (s.got === s.chipTotal ? 1 : 0) + (s.time <= s.level.par ? 1 : 0);

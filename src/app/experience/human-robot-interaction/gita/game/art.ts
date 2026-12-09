/* Pixel art for Keep Up, Gita! Everything is drawn in code at 16 px per tile, then scaled up with
 * nearest-neighbour filtering. Original sprites and palette; no assets from other games. */
import { DARK_RANGE, dockOpen, type Character, type Dir, type Mover, type State, type Theme } from "./engine";

export const TILE = 16, COLS = 21, ROWS = 13, HUD = 16;
export const W = TILE * COLS, H = TILE * ROWS + HUD;
export const GITA_GREEN = "#D4E43A";
type Ctx = CanvasRenderingContext2D;

/* ── 5×7 bitmap font ─────────────────────────────────────────────── */
const G: Record<string, string> = {
  A: ".###.#...##...#######...##...##...#", B: "####.#...##...#####.#...##...#####.", C: ".###.#...##....#....#....#...#.###.",
  D: "####.#...##...##...##...##...#####.", E: "######....#....####.#....#....#####", F: "######....#....####.#....#....#....",
  G: ".###.#...##....#.####...##...#.####", H: "#...##...##...#######...##...##...#", I: ".###...#....#....#....#....#...###.",
  J: "..###...#....#....#....#.#..#..##..", K: "#...##..#.#.#..##...#.#..#..#.#...#", L: "#....#....#....#....#....#....#####",
  M: "#...###.###.#.##.#.##...##...##...#", N: "#...###..##.#.##..###...##...##...#", O: ".###.#...##...##...##...##...#.###.",
  P: "####.#...##...#####.#....#....#....", Q: ".###.#...##...##...##.#.##..#..##.#", R: "####.#...##...#####.#.#..#..#.#...#",
  S: ".#####....#.....###.....#....#####.", T: "#####..#....#....#....#....#....#..", U: "#...##...##...##...##...##...#.###.",
  V: "#...##...##...##...##...#.#.#...#..", W: "#...##...##...##.#.##.#.##.#.#.#.#.", X: "#...##...#.#.#...#...#.#.#...##...#",
  Y: "#...##...#.#.#...#....#....#....#..", Z: "#####....#...#...#...#...#....#####",
  "0": ".###.#...##..###.#.###..##...#.###.", "1": "..#...##....#....#....#....#...###.", "2": ".###.#...#....#...#...#...#...#####",
  "3": "####.....#....#.###.....#....#####.", "4": "...#...##..#.#.#..#.#####...#....#.", "5": "######....####.....#....#....#####.",
  "6": ".###.#....#....####.#...##...#.###.", "7": "#####....#...#...#...#....#....#...", "8": ".###.#...##...#.###.#...##...#.###.",
  "9": ".###.#...##...#.####....#....#.###.", " ": ".".repeat(35), ".": ".".repeat(30) + "..#..", ",": "...........................#...#...",
  "!": "..#....#....#....#....#.........#..", "?": ".###.#...#....#...#...#.........#..", ":": ".......#...................#.......",
  "-": "................###................", "'": "..#....#...........................", "/": "....#...#....#...#...#....#...#....",
  "×": "......#...#.#.#...#...#.#.#...#....", "%": "##...##..#...#...#...#...#..##...##", "+": ".......#....#..#####..#....#.......",
};
const glyph = (c: string) => (G[c] ?? G["?"]).padEnd(35, ".");

export function text(ctx: Ctx, s: string, x: number, y: number, color: string, scale = 1, shadow?: string) {
  const str = s.toUpperCase();
  if (shadow) text(ctx, str, x + scale, y + scale, shadow, scale);
  ctx.fillStyle = color;
  for (let i = 0; i < str.length; i++) {
    const g = glyph(str[i]);
    for (let k = 0; k < 35; k++) if (g[k] === "#") ctx.fillRect(x + i * 6 * scale + (k % 5) * scale, y + Math.floor(k / 5) * scale, scale, scale);
  }
}
export const textWidth = (s: string, scale = 1) => s.length * 6 * scale - scale;
export const textCenter = (ctx: Ctx, s: string, cx: number, y: number, color: string, scale = 1, shadow?: string) =>
  text(ctx, s, Math.round(cx - textWidth(s, scale) / 2), y, color, scale, shadow);

/* Big title letters: outlined, with stacked colour bands like an arcade marquee. */
export function titleText(ctx: Ctx, s: string, cx: number, y: number, scale: number, bands: string[], t: number, wave = true) {
  const str = s.toUpperCase(), x0 = Math.round(cx - textWidth(str, scale) / 2);
  for (let i = 0; i < str.length; i++) {
    const g = glyph(str[i]), dy = wave ? Math.round(Math.sin(t * 4 + i * 0.6) * 2) : 0, gx = x0 + i * 6 * scale;
    ctx.fillStyle = "#0B0B1A"; // outline + drop shadow
    for (let k = 0; k < 35; k++) if (g[k] === "#") {
      const px = gx + (k % 5) * scale, py = y + dy + Math.floor(k / 5) * scale;
      ctx.fillRect(px - 2, py - 2, scale + 4, scale + 4); ctx.fillRect(px + 3, py + 4, scale, scale);
    }
    for (let k = 0; k < 35; k++) if (g[k] === "#") {
      const row = Math.floor(k / 5); ctx.fillStyle = bands[Math.min(bands.length - 1, row)];
      ctx.fillRect(gx + (k % 5) * scale, y + dy + row * scale, scale, scale);
    }
    ctx.fillStyle = "rgba(255,255,255,0.85)"; // glint on the top-left pixel of each letter
    const first = g.indexOf("#"); if (first >= 0) ctx.fillRect(gx + (first % 5) * scale, y + dy + Math.floor(first / 5) * scale, Math.max(1, scale / 3), Math.max(1, scale / 3));
  }
}

/* ── Sprites from strings, with an automatic dark outline ────────── */
const OUTLINE = "#0B0B1A";
function sprite(rows: string[], pal: Record<string, string>, flip = false) {
  const w = rows[0].length, h = rows.length, c = document.createElement("canvas");
  c.width = w + 2; c.height = h + 2; const x = c.getContext("2d")!;
  const at = (i: number, j: number) => { const r = rows[j]; if (!r) return "."; const ch = r[flip ? w - 1 - i : i]; return ch ?? "."; };
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) {
    const ch = at(i, j);
    if (ch !== "." && pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i + 1, j + 1, 1, 1); }
    else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const n = at(i + a, j + b); return n !== "." && pal[n]; })) { x.fillStyle = OUTLINE; x.fillRect(i + 1, j + 1, 1, 1); }
  }
  return c;
}

/* People: 10×13 sprites. Each character has their own hair, face and clothes; legs are shared.
 * h hair · s skin · e eyes · g glasses · then clothes letters per palette · b trousers · k shoes */
type Look = { pal: Record<string, string>; down: string[]; up: string[]; side: string[] };
const LOOKS: Record<Character["id"], Look> = {
  mathias: { // curly black hair, red plaid shirt open over a black tee
    pal: { h: "#17110D", s: "#B07A52", e: "#1B1B1B", R: "#D9383F", r: "#5A1A24", n: "#22222C", b: "#2E3A5C", k: "#F4F4F4" },
    down: ["..h.hh.h..", ".hhhhhhhh.", ".hhsssshh.", "..sesses..", "...ssss...", "..RrnnrR..", ".RrRnnRrR.", "s.rRnnRr.s", "s.RrnnrR.s"],
    up: ["..h.hh.h..", ".hhhhhhhh.", ".hhhhhhhh.", "..hhhhhh..", "...ssss...", "..RrRrRr..", ".RrRrRrRr.", "s.rRrRrR.s", "s.RrRrRr.s"],
    side: ["...hh.h...", "..hhhhhhh.", ".hhhhssss.", "..hhsssse.", "...ssss...", "...RrRr...", "..RrRnRr..", "..rRrsrR..", "..RrRsRr.."],
  },
  yalcin: { // short dark hair, glasses, short beard, black polo
    pal: { h: "#2A211B", s: "#E6BA96", e: "#1B1B1B", g: "#5A5E6A", t: "#26262F", c: "#4A4A58", b: "#57504A", k: "#2E2E36" },
    down: ["...hhhh...", "..hhhhhh..", "..hssssh..", "..geggeg..", "...hhhh...", "..cttttc..", ".tttccttt.", "s.tttttt.s", "s.tttttt.s"],
    up: ["...hhhh...", "..hhhhhh..", "..hhhhhh..", "..hhhhhh..", "...shhs...", "..cccccc..", ".tttttttt.", "s.tttttt.s", "s.tttttt.s"],
    side: ["...hhhh...", "..hhhhhh..", "..hhssss..", "..hsggeg..", "...shhh...", "...cttc...", "..tttttt..", "..tttstt..", "..tttstt.."],
  },
  catie: { // long curly black hair, bright orange-and-pink top with a teal collar
    pal: { h: "#120E0C", s: "#EBC2A0", e: "#1B1B1B", c: "#1FB7A6", O: "#FF8A2B", P: "#FF4F9A", b: "#2B2F48", k: "#F4F4F4" },
    down: ["..hhhhhh..", ".hhhhhhhh.", ".hhsssshh.", ".hsessesh.", ".hhsssshh.", ".hcOPPOch.", ".hOPOOPOh.", "s.POPPOP.s", "s.OPOOPO.s"],
    up: ["..hhhhhh..", ".hhhhhhhh.", ".hhhhhhhh.", ".hhhhhhhh.", ".hhhhhhhh.", ".hhhhhhhh.", ".OhhhhhhO.", "s.POPPOP.s", "s.OPOOPO.s"],
    side: ["..hhhhh...", ".hhhhhhh..", ".hhhssss..", ".hhsssse..", ".hhhsss...", ".hhcOPc...", ".hhOPOPO..", "..POPsOP..", "..OPOsPO.."],
  },
};
const LEGS = { down: ["..bbbbbb..", "..bb..bb..", "..bb..bb..", "..kk..kk.."], down2: ["..bbbbbb..", "..bb..bb..", "..kk..bb..", "......kk.."],
  side: ["...bbbb...", "...bb.bb..", "...bb..bb.", "...kk..kk."], side2: ["...bbbb...", "....bbb...", "....bb....", "....kkk..."] };
function personFrames(id: Character["id"]) {
  const L = LOOKS[id], P = L.pal;
  return [
    [sprite([...L.up, ...LEGS.down], P), sprite([...L.up, ...LEGS.down2], P)],
    [sprite([...L.side, ...LEGS.side], P), sprite([...L.side, ...LEGS.side2], P)],
    [sprite([...L.down, ...LEGS.down], P), sprite([...L.down, ...LEGS.down2], P)],
    [sprite([...L.side, ...LEGS.side], P, true), sprite([...L.side, ...LEGS.side2], P, true)],
  ];
}
/* A character's sprite for menus: [direction][frame]. */
export const personSprite = (id: Character["id"], dir: Dir, frame: number) => art().people[id][dir][frame % 2];

type Cache = { people: Record<Character["id"], HTMLCanvasElement[][]>; gita: Map<string, HTMLCanvasElement>; chip: HTMLCanvasElement[]; cart: HTMLCanvasElement; chair: HTMLCanvasElement[] };
let cache: Cache | null = null;
function art(): Cache {
  if (cache) return cache;
  const people = { mathias: personFrames("mathias"), yalcin: personFrames("yalcin"), catie: personFrames("catie") };
  const chip = [0, 1, 2, 3].map((f) => {
    const w = [5, 3, 1, 3][f], rows: string[] = [];
    for (let j = 0; j < 7; j++) { const half = Math.max(0, Math.round((w / 2) * (1 - Math.abs(j - 3) / 3.5))); rows.push(".".repeat(3 - half) + (half ? "y".repeat(half * 2 + 1).replace(/^y/, "w") : "y") + ".".repeat(3 - half)); }
    return sprite(rows, { y: "#FFE14D", w: "#FFFFFF" });
  });
  const cart = sprite(["..hhhhhhhh..", ".h........h.", "cccccccccccc", "cCCCCCCCCCCc", "cCwwCCCCwwCc", "cCCCCCCCCCCc", "cccccccccccc", "cCCCCCCCCCCc", "cCCCCCCCCCCc", "cccccccccccc", ".k..k..k..k."],
    { h: "#C7D2E0", c: "#1E8FA8", C: "#36C2D9", w: "#F2FBFF", k: "#111" });
  const chairA = ["....bbbb....", "..bbBBBBbb..", ".bBBBBBBBBb.", ".bBBssssBBb.", ".bBssssssBb.", ".bBBssssBBb.", "..bbBBBBbb..", "....bbbb....", "..k..kk..k..", "............"];
  const chairB = [...chairA.slice(0, 8), ".k...kk...k.", "............"];
  const chair = [sprite(chairA, { b: "#2A2440", B: "#5B4FA8", s: "#8F84E0", k: "#111" }), sprite(chairB, { b: "#2A2440", B: "#5B4FA8", s: "#8F84E0", k: "#111" })];
  cache = { people, gita: new Map(), chip, cart, chair };
  return cache;
}

/* Gita, seen from above: chartreuse body between two big wheels, a dark front lip with a status light. */
function gitaSprite(heading: Dir, led: string, tread: number) {
  const key = `${heading}${led}${tread}`, c0 = art().gita.get(key); if (c0) return c0;
  const N = 14, g: string[][] = Array.from({ length: N }, () => Array(N).fill("."));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const dx = i - 6.5, dy = j - 6.5, r = Math.hypot(dx, dy);
    if (i <= 1 || i >= 12) { if (j >= 1 && j <= 12) g[j][i] = (j + tread) % 3 === 0 ? "w" : "W"; continue; } // wheels
    if (r <= 6.6) g[j][i] = r > 5.4 ? "d" : dx + dy < -5 ? "l" : dx + dy > 4 ? "m" : "y";
  }
  for (let i = 3; i <= 10; i++) { g[1][i] = g[1][i] === "." ? "." : "f"; g[2][i] = "f"; } // front lip
  g[2][6] = "L"; g[2][7] = "L";
  // rotate the "up" sprite to the heading
  const rot = (a: string[][]) => a[0].map((_, i) => a.map((r) => r[i]).reverse());
  let out = g; for (let k = 0; k < heading; k++) out = rot(out);
  const c = sprite(out.map((r) => r.join("")), { y: GITA_GREEN, l: "#F1FA8C", m: "#A9B82A", d: "#7E8A1E", f: "#2E3320", W: "#1C1C22", w: "#4A4A55", L: led });
  art().gita.set(key, c); return c;
}

/* ── Rooms ───────────────────────────────────────────────────────── */
type Pal = { floor: string; floor2: string; wallTop: string; wallFace: string; trim: string; accent: string };
export const THEMES: Record<Theme, Pal> = {
  hall: { floor: "#3B3F75", floor2: "#454A86", wallTop: "#F3EFE4", wallFace: "#A9A2D8", trim: "#FF3D9A", accent: "#FFE14D" },
  atrium: { floor: "#DCE6EE", floor2: "#C9D7E2", wallTop: "#5E6E98", wallFace: "#2C3352", trim: "#36C2D9", accent: "#FF7A30" },
  lounge: { floor: "#2D2668", floor2: "#372F7E", wallTop: "#4E3BD0", wallFace: "#1B1645", trim: "#2DE2FF", accent: "#FF3D9A" },
  kitchen: { floor: "#F4EBD8", floor2: "#BDE8DE", wallTop: "#FF7A30", wallFace: "#9C3A12", trim: "#FFE14D", accent: "#2BB5A0" },
  night: { floor: "#1A1C3A", floor2: "#22254A", wallTop: "#6C68A8", wallFace: "#2A2858", trim: "#7A5CFF", accent: "#FFE14D" },
  floor: { floor: "#2A3C6E", floor2: "#33488A", wallTop: "#FFE14D", wallFace: "#B3591A", trim: "#FF3D9A", accent: "#36C2D9" },
};

/* The static room, drawn once per level. */
export function drawRoom(s: State) {
  const c = document.createElement("canvas"); c.width = W; c.height = TILE * ROWS;
  const x = c.getContext("2d")!, P = THEMES[s.level.theme], g = s.grid, at = (i: number, j: number) => g[j]?.[i] ?? "#";
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const px = i * TILE, py = j * TILE;
    // floor with a two-tone pattern per room
    x.fillStyle = P.floor; x.fillRect(px, py, TILE, TILE); x.fillStyle = P.floor2;
    if (s.level.theme === "atrium") { x.fillRect(px, py, TILE, 1); x.fillRect(px, py, 1, TILE); }
    else if (s.level.theme === "hall" || s.level.theme === "night") { for (let k = 0; k < 16; k += 4) x.fillRect(px + ((k + j * 2) % 16), py + k, 2, 1); }
    else if (s.level.theme === "kitchen") { if ((i + j) % 2 === 0) x.fillRect(px, py, TILE, TILE); x.fillStyle = "rgba(0,0,0,0.06)"; x.fillRect(px, py + 15, TILE, 1); }
    else if (s.level.theme === "floor") { x.fillRect(px, py, TILE, 1); if ((i * 3 + j) % 5 === 0) x.fillRect(px + 6, py + 6, 4, 4); }
    else { if ((i + j) % 2 === 0) x.fillRect(px + 2, py + 2, 12, 12); x.fillStyle = P.floor; x.fillRect(px + 4, py + 4, 8, 8); }
  }
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const ch = at(i, j), px = i * TILE, py = j * TILE;
    if (ch === "#") {
      x.fillStyle = P.wallTop; x.fillRect(px, py, TILE, TILE);
      if (at(i, j + 1) !== "#") { x.fillStyle = P.wallFace; x.fillRect(px, py + 10, TILE, 6); x.fillStyle = P.trim; x.fillRect(px, py + 10, TILE, 1); }
      if (at(i, j - 1) !== "#") { x.fillStyle = "rgba(255,255,255,0.35)"; x.fillRect(px, py, TILE, 1); }
    } else if (ch === "g") { // glass: a pane along whichever way the wall runs, with a glint
      const L = at(i - 1, j) === "g", R = at(i + 1, j) === "g", U = at(i, j - 1) === "g", D = at(i, j + 1) === "g";
      const horiz = L || R || !(U || D), vert = U || D;
      x.fillStyle = "rgba(0,0,0,0.12)";
      if (horiz) x.fillRect(px + (L ? 0 : 3), py + 11, TILE - (L ? 0 : 3) - (R ? 0 : 3), 2);
      if (vert) x.fillRect(px + 10, py + (U ? 0 : 3), 2, TILE - (U ? 0 : 3) - (D ? 0 : 3));
      const pane = (a: number, b: number, w: number, h: number) => {
        x.fillStyle = "#3FA9C9"; x.fillRect(a, b, w, h);
        x.fillStyle = "#A8ECFF"; x.fillRect(a + 1, b + 1, Math.max(1, w - 2), Math.max(1, h - 2));
      };
      if (horiz) pane(px + (L ? 0 : 3), py + 5, TILE - (L ? 0 : 3) - (R ? 0 : 3), 6);
      if (vert) pane(px + 5, py + (U ? 0 : 3), 6, TILE - (U ? 0 : 3) - (D ? 0 : 3));
      if ((i + j) % 3 === 0) { x.fillStyle = "#FFFFFF"; if (horiz) { x.fillRect(px + 5, py + 6, 1, 3); x.fillRect(px + 7, py + 6, 1, 2); } else { x.fillRect(px + 6, py + 5, 3, 1); x.fillRect(px + 6, py + 7, 2, 1); } }
    } else if (ch === "T") {
      const L = at(i - 1, j) === "T", R = at(i + 1, j) === "T", U = at(i, j - 1) === "T", D = at(i, j + 1) === "T";
      x.fillStyle = "rgba(0,0,0,0.22)"; x.fillRect(px + (L ? 0 : 3), py + (U ? 2 : 5), TILE - (L ? 0 : 3) - (R ? 0 : 1), TILE - (U ? 2 : 5) - (D ? 0 : 0));
      x.fillStyle = s.level.theme === "lounge" ? "#A8683A" : s.level.theme === "kitchen" ? "#E9EEF2" : "#E2A35C"; x.fillRect(px + (L ? 0 : 2), py + (U ? 0 : 2), TILE - (L ? 0 : 2) - (R ? 0 : 2), TILE - (U ? 0 : 2) - (D ? 0 : 4));
      x.fillStyle = s.level.theme === "lounge" ? "#6E4122" : s.level.theme === "kitchen" ? "#8A97A6" : "#A86A2E"; if (!D) x.fillRect(px + (L ? 0 : 2), py + 10, TILE - (L ? 0 : 2) - (R ? 0 : 2), 2);
      x.fillStyle = "rgba(255,255,255,0.35)"; if (!U) x.fillRect(px + (L ? 0 : 2), py + 2, TILE - (L ? 0 : 2) - (R ? 0 : 2), 1);
    } else if (ch === "A") {
      x.fillStyle = "rgba(0,0,0,0.3)"; x.fillRect(px + 2, py + 4, 13, 12);
      x.fillStyle = "#9B1D33"; x.fillRect(px + 1, py + 1, 14, 13);
      x.fillStyle = "#E2344B"; x.fillRect(px + 2, py + 2, 12, 5); x.fillRect(px + 1, py + 5, 2, 8); x.fillRect(px + 13, py + 5, 2, 8);
      x.fillStyle = "#FF6B7D"; x.fillRect(px + 4, py + 8, 8, 5); x.fillRect(px + 3, py + 2, 10, 1);
      x.fillStyle = "#5E0F20"; x.fillRect(px + 1, py + 14, 14, 1);
    }
  }
  return c;
}

export function drawChips(ctx: Ctx, s: State, t: number) {
  const a = art(), f = Math.floor(t * 8) % 4;
  for (const k of s.chips) {
    const [i, j] = k.split(",").map(Number), bob = Math.round(Math.sin(t * 5 + i + j) * 1.5);
    ctx.drawImage(a.chip[f], i * TILE + 4, HUD + j * TILE + 4 + bob);
  }
}

export function drawDock(ctx: Ctx, s: State, t: number) {
  s.grid.forEach((r, j) => [...r].forEach((c, i) => {
    if (c !== "E") return;
    const px = i * TILE, py = HUD + j * TILE, p = (Math.sin(t * 6) + 1) / 2;
    ctx.fillStyle = "#0B0B1A"; ctx.fillRect(px + 1, py + 1, 14, 14);
    if (!dockOpen(s)) { // locked: grey pad with a padlock until you have enough chips
      ctx.fillStyle = "#5B5F80"; ctx.fillRect(px + 2, py + 2, 12, 12); ctx.fillStyle = "#0B0B1A"; ctx.fillRect(px + 4, py + 4, 8, 8);
      ctx.fillStyle = "#C9CBE0"; ctx.fillRect(px + 6, py + 5, 4, 1); ctx.fillRect(px + 5, py + 6, 1, 2); ctx.fillRect(px + 10, py + 6, 1, 2); ctx.fillRect(px + 5, py + 8, 6, 3);
      ctx.fillStyle = "#0B0B1A"; ctx.fillRect(px + 7, py + 9, 2, 1);
      return;
    }
    ctx.fillStyle = GITA_GREEN; ctx.fillRect(px + 2, py + 2, 12, 12);
    ctx.fillStyle = "#0B0B1A"; ctx.fillRect(px + 4, py + 4, 8, 8);
    ctx.fillStyle = p > 0.5 ? "#FFFFFF" : GITA_GREEN; ctx.fillRect(px + 6, py + 6, 4, 4);
    ctx.fillStyle = `rgba(212,228,58,${0.25 + p * 0.35})`; ctx.fillRect(px - 1, py - 1, 18, 1); ctx.fillRect(px - 1, py + 16, 18, 1); ctx.fillRect(px - 1, py, 1, 16); ctx.fillRect(px + 16, py, 1, 16);
  }));
}

export function drawMovers(ctx: Ctx, movers: Mover[], t: number) {
  const a = art();
  for (const m of movers) {
    const px = Math.round(m.x * TILE), py = Math.round(HUD + m.y * TILE);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(px + 2, py + 12, 13, 3);
    if (m.kind === "cart") ctx.drawImage(a.cart, px + 1, py + 2);
    else ctx.drawImage(a.chair[Math.floor(t * 6) % 2], px + 1, py + 3);
  }
}

export function drawPlayer(ctx: Ctx, s: State, t: number) {
  const a = art(), p = s.p, f = p.moving ? Math.floor(p.walk * 8) % 2 : 0;
  const px = Math.round(p.x * TILE) + 2, py = Math.round(HUD + p.y * TILE) - 1 - (p.moving && f ? 1 : 0);
  ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.fillRect(px + 2, py + 13, 9, 2);
  ctx.drawImage(a.people[s.char.id][p.face][f], px, py);
  void t;
}

export function drawGita(ctx: Ctx, s: State, t: number) {
  const g = s.g, led = !s.sees ? (Math.floor(t * 8) % 2 ? "#FF3B3B" : "#FFB020") : s.status === "lost" ? "#FF3B3B" : "#4BFF6B";
  const wob = g.pivot > 0 ? Math.round(Math.sin(t * 40)) : 0;
  const px = Math.round(g.x * TILE) + 0 + wob, py = Math.round(HUD + g.y * TILE) + 0;
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(px + 2, py + 13, 13, 3);
  ctx.drawImage(gitaSprite(g.pivot > 0 ? g.turnTo : g.heading, led, g.moving ? Math.floor(t * 12) % 3 : 0), px, py);
}

/* A dotted line of sight from Gita to you: green while it can see you, red when it can't. */
export function drawSight(ctx: Ctx, s: State, t: number) {
  const ax = s.g.x * TILE + 8, ay = HUD + s.g.y * TILE + 8, bx = s.p.x * TILE + 8, by = HUD + s.p.y * TILE + 8;
  const d = Math.hypot(bx - ax, by - ay); if (d < 10) return;
  ctx.fillStyle = s.sees ? "rgba(212,228,58,0.75)" : "rgba(255,59,59,0.8)";
  const off = (t * 30) % 6;
  for (let k = 8 + off; k < d - 6; k += 6) ctx.fillRect(Math.round(ax + ((bx - ax) * k) / d) - 1, Math.round(ay + ((by - ay) * k) / d) - 1, 2, 2);
}

/* Speech bubbles above heads: "?" when Gita has lost you, a shrinking ring when you stand still. */
export function drawWarnings(ctx: Ctx, s: State, t: number) {
  if (!s.sees && s.status === "play") {
    const px = Math.round(s.g.x * TILE) + 4, py = Math.round(HUD + s.g.y * TILE) - 11 + Math.round(Math.sin(t * 10));
    ctx.fillStyle = "#0B0B1A"; ctx.fillRect(px - 1, py - 1, 11, 11); ctx.fillStyle = "#FFFFFF"; ctx.fillRect(px, py, 9, 9);
    text(ctx, "?", px + 2, py + 1, "#FF3B3B");
  }
  if (s.status === "play" && !s.p.moving && !s.docked && s.stopT > 0.05) {
    const k = 1 - s.stopT / s.r.stopLimit, cx = s.p.x * TILE + 8, cy = HUD + s.p.y * TILE + 6, r = 9;
    ctx.fillStyle = "#FF3B3B";
    for (let a = 0; a < Math.PI * 2 * k; a += 0.35) ctx.fillRect(Math.round(cx + Math.sin(a) * r), Math.round(cy - Math.cos(a) * r), 2, 2);
  }
}

/* The heads-up bar along the top. */
export function drawHud(ctx: Ctx, s: State, levelNo: number, best: number) {
  ctx.fillStyle = "#0B0B1A"; ctx.fillRect(0, 0, W, HUD);
  ctx.fillStyle = THEMES[s.level.theme].trim; ctx.fillRect(0, HUD - 1, W, 1);
  text(ctx, `${levelNo}`, 4, 5, GITA_GREEN); text(ctx, s.level.name.replace(/^The /, ""), 12, 5, "#FFFFFF");
  // sight meter
  const bar = (x: number, label: string, v: number, warn: boolean) => {
    text(ctx, label, x, 5, warn ? "#FF6B6B" : "#9AA0C8");
    const bx = x + textWidth(label) + 3; ctx.fillStyle = "#2A2D4A"; ctx.fillRect(bx, 5, 30, 7);
    ctx.fillStyle = warn ? "#FF3B3B" : GITA_GREEN; ctx.fillRect(bx + 1, 6, Math.max(0, Math.round(28 * v)), 5);
  };
  bar(104, "SIGHT", 1 - Math.min(1, s.sightT / s.r.sightLimit), !s.sees);
  bar(176, "MOVE", s.status === "play" && !s.docked ? 1 - Math.min(1, s.stopT / s.r.stopLimit) : 1, s.stopT > 0.2);
  // chips: counts toward the lock while the dock is closed, then toward the total
  const locked = !dockOpen(s), chips = locked ? `${s.got}/${s.need}` : `${s.got}/${s.chipTotal}`;
  ctx.drawImage(art().chip[0], 246, 3); text(ctx, chips, 256, 5, locked ? "#FF9A2E" : "#FFE14D");
  const tm = s.time.toFixed(1).padStart(4, "0"); text(ctx, tm, W - textWidth(tm) - 4, 5, best && s.time > best ? "#9AA0C8" : "#FFFFFF");
}

/* ── Title scene: a pixel version of the painted-sky ceiling panel, with the two of us walking past ── */
export function drawTitle(ctx: Ctx, t: number, motion: boolean, who: Character["id"] = "mathias") {
  const sky = ["#2B6BE0", "#3A7FEA", "#4C93F2", "#61A8F7", "#7BBEFA", "#97D2FC", "#B6E3FE"];
  const band = Math.ceil((H - 64) / sky.length);
  sky.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * band, W, band + 1); if (i) { ctx.fillStyle = sky[i - 1]; for (let x = (i % 2) * 2; x < W; x += 4) ctx.fillRect(x, i * band, 2, 1); } });
  const cloud = (x: number, y: number, s: number) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y + 4 * s, 28 * s, 6 * s); ctx.fillRect(x + 4 * s, y + 1 * s, 10 * s, 6 * s); ctx.fillRect(x + 12 * s, y - 2 * s, 10 * s, 8 * s);
    ctx.fillStyle = "#D7ECFF"; ctx.fillRect(x, y + 9 * s, 28 * s, 1 * s);
  };
  const m = motion ? t : 0;
  for (let k = 0; k < 4; k++) cloud(((k * 110 - m * 8) % (W + 80) + W + 80) % (W + 80) - 60, 18 + (k % 2) * 30, 1);
  for (let k = 0; k < 3; k++) cloud(((k * 150 - m * 16 + 40) % (W + 120) + W + 120) % (W + 120) - 90, 104 + (k % 2) * 14, 2);
  // floor strip
  const fy = H - 64;
  ctx.fillStyle = "#3B3F75"; ctx.fillRect(0, fy, W, 64); ctx.fillStyle = "#FF3D9A"; ctx.fillRect(0, fy, W, 2);
  ctx.fillStyle = "#454A86"; for (let x = 0; x < W; x += 16) for (let y = fy + 6; y < H; y += 8) ctx.fillRect((x + (y % 16) + Math.floor(m * 40)) % W, y, 4, 2);
  // the walking pair
  const a = art(), f = Math.floor(t * 8) % 2, wx = ((m * 38) % (W + 80)) - 40;
  ctx.drawImage(a.people[who][1][motion ? f : 0], Math.round(wx + 26), fy + 22);
  ctx.drawImage(gitaSprite(1, "#4BFF6B", Math.floor(t * 12) % 3), Math.round(wx), fy + 22);
}

/* Lights off: everything outside Gita's camera range goes dark, with a dim halo around you. */
let darkC: HTMLCanvasElement | null = null;
export function drawDark(ctx: Ctx, s: State, t: number) {
  if (!darkC) { darkC = document.createElement("canvas"); darkC.width = W; darkC.height = TILE * ROWS; }
  const d = darkC.getContext("2d")!;
  d.globalCompositeOperation = "source-over"; d.clearRect(0, 0, W, TILE * ROWS);
  d.fillStyle = "rgba(4,4,16,0.9)"; d.fillRect(0, 0, W, TILE * ROWS);
  d.globalCompositeOperation = "destination-out";
  const hole = (cx: number, cy: number, r: number) => { // stepped rings read as pixel art
    for (const [k, a] of [[1, 0.35], [0.82, 0.6], [0.62, 1]] as const) {
      d.fillStyle = `rgba(0,0,0,${a})`; const rr = Math.round(r * k);
      for (let y = -rr; y <= rr; y += 2) { const w = Math.round(Math.sqrt(rr * rr - y * y)); d.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 2); }
    }
  };
  const flick = 1 + Math.sin(t * 7) * 0.02;
  hole(s.g.x * TILE + 8, s.g.y * TILE + 8, DARK_RANGE * TILE * flick);
  hole(s.p.x * TILE + 8, s.p.y * TILE + 8, 1.3 * TILE);
  s.grid.forEach((r, j) => [...r].forEach((c, i) => { if (c === "E") hole(i * TILE + 8, j * TILE + 8, TILE); }));
  ctx.drawImage(darkC, 0, HUD);
}

export function drawFlash(ctx: Ctx, color: string, alpha: number) { ctx.fillStyle = color; ctx.globalAlpha = alpha; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

/* Gita alone, for the hero: facing `heading`, status light green. */
export const gitaFrame = (heading: Dir, tread: number) => gitaSprite(heading, "#4BFF6B", tread % 3);

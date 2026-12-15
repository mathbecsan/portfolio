import type { CSSProperties } from "react";

/* ── Nav glyphs ─────────────────────────────────────────────────────────
 * Small pixel objects for each nav item, drawn on a 7×7 grid (a nod to the
 * MIT Media Lab's grid-based identity, drawn fresh for this site).
 *   rest   → the object, in the link colour
 *   hover  → cells re-arrange into a second object, staggered from the centre
 *            outward, lit in red → yellow → blue like overlapping spotlights
 *   press  → cells scatter; the page you land on reassembles its glyph
 * Pure CSS (styles in globals.css › .ng), so it works inside the server nav. */

type Pair = { rest: string[]; hover: string[] };

const GLYPHS: Record<string, Pair> = {
  Experience: {
    rest:  ["...#...", "...#...", "..###..", "#######", "..###..", "...#...", "...#..."],
    hover: ["#..#..#", ".#.#.#.", "..###..", "###.###", "..###..", ".#.#.#.", "#..#..#"],
  },
  About: {
    rest:  ["..###..", "..###..", "..###..", ".......", ".#####.", "#######", "#######"],
    hover: [".#####.", "#.....#", "#.#.#.#", "##...##", "#.###.#", "#.....#", ".#####."],
  },
  Projects: {
    rest:  ["#####..", "#...#..", "#.#####", "###...#", "..#...#", "..#####", "......."],
    hover: ["###.###", "###.###", "###.###", ".......", "###.###", "###.###", "###.###"],
  },
  Playground: {
    rest:  ["..###..", ".#...#.", "#.....#", "#..#..#", "#.....#", ".#...#.", "..###.."],
    hover: ["#######", "#.....#", "#.#.#.#", "#..#..#", "#.#.#.#", "#.....#", "#######"],
  },
  Blog: {
    rest:  ["#######", ".......", "#####..", ".......", "######.", ".......", "###...."],
    hover: [".....##", "....###", "...###.", "..###..", ".###...", "##.....", "#......"],
  },
  News: {
    rest:  [".......", ".#...#.", "#..#..#", "#.###.#", "#..#..#", ".#...#.", "......."],
    hover: ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"],
  },
  Contact: {
    rest:  ["#######", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#######", "......."],
    hover: ["#######", "#.....#", "#.#.#.#", "#.....#", "#######", ".##....", ".#....."],
  },
};

const SPOT = ["#E63329", "#FBBF24", "#3B6CF6"];

// Small deterministic hash so the scatter is the same on server and client.
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function NavGlyph({ name, seed = 0 }: { name: string; seed?: number }) {
  const g = GLYPHS[name];
  if (!g) return null;
  const cells: { x: number; y: number; a: number; b: number }[] = [];
  for (let y = 0; y < 7; y++)
    for (let x = 0; x < 7; x++) {
      const a = g.rest[y][x] === "#" ? 1 : 0;
      const b = g.hover[y][x] === "#" ? 1 : 0;
      if (a || b) cells.push({ x, y, a, b });
    }
  return (
    <svg className="ng" viewBox="0 0 7 7" aria-hidden="true" focusable="false">
      {cells.map(({ x, y, a, b }, i) => {
        const dist = Math.hypot(x - 3, y - 3);
        const h1 = hash(i + seed * 50), h2 = hash(i + seed * 50 + 99);
        const ang = Math.atan2(y - 3 || h1 - 0.5, x - 3 || h2 - 0.5);
        const r = 4 + h1 * 6;
        // Spotlight colour: three overlapping lights swept across the diagonal, shifted per item.
        const c = SPOT[Math.floor(((x + y) / 13) * 2.999 + seed) % 3];
        return (
          <rect
            key={`${x}-${y}`}
            x={x + 0.08}
            y={y + 0.08}
            width={0.84}
            height={0.84}
            style={{
              "--a": a,
              "--b": b,
              "--c": c,
              "--d": `${Math.round(dist * 28)}ms`,
              "--dx": `${(Math.cos(ang) * r).toFixed(2)}px`,
              "--dy": `${(Math.sin(ang) * r).toFixed(2)}px`,
            } as CSSProperties}
          />
        );
      })}
    </svg>
  );
}

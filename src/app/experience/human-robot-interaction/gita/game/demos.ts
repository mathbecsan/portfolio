/* Tiny scripted scenes for the rule cards. Each runs the real engine on a 9×5 map, with a walking path
 * (R L U D per tile; it waits on the last tile) and, where it helps the point, slower or faster numbers. */
import { CHARACTERS, DX, DY, WAIT, makeState, step, type Character, type Dir, type Input, type LevelDef, type Rules, type State } from "./engine";

export type DemoId = "sight" | "turns" | "route" | "crash" | "stop" | "gap";
type Demo = { map: string[]; path: string; loop?: boolean; hold?: number; rules?: Partial<Rules>; movers?: LevelDef["movers"]; delay?: number };

export const DEMOS: Record<DemoId, Demo> = {
  sight: { map: ["#########", "#S......#", "#AAAAAA.#", "#.......#", "#########"], path: "RRRRRRDDLLLLLL", rules: { gitaSpeed: 2.2, gitaCatchUp: 2.6 } },
  turns: { map: ["#########", "#S..T...#", "#TT.T.T.#", "#TT...T.#", "#########"], path: "RRDDRRUURRDD", rules: { pivot90: 0.4, pivot180: 0.6 }, hold: 2.2 },
  route: { map: ["#########", "#S......#", "#.TTTTT.#", "#.......#", "#########"], path: "RRRRRRDDLLLLLLUU", loop: true },
  crash: { map: ["#########", "####.####", "#S......#", "####.####", "#########"], path: "RRRRRR", movers: [{ x: 4, y: 1, axis: "y", min: 1, max: 3, speed: 2, kind: "cart" }] },
  stop: { map: ["#########", "#########", "#S.....##", "#########", "#########"], path: "RRRRR", hold: 3 },
  gap: { map: ["#########", "#S..T...#", "#TT.T.T.#", "#TT...T.#", "#########"], path: "RRDDRRUURRDD", rules: { gitaSpeed: 3, gitaCatchUp: 3.4, lostGap: 4.5 } },
};

const DIR: Record<string, Dir> = { U: 0, R: 1, D: 2, L: 3 };

export type DemoRun = { s: State; i: number; tiles: [number, number][]; t: number; end: number };

export function startDemo(id: DemoId, char: Character = CHARACTERS[0]): DemoRun {
  const d = DEMOS[id];
  const s = makeState({ name: id, place: "", theme: "hall", tip: "", par: 99, map: d.map, movers: d.movers }, char);
  Object.assign(s.r, { playerSpeed: 4, stopLimit: 1.2 }, d.rules); // same pace for every walker, so the point reads the same
  const tiles: [number, number][] = [[s.p.x, s.p.y]];
  for (const c of d.path) { const [x, y] = tiles[tiles.length - 1]; const k = DIR[c]; tiles.push(k === undefined ? [x, y] : [x + DX[k], y + DY[k]]); }
  return { s, i: 0, tiles, t: 0, end: 0 };
}

/* Advance one frame. Returns false when the scene should restart. */
export function tickDemo(run: DemoRun, id: DemoId, dt: number) {
  const d = DEMOS[id], s = run.s;
  run.t += dt;
  if (d.loop && run.i >= d.path.length && s.p.x === s.p.tx && s.p.y === s.p.ty) { // keep circling
    const [x, y] = run.tiles[run.tiles.length - 1]; run.tiles = [[x, y]];
    for (const c of d.path) { const [a, b] = run.tiles[run.tiles.length - 1]; const k = DIR[c]; run.tiles.push([a + DX[k], b + DY[k]]); }
    run.i = 0;
  }
  const over = s.status === "lost" || run.i >= d.path.length;
  if (over) { run.end += dt; if (run.end > (s.status === "lost" ? 1.4 : d.hold ?? 1)) return false; }
  const want: Input = run.t < (d.delay ?? 0.4) ? -1 : run.i >= d.path.length ? WAIT : DIR[d.path[run.i]];
  step(s, want, dt);
  while (run.i < run.tiles.length - 1 && s.p.tx === run.tiles[run.i + 1][0] && s.p.ty === run.tiles[run.i + 1][1]) run.i++;
  return true;
}

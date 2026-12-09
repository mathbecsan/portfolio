/* Bit by Bit: 12 levels in 4 chapters. Each level teaches one thing you need to design a marker a robot can use:
 * its parts, its data, how the robot's algorithm reads it, and where to put it in the world.
 * "paint" levels use the marker board; the other kinds have their own stage in SpecialLevels.tsx. */
import { DICT_4X4 } from "./data";
import { N, bitsOf, boardIndex, distance, isData, lookup, makeBoard, ring, rotations, wrongCells, type Board } from "./marker";

export type Check = { label: string; ok: boolean };
export type Verdict = { ok: boolean; checks: Check[]; hint: string; flag: number[] };
export type PaintCfg = {
  editable: (i: number) => boolean;
  start: () => Board;
  judge: (b: Board) => Verdict;
  winLabel: (b: Board) => { label: string; sub?: string };
  /** cells worth changing next, best first (shown as yellow hints) */
  hints: (b: Board) => number[];
  /** cells that start covered in mud (level 9) */
  smudge?: number[];
};
export type Kind = "paint" | "find" | "flatten" | "size" | "place" | "print";
export type Level = { n: number; chapter: number; key: string; kind: Kind; title: string; goal: string; why: string; lesson: string; paint?: PaintCfg };

export const CHAPTERS = [
  { name: "Anatomy", sub: "The parts of a marker" },
  { name: "Data", sub: "What the squares mean" },
  { name: "Algorithm", sub: "How a robot reads it" },
  { name: "Places", sub: "Putting it in the world" },
];

const all = (n: number) => Array.from({ length: n }, (_, i) => i);
const CELLS = all(N * N);
export const TARGET = 7;
export const TWINS = [0, 1, 2];
export const TWIN_GAP = 3;
export const SMUDGE_ID = 12;

const idLabel = (b: Board) => {
  const r = lookup(bitsOf(b));
  return r.ok ? { label: `ID ${r.id}`, sub: "DICT_4X4_50" } : { label: "Marker found", sub: "not in DICT_4X4_50" };
};

/** Try flipping each data square and rank the flips by how much they raise `score`. */
function bestFlips(b: Board, score: (bits: string) => number) {
  const bits = bitsOf(b), now = score(bits);
  return all(16)
    .map((d) => ({ d, s: score(bits.slice(0, d) + (bits[d] === "1" ? "0" : "1") + bits.slice(d + 1)) }))
    .filter((x) => x.s > now).sort((a, b2) => b2.s - a.s).map((x) => boardIndex(x.d));
}
const turnScore = (bits: string) => { const r = rotations(bits); return [1, 2, 3].filter((k) => r[k] !== r[0]).length; };
const twinScore = (bits: string) => Math.min(TWIN_GAP, ...TWINS.map((id) => distance(bits, DICT_4X4[id]).d)) * 4 + turnScore(bits);

// frame squares left white in level 2
const GAPS = [1 * N + 2, 1 * N + 5, 3 * N + 1, 4 * N + 6, 6 * N + 3];
// level 9: two squares of ID 12 flipped by "mud"
const MUD = [boardIndex(5), boardIndex(10)];

export const LEVELS: Level[] = [
  /* ── Anatomy ── */
  { n: 1, chapter: 0, key: "margin", kind: "paint", title: "Give it room",
    goal: "Paint the white border all the way round.",
    why: "Robots look for a dark square on a light background. This marker is stuck on a black robot, so without a white border it just disappears.",
    lesson: "Every marker needs a white border at least one square wide.",
    paint: {
      editable: (i) => ring(i) === 0,
      start: () => makeBoard({ margin: false, bits: DICT_4X4[0] }),
      judge: (b) => { const ringCells = CELLS.filter((i) => ring(i) === 0), dark = ringCells.filter((i) => !b[i]);
        return { ok: dark.length === 0, flag: dark, hint: `${dark.length} border squares are still black`,
          checks: [{ label: `White border: ${ringCells.length - dark.length} of ${ringCells.length}`, ok: dark.length === 0 }] }; },
      winLabel: idLabel,
      hints: (b) => CELLS.filter((i) => ring(i) === 0 && !b[i]),
    } },
  { n: 2, chapter: 0, key: "frame", kind: "paint", title: "Close the frame",
    goal: "Fill the gaps in the black frame.",
    why: "The robot finds a marker by its four straight black edges and four sharp corners. A gap breaks the square.",
    lesson: "The black frame is one square thick and always solid.",
    paint: {
      editable: (i) => ring(i) === 1,
      start: () => makeBoard({ frame: CELLS.filter((i) => ring(i) === 1 && !GAPS.includes(i)), bits: DICT_4X4[3] }),
      judge: (b) => { const gaps = CELLS.filter((i) => ring(i) === 1 && b[i]);
        return { ok: gaps.length === 0, flag: gaps, hint: `${gaps.length} gaps in the frame`,
          checks: [{ label: gaps.length ? `Gaps left: ${gaps.length}` : "Frame closed", ok: gaps.length === 0 }] }; },
      winLabel: idLabel,
      hints: (b) => CELLS.filter((i) => ring(i) === 1 && b[i]),
    } },
  { n: 3, chapter: 0, key: "bits", kind: "paint", title: "Read the bits",
    goal: `Copy marker ID ${TARGET} from the card.`,
    why: "The 16 squares inside are bits: white means 1, black means 0. Together they make a code the robot looks up to get the marker's number, its ID.",
    lesson: "The bits are the marker's data. The same pattern always means the same ID.",
    paint: {
      editable: isData,
      start: () => makeBoard({ bits: "0000000000000000" }),
      judge: (b) => { const bits = bitsOf(b), t = DICT_4X4[TARGET], wrong = all(16).filter((d) => bits[d] !== t[d]).length;
        return { ok: wrong === 0, flag: wrongCells(bits, TARGET, 0), hint: `${wrong} squares don't match yet`,
          checks: [{ label: `Matching squares: ${16 - wrong} of 16`, ok: wrong === 0 }] }; },
      winLabel: idLabel,
      hints: (b) => wrongCells(bitsOf(b), TARGET, 0),
    } },

  /* ── Data ── */
  { n: 4, chapter: 1, key: "turn", kind: "paint", title: "Which way is up?",
    goal: "Change any one square so the marker looks different when turned.",
    why: "The robot doesn't know which way up you stuck the marker, so it tries all four turns. This one looks the same every way, so the robot can't tell its top from its side.",
    lesson: "A good marker looks different at every turn, so the robot also learns which way it faces.",
    paint: {
      editable: isData,
      start: () => makeBoard({ bits: "1001011001101001" }),
      judge: (b) => { const r = rotations(bitsOf(b)), names = ["90°", "180°", "270°"];
        const same = [1, 2, 3].filter((k) => r[k] === r[0]);
        return { ok: same.length === 0, flag: [], hint: same.length ? `Still the same at ${same.map((k) => names[k - 1]).join(", ")}` : "",
          checks: [1, 2, 3].map((k) => ({ label: `Different when turned ${names[k - 1]}`, ok: r[k] !== r[0] })) }; },
      winLabel: () => ({ label: "Top-left found", sub: "every turn is different" }),
      hints: (b) => bestFlips(b, turnScore).slice(0, 1),
    } },
  { n: 5, chapter: 1, key: "twins", kind: "paint", title: "Don't be a twin",
    goal: `Make yours at least ${TWIN_GAP} squares different from each marker on the shelf.`,
    why: "Yours is almost a copy of ID 1. If one speck of dirt flipped a square, the robot would mix them up.",
    lesson: "Markers in a set must be far apart. In OpenCV's DICT_4X4_50, any two differ in at least 4 squares.",
    paint: {
      editable: isData,
      start: () => { const b = makeBoard({ bits: DICT_4X4[1] }); b[3 * N + 3] = !b[3 * N + 3]; return b; },
      judge: (b) => { const bits = bitsOf(b), ds = TWINS.map((id) => distance(bits, DICT_4X4[id]).d);
        const checks = TWINS.map((id, k) => ({ label: `${ds[k]} squares from ID ${id}`, ok: ds[k] >= TWIN_GAP }));
        checks.push({ label: "Different at every turn", ok: turnScore(bits) === 3 });
        const bad = TWINS.find((_, k) => ds[k] < TWIN_GAP);
        return { ok: checks.every((c) => c.ok), flag: [], checks, hint: bad !== undefined ? `Too close to ID ${bad}` : "Looks the same when turned" }; },
      winLabel: () => ({ label: "No twins", sub: `${TWIN_GAP}+ squares apart` }),
      hints: (b) => bestFlips(b, twinScore).slice(0, 2),
    } },
  { n: 6, chapter: 1, key: "make", kind: "paint", title: "Your own ID",
    goal: "Design a marker that's in the robot's list, DICT_4X4_50.",
    why: "Robots only know the markers in their list, called a dictionary. Paint anything you like, follow the yellow hints, or press Surprise me.",
    lesson: "Pick IDs from a dictionary, and give each robot or place its own ID. You'll print this one in level 12.",
    paint: {
      editable: isData,
      start: () => makeBoard({ bits: "0000000000000000" }),
      judge: (b) => { const bits = bitsOf(b), r = lookup(bits);
        return { ok: r.ok, flag: r.ok ? [] : wrongCells(bits, r.id, r.turn), hint: r.ok ? "" : `Closest is ID ${r.id}, ${r.d} squares off`,
          checks: [{ label: r.ok ? `It's ID ${r.id}` : `Closest: ID ${r.id}, ${r.d} squares to change`, ok: r.ok }] }; },
      winLabel: idLabel,
      hints: (b) => { const bits = bitsOf(b), r = lookup(bits); return r.ok ? [] : wrongCells(bits, r.id, r.turn); },
    } },

  /* ── Algorithm ── */
  { n: 7, chapter: 2, key: "find", kind: "find", title: "Find the square",
    goal: "Tap the 2 things the robot could read as markers.",
    why: "Step 1 of the algorithm: the robot turns the picture into pure black and white, then hunts for black four-sided shapes with white around them. Try Robot view.",
    lesson: "Step 1: black-and-white picture, then find squares, then keep only the ones with a clean border and a pattern inside." },
  { n: 8, chapter: 2, key: "flatten", kind: "flatten", title: "Flatten it",
    goal: "Drag the slider to straighten the tilted marker.",
    why: "Step 2: markers are usually seen at an angle. The robot uses the 4 corners to stretch the marker back into a flat square, then reads the middle of each square.",
    lesson: "Step 2: corners, straighten, read each square, look it up. The corners also tell the robot how far away the marker is and which way it's tilted." },
  { n: 9, chapter: 2, key: "smudge", kind: "paint", title: "Fix a smudge",
    goal: `Clean the muddy squares until the robot can read ID ${SMUDGE_ID}.`,
    why: "Step 3: mud flipped 2 squares, too many for the robot to fix. Tap a muddy square to clean it, and watch what happens.",
    lesson: "Step 3: because markers in a dictionary are far apart, the robot can fix 1 wrong square by itself.",
    paint: {
      editable: isData,
      smudge: MUD,
      start: () => { const b = makeBoard({ bits: DICT_4X4[SMUDGE_ID] }); MUD.forEach((i) => { b[i] = !b[i]; }); return b; },
      judge: (b) => { const r = lookup(bitsOf(b)), ok = r.ok && r.id === SMUDGE_ID;
        const wrong = wrongCells(bitsOf(b), SMUDGE_ID, 0).length;
        return { ok, flag: wrongCells(bitsOf(b), SMUDGE_ID, 0), hint: `${wrong} wrong squares: too many to fix`,
          checks: [{ label: `Wrong squares: ${wrong}${wrong >= 2 ? " (robot can't fix this)" : wrong === 1 ? " (robot fixes this itself)" : ""}`, ok }] }; },
      winLabel: (b) => ({ label: `ID ${SMUDGE_ID}`, sub: wrongCells(bitsOf(b), SMUDGE_ID, 0).length ? "fixed 1 square itself" : "DICT_4X4_50" }),
      hints: (b) => wrongCells(bitsOf(b), SMUDGE_ID, 0),
    } },

  /* ── Places ── */
  { n: 10, chapter: 3, key: "size", kind: "size", title: "Big enough",
    goal: "Make the marker big enough to read from 3 metres away.",
    why: "Far away, a marker covers only a few pixels in the camera picture. In this game the robot needs at least 4 pixels for each square.",
    lesson: "Bigger markers can be read from further away. Choose the size from how far the camera will be." },
  { n: 11, chapter: 3, key: "place", kind: "place", title: "A good spot",
    goal: "Stick 2 markers where the robot can read them well.",
    why: "A marker needs to be flat, bright, not shiny, not covered and not moving. Tap a + to stick a marker there.",
    lesson: "Put markers on flat, rigid, well-lit places the camera can see." },
  { n: 12, chapter: 3, key: "print", kind: "print", title: "Print it right",
    goal: "Print your marker so it comes out exactly 50 mm wide.",
    why: "The robot works out distance from the marker's real size. If the printer shrinks it to fit the page, the robot gets the distance wrong.",
    lesson: "Print at 100% (actual size), then check it with a ruler." },
];

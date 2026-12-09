/* Marker maths for Bit by Bit. A board is 8×8 cells, row-major, true = white:
 *   ring 0 = the white margin (quiet zone), ring 1 = the black frame, the 4×4 inside = the data bits.
 * Bits strings follow data.ts: 16 chars, row-major, "1" = white. */
import { DICT_4X4 } from "./data";

export const N = 8;
export type Board = boolean[];

export const ring = (i: number) => {
  const r = Math.floor(i / N), c = i % N;
  return Math.min(r, c, N - 1 - r, N - 1 - c); // 0 margin, 1 frame, 2+ data
};
export const isData = (i: number) => ring(i) >= 2;
export const dataIndex = (i: number) => (Math.floor(i / N) - 2) * 4 + (i % N) - 2;
export const boardIndex = (d: number) => (Math.floor(d / 4) + 2) * N + (d % 4) + 2;

export function makeBoard({ margin = true, frame = true, bits = "0000000000000000" }: { margin?: boolean | number[]; frame?: boolean | number[]; bits?: string }): Board {
  return Array.from({ length: N * N }, (_, i) => {
    const k = ring(i);
    if (k === 0) return Array.isArray(margin) ? !margin.includes(i) : margin; // margin: true = all white, or the list of dark cells
    if (k === 1) return Array.isArray(frame) ? !frame.includes(i) : !frame; // frame: true = all black, or the list of black cells
    return bits[dataIndex(i)] === "1";
  });
}

export const bitsOf = (b: Board) => Array.from({ length: 16 }, (_, d) => (b[boardIndex(d)] ? "1" : "0")).join("");

/** Rotate a 4×4 bit string 90° clockwise. */
export function rot90(bits: string) {
  let out = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) out += bits[(3 - c) * 4 + r];
  return out;
}
export const rotations = (bits: string) => {
  const a = [bits];
  for (let k = 0; k < 3; k++) a.push(rot90(a[a.length - 1]));
  return a; // 0°, 90°, 180°, 270°
};
export const hamming = (a: string, b: string) => { let d = 0; for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) d++; return d; };

/** Smallest distance between two markers over every way the second could be turned. */
export function distance(a: string, b: string) {
  let best = 99, turn = 0;
  rotations(b).forEach((r, k) => { const d = hamming(a, r); if (d < best) { best = d; turn = k; } });
  return { d: best, turn };
}

/** Read a marker the way OpenCV does with DICT_4X4_50: try all four turns, fix up to 1 wrong bit. */
export function lookup(bits: string) {
  let best = { id: -1, d: 99, turn: 0 };
  DICT_4X4.forEach((code, id) => {
    rotations(bits).forEach((r, turn) => { const d = hamming(r, code); if (d < best.d) best = { id, d, turn }; });
  });
  return { ...best, ok: best.d <= 1 };
}

/** Data cells that differ from the nearest dictionary code (in the player's orientation). */
export function wrongCells(bits: string, id: number, turn: number) {
  // the code, turned back into the player's orientation
  let code = DICT_4X4[id];
  for (let k = 0; k < (4 - turn) % 4; k++) code = rot90(code);
  return Array.from({ length: 16 }, (_, d) => d).filter((d) => bits[d] !== code[d]).map(boardIndex);
}

/** Dictionary code `id`, turned back into the orientation the player drew it in (lookup's `turn`). */
export function codeInView(id: number, turn: number) {
  let code = DICT_4X4[id];
  for (let k = 0; k < (4 - turn) % 4; k++) code = rot90(code);
  return code;
}

/** A printable SVG whose black square is `blackMm` wide at 100%: one cell of white margin, the frame, the bits, a caption. */
export function markerSvg(bits: string, label: string, blackMm = 50) {
  const s = 20, size = s * 8, foot = 26, mm = (blackMm / 6) * 8; // 6 cells across the black square, 8 with the margin
  let rects = `<rect x="${s}" y="${s}" width="${s * 6}" height="${s * 6}" fill="#000"/>`;
  for (let d = 0; d < 16; d++) if (bits[d] === "1") rects += `<rect x="${s * (2 + (d % 4))}" y="${s * (2 + Math.floor(d / 4))}" width="${s}" height="${s}" fill="#fff"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${mm.toFixed(2)}mm" height="${((mm * (size + foot)) / size).toFixed(2)}mm" viewBox="0 0 ${size} ${size + foot}">
<rect width="100%" height="100%" fill="#fff"/>${rects}
<text x="${s}" y="${size + 12}" font-family="monospace" font-size="6" fill="#555">${label}</text></svg>`;
}

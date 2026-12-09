/* Saved progress for Keep Up, Gita! (and the footage it unlocks), kept in this browser only. */
import { useSyncExternalStore } from "react";
import type { Character } from "./engine";

export type Save = {
  unlocked: number;        // rooms you can pick (1 = only the first)
  best: number[];          // best score per room
  stars: number[];         // best stars per room (0 = not cleared)
  muted: boolean;
  char: Character["id"];
  showAll: boolean;        // "just show me the footage" in the gallery
};
const KEY = "keep-up-gita-v2";
export const DEFAULT_SAVE: Save = { unlocked: 1, best: [], stars: [], muted: false, char: "mathias", showAll: false };

let saved: Save | null = null;
const subs = new Set<() => void>();

export function readSave(): Save {
  if (saved) return saved;
  try { saved = { ...DEFAULT_SAVE, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { saved = DEFAULT_SAVE; }
  return saved!;
}
export function writeSave(p: Partial<Save>) {
  saved = { ...readSave(), ...p };
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode: keep it for this visit */ }
  subs.forEach((f) => f());
}
const subscribe = (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; };
export const useSave = () => useSyncExternalStore(subscribe, readSave, () => DEFAULT_SAVE);

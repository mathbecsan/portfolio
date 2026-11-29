"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import StudioStory from "./StudioStory";
import { STORIES } from "./studioStories";

/* ── Interactive Studio room ────────────────────────────────────────────
 * A full-bleed illustrated room that we furnish one asset group at a time.
 *
 * Every asset is positioned in the room artwork's own pixel space
 * (ROOM.w × ROOM.h), so it stays glued to the same spot at any screen size.
 * To add an asset: drop its file(s) in /public/studio/ (content-hashed
 * filename) and add an entry to ASSETS with its x / y / w / h in room pixels.
 *
 *  - `src` is the idle image or looping animated WebP; `still` (optional) is a
 *    single frame that paints instantly and is used for reduced motion.
 *  - `action` (optional) makes the asset a button: clicking plays the action
 *    animation once, then returns to idle.
 *
 * Reachy clips were built from Downloads/reachy_150_transparent_images
 * (frames 1–14 asleep, 15–121 awake/dancing, 122–135 dozing off again):
 *   sleep: frames 1–7,10–12 ping-pong   img2webp -loop 0 -mixed -q 82 -m 6 -d 90 …
 *   dance: frames 13–135, played once   img2webp -loop 1 -mixed -q 82 -m 6 -d 42 …   (24 fps)
 */

const ROOM = { w: 1672, h: 941, src: "/studio/room-empty-d65d6a4b.webp", wall: "#FCEEDF" };

type Action = {
  src: string;            // one-shot animated WebP
  durationMs: number;     // frames × frame delay
  still?: string;         // shown instead of the animation for reduced motion
  cta: string;            // accessible hint read by screen readers, e.g. "Wake me up!"
};

type Asset = {
  id: string;
  label: string;          // accessible name
  x: number; y: number;   // top-left, in room pixels
  w: number; h: number;   // size, in room pixels
  src: string;            // idle image or looping animated WebP
  still?: string;         // first idle frame, for instant paint + reduced motion
  action?: Action;
  sleepy?: boolean;       // show floating "z z z" while idle
  clipBottom?: number;    // room-px y below which the asset is hidden (e.g. behind the sofa)
  note?: string;          // makes the asset clickable: it hops and shows this caption
};

// Reachy Mini stands on the white pedestal between the sofa and the desk.
// Frames are 192×224; drawn at 1.15× with the shadow resting on the pedestal top.
const REACHY_SCALE = 1.15;
const ASSETS: Asset[] = [
  {
    id: "reachy",
    label: "Reachy Mini, the robot",
    x: 1112 - 96 * REACHY_SCALE,
    y: 556 - 217 * REACHY_SCALE,
    w: 192 * REACHY_SCALE,
    h: 224 * REACHY_SCALE,
    src: "/studio/reachy-sleep-c5b692d6.webp",
    still: "/studio/reachy-still-5e4e5a38.webp",
    sleepy: true,
    action: {
      src: "/studio/reachy-dance-073d30a4.webp",
      durationMs: 123 * 42,
      still: "/studio/reachy-awake-36123216.webp",
      cta: "Wake me up!",
    },
  },

  // ── Room objects (Downloads/Assets for Playground + its assets/ subfolder) ──
  // Listed in paint order: wall → shelves → sideboard → desk → sofa → coffee table → floor → coat stands.
  // Wall: geometric print and pinned postcards
  { id: "flag-bunting", label: "String of flags", x: 660, y: 46, w: 520, h: 100.2, src: "/studio/objects/flag-bunting-2a677c1f.webp" },
  { id: "print", label: "Geometric print", x: 708, y: 172, w: 140, h: 193.0, src: "/studio/objects/print-19ad0dd1.webp" },
  { id: "postcard-lighthouse", label: "Lighthouse postcard", x: 866, y: 262, w: 72, h: 67.9, src: "/studio/objects/postcard-lighthouse-68545016.webp" },
  { id: "postcard-archway", label: "Archway postcard", x: 952, y: 298, w: 62, h: 67.4, src: "/studio/objects/postcard-archway-cecc32d3.webp" },
  { id: "postcard-mountain", label: "Mountain postcard", x: 866, y: 344, w: 72, h: 62.9, src: "/studio/objects/postcard-mountain-8a100d0c.webp" },
  // Top shelf (y≈237); the plant's pot sits on the left end, vines hanging over the edge
  { id: "llama", label: "Llama keepsake", x: 124.0, y: 119.2, w: 72, h: 119.8, src: "/studio/objects/llama-6f990cbe.webp" },
  { id: "projector", label: "Film projector", x: 216.0, y: 141.0, w: 98, h: 98.0, src: "/studio/objects/projector-32d5b8a3.webp" },
  { id: "language-books", label: "Language learning books", x: 333.0, y: 177.1, w: 104, h: 61.9, src: "/studio/objects/language-books-785b15f7.webp" },
  { id: "little-robot", label: "Little robot", x: 459.0, y: 167.8, w: 52, h: 71.2, src: "/studio/objects/little-robot-5dc07c6a.webp" },
  { id: "plant", label: "Trailing plant", x: 22, y: 161.9, w: 100, h: 197.7, src: "/studio/objects/plant-88c5eee0.webp" },
  // Lower shelf (y≈396)
  { id: "vinyl", label: "Vinyl record", x: 70.0, y: 302.9, w: 84, h: 95.1, src: "/studio/objects/vinyl-17e339f3.webp" },
  { id: "camera", label: "Camera", x: 167.0, y: 331.7, w: 76, h: 66.3, src: "/studio/objects/camera-1e7466f6.webp" },
  { id: "headphones", label: "Headphones", x: 256.0, y: 291.5, w: 98, h: 106.5, src: "/studio/objects/headphones-e1218f26.webp" },
  { id: "controller", label: "Game controller", x: 368.0, y: 341.4, w: 84, h: 56.6, src: "/studio/objects/controller-e4f1f596.webp" },
  { id: "vr-headset", label: "VR headset", x: 473, y: 334.7, w: 108, h: 63.3, src: "/studio/objects/vr-headset-0595c11b.webp" },
  { id: "origami-humanoid", label: "Origami figure", x: 515, y: 155.4, w: 40, h: 83.6, src: "/studio/objects/origami-humanoid-465842ea.webp" },
  { id: "marionette", label: "Marionette", x: 567, y: 144.4, w: 46, h: 94.6, src: "/studio/objects/marionette-3bb85eeb.webp" },
  // Sideboard (y≈566)
  { id: "family-photo", label: "Family photo", x: 122, y: 481.6, w: 96, h: 86.4, src: "/studio/objects/family-photo-451451b3.webp" },
  { id: "team-photo", label: "Team photo", x: 222, y: 504.7, w: 86, h: 63.3, src: "/studio/objects/team-photo-4cb979ca.webp" },
  { id: "globe", label: "Globe", x: 311, y: 497.6, w: 54, h: 70.4, src: "/studio/objects/globe-c2d4fc80.webp" },
  { id: "town-square", label: "Town square keepsake", x: 368, y: 509.1, w: 64, h: 58.9, src: "/studio/objects/town-square-9a532d1a.webp" },
  { id: "passport", label: "Passport and boarding pass", x: 431, y: 515, w: 48, h: 53, src: "/studio/objects/passport-38214c47.webp" },
  // Desk (y≈525–600): creative setup
  { id: "pencil-pot", label: "Pencil pot", x: 1210, y: 490.5, w: 36, h: 77.5, src: "/studio/objects/pencil-pot-a8e80d02.webp" },
  { id: "monitor", label: "Computer monitor", x: 1285, y: 440.8, w: 130, h: 111.2, src: "/studio/objects/monitor-296ecfce.webp" },
  { id: "calendar", label: "Wata Killakuna 2024 desk calendar", x: 1250, y: 512, w: 66, h: 53.6, src: "/studio/objects/calendar-99cfdad2.webp" },
  { id: "tablet", label: "Drawing tablet", x: 1311, y: 516.1, w: 108, h: 61.9, src: "/studio/objects/tablet-e66de9b7.webp" },
  { id: "stylus", label: "Stylus", x: 1440, y: 519.9, w: 24, h: 55.1, src: "/studio/objects/stylus-055980ac.webp" },
  { id: "printer-3d", label: "3D printer", x: 1506, y: 432.4, w: 108, h: 129.6, src: "/studio/objects/printer-3d-5abe6156.webp" },
  { id: "circuit-board", label: "Circuit board", x: 1489, y: 555.2, w: 92, h: 42.8, src: "/studio/objects/circuit-board-54e37958.webp" },
  { id: "peru-flag", label: "Peruvian flag", x: 1602, y: 485, w: 52, h: 73.8, src: "/studio/objects/peru-flag-068d00f0.webp" },
  // Sofa: plush on the left cushion, letters on the right
  { id: "plush", label: "Sonic plush", x: 584.0, y: 528.3, w: 112, h: 111.7, src: "/studio/objects/plush-30768680.webp" },
  { id: "board-game", label: "Tabletop game", x: 700, y: 578, w: 118, h: 63.2, src: "/studio/objects/board-game-d7c7f4e1.webp" },
  { id: "letter", label: "Letter from a mentor", x: 820.0, y: 556.7, w: 80, h: 83.3, src: "/studio/objects/letter-d2f5b815.webp" },
  { id: "envelope", label: "Sealed envelope", x: 921.0, y: 603.2, w: 58, h: 36.8, src: "/studio/objects/envelope-c560ea45.webp" },
  // Electric guitar leaning against Reachy's pedestal, beside the sofa's right arm
  { id: "guitar", label: "Electric guitar", x: 968, y: 470, w: 107, h: 260, src: "/studio/objects/guitar-ad70b93a.webp" },
  // Coffee table (y≈780): back row, then front row
  { id: "chicha-morada", label: "Bottle of chicha morada", x: 436, y: 703, w: 30, h: 82.4, src: "/studio/objects/chicha-morada-6b5f717c.webp" },
  { id: "origami-dog", label: "Origami dog", x: 514, y: 705.3, w: 92, h: 79.7, src: "/studio/objects/origami-dog-e3f3ffcb.webp" },
  { id: "mug", label: "Mug of tea", x: 871, y: 735.9, w: 58, h: 49.1, src: "/studio/objects/mug-d6f2d260.webp" },
  { id: "house-key", label: "House key", x: 1038, y: 757, w: 64, h: 51, src: "/studio/objects/house-key-0ecfefa9.webp" },
  { id: "badge", label: "Research badge", x: 647, y: 722.1, w: 66, h: 55.9, src: "/studio/objects/badge-987752e9.webp" },
  { id: "sketchbook", label: "Sketchbook", x: 705, y: 724.2, w: 110, h: 90.8, src: "/studio/objects/sketchbook-f6896e6c.webp" },
  { id: "pencil", label: "Red pencil", x: 838, y: 796.8, w: 64, h: 13.2, src: "/studio/objects/pencil-c175259d.webp" },
  { id: "recipe", label: "Family recipe card", x: 934, y: 755.2, w: 82, h: 62.8, src: "/studio/objects/recipe-ad924141.webp" },
  // Floor
  { id: "backpack", label: "Backpack", x: 290, y: 777.9, w: 124, h: 142.1, src: "/studio/objects/backpack-1f37e912.webp" },
  { id: "sneakers", label: "Sneakers", x: 615.0, y: 845.7, w: 150, h: 84.3, src: "/studio/objects/sneakers-6ab51ba8.webp" },
  { id: "dumbbells", label: "Dumbbells", x: 162, y: 855.1, w: 104, h: 74.9, src: "/studio/objects/dumbbells-88b8bb72.webp" },
  // Coat stand in the front-left corner (drawn last, in front) with the motion-capture suit hanging on it
  { id: "coat-stand", label: "Coat stand", x: 0, y: 458, w: 146, h: 470, src: "/studio/objects/coat-stand-7356f0c5.webp" },
  { id: "mocap-suit", label: "Motion-capture suit", x: 36.4, y: 495.6, w: 90.8, h: 272.6, src: "/studio/objects/mocap-suit-ef3481b7.webp" },
  // ISO 2026 T-shirt draped over the coat stand's right hook
  { id: "iso-shirt", label: "ISO 2026 T-shirt: The World Is Ours", x: 96, y: 466, w: 80, h: 259, src: "/studio/objects/iso-shirt-8e33aeb5.webp" },
  // Symsys cap hanging on the coat stand's left hook
  { id: "symsys-cap", label: "Symsys cap", x: 8, y: 452, w: 72, h: 89, src: "/studio/objects/symsys-cap-62a868ff.webp" },
];

// ── "A look into the past" ─────────────────────────────────────────────
// A second, sparser version of the room: a bed, an empty shelf, a folding table
// and chair. Same artwork size as the present room, so assets use the same
// room-pixel coordinates. The room image holds the furniture only; the objects
// below sit on top of it, placed to match the reference layout.
const P = "/studio/past";
const PAST_ASSETS: Asset[] = [
  // Bookshelf: subject books on the second shelf, stacks on the third and bottom shelves
  { id: "past-books", label: "Mathematics, Physics and Computer Science books", note: "Mathematics, Physics, Computer Science: the three subjects behind everything that came after.", x: 693.4, y: 380, w: 77.2, h: 102, src: `${P}/books-upright-d5debaeb.webp` },
  { id: "past-book-stack", label: "Stack of books", note: "Borrowed, highlighted, re-read.", x: 709.6, y: 538, w: 108.9, h: 64, src: `${P}/book-stack-73178e4b.webp` },
  { id: "past-book-stack-low", label: "Another stack of books", note: "The pile that only ever grew.", x: 690.7, y: 657, w: 110.6, h: 65, src: `${P}/book-stack-73178e4b.webp` },
  // Folding table: thermos, notebook, laptop, pencil pot, printer
  { id: "past-thermos", label: "Thermos", note: "Fuel for long study nights.", x: 1043.5, y: 394, w: 32, h: 117, src: `${P}/thermos-622a6e9d.webp` },
  { id: "past-notebook", label: "Spiral notebook", note: "Where the first ideas were sketched.", x: 1076, y: 482.4, w: 76, h: 35.6, src: `${P}/notebook-5c592bfc.webp` },
  { id: "past-laptop", label: "First laptop", note: "The first laptop: where coding started.", x: 1135, y: 395.4, w: 176, h: 129.6, src: `${P}/laptop-948bae38.webp` },
  { id: "past-pencil-pot", label: "Pencil pot", note: "Pencils for problem sets.", x: 1319.5, y: 420, w: 45.1, h: 96, src: `${P}/pencil-pot-a40046ba.webp` },
  { id: "past-printer", label: "Printer", note: "Printing assignments at the last minute.", x: 1377.8, y: 426, w: 123.4, h: 92, src: `${P}/printer-d7b3467b.webp` },
  // Charger hanging under the table
  { id: "past-power-cable", label: "Laptop charger", note: "Always plugged in.", x: 1080, y: 530, w: 200, h: 167.6, src: `${P}/power-cable-f2ddcf54.webp` },
  // Floor, right: moving boxes with a bundle of jumper wires on top
  { id: "past-boxes", label: "Moving boxes", note: "Moving in: everything that fit in two boxes.", x: 1501.7, y: 662, w: 152.6, h: 90, src: `${P}/boxes-7043c609.webp` },
  { id: "past-jumper-wires", label: "Jumper wires", note: "First jumper wires: the start of tinkering with hardware.", x: 1512, y: 651.8, w: 68, h: 24.2, src: `${P}/jumper-wires-7a4b008e.webp` },
];

type Era = "present" | "past";
const ERAS: Record<Era, { src: string; alt: string; assets: Asset[]; focusX: number }> = {
  present: {
    src: ROOM.src,
    alt: "An illustrated Bauhaus-style studio: a sideboard, a sofa, a coffee table on a rug, a pedestal, a desk and chair, and a window looking out on Stanford's Hoover Tower.",
    assets: ASSETS,
    focusX: 1112, // Reachy
  },
  past: {
    src: "/studio/past/room-past-c5a3157e.webp",
    alt: "The same room in the past: a single bed with a blue blanket, an empty bookshelf, a small window, and a folding table with a red folding chair.",
    assets: PAST_ASSETS,
    focusX: 794, // the empty shelf
  },
};

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const REDUCED_MQ = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => {
  try { return window.matchMedia(REDUCED_MQ).matches; } catch { return false; }
};
/** Live prefers-reduced-motion flag (false during prerender). */
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      try { const mq = window.matchMedia(REDUCED_MQ); mq.addEventListener("change", cb); return () => mq.removeEventListener("change", cb); }
      catch { return () => {}; }
    },
    prefersReducedMotion,
    () => false,
  );
}

/** Resolve once an image URL is downloaded and decoded (never rejects). */
const preload = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
};

function RoomAsset({ a, onOpen }: { a: Asset; onOpen?: (id: string) => void }) {
  const story = onOpen ? STORIES[a.id] : undefined;
  const [idleReady, setIdleReady] = useState(!a.still);
  const [acting, setActing] = useState(false);
  const [hop, setHop] = useState(0);            // click count: replays the hop + caption
  const noteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (noteTimer.current) clearTimeout(noteTimer.current); }, []);
  // One caption at a time: opening one closes the others.
  useEffect(() => {
    if (!a.note) return;
    const close = (e: Event) => { if ((e as CustomEvent<string>).detail !== a.id) setHop(0); };
    window.addEventListener("studio-note", close);
    return () => window.removeEventListener("studio-note", close);
  }, [a.id, a.note]);
  const showNote = () => {
    window.dispatchEvent(new CustomEvent("studio-note", { detail: a.id }));
    setHop((n) => n + 1);
    if (noteTimer.current) clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setHop(0), 3800);
  };
  // Browsers share one playback timeline per animated-image URL, so a one-shot
  // clip that already finished would just show its last frame. We fetch the clip
  // once as a Blob and mint a fresh object URL per play, which always starts at
  // frame 1 and costs no extra download.
  const [actionUrl, setActionUrl] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actionBlob = useRef<Promise<Blob | null> | null>(null);
  const loadAction = () => {
    if (!a.action || actionBlob.current) return actionBlob.current;
    actionBlob.current = fetch(a.action.src).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
    return actionBlob.current;
  };
  const reduced = useReducedMotion();

  // Idle: show the still instantly, swap to the looping animation once decoded,
  // then download the action clip in the background so a click feels instant.
  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    (async () => {
      if (a.still) { await preload(a.src); if (!cancelled) setIdleReady(true); }
      loadAction();
    })();
    return () => { cancelled = true; };
    // loadAction only reads refs/props
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a.src, a.still, reduced]);

  // Tidy up the timer and the last object URL.
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => () => { if (actionUrl) URL.revokeObjectURL(actionUrl); }, [actionUrl]);

  const play = async () => {
    if (!a.action || acting) return;   // let the current performance finish
    setActing(true);
    let ms = 2500;
    if (!reduced) {
      const blob = await loadAction();
      // fallback: a unique query string also restarts the clip (one extra download)
      setActionUrl(blob ? URL.createObjectURL(blob) : `${a.action.src}?play=${Date.now()}`);
      ms = a.action.durationMs;
    }
    // after the performance, open the object's story (e.g. Reachy dances first, then the pop-up appears)
    timer.current = setTimeout(() => { setActing(false); setActionUrl(null); if (story) onOpen?.(a.id); }, ms);
  };

  const style: CSSProperties = {
    left: pct(a.x, ROOM.w), top: pct(a.y, ROOM.h),
    width: pct(a.w, ROOM.w), height: pct(a.h, ROOM.h),
    ...(a.clipBottom !== undefined && { clipPath: `inset(0 0 ${Math.max(0, ((a.y + a.h - a.clipBottom) / a.h) * 100)}% 0)` }),
  };
  const idleSrc = idleReady && !reduced ? a.src : (a.still ?? a.src);
  const actionSrc = a.action && (reduced ? (a.action.still ?? a.action.src) : actionUrl);

  const img = acting && actionSrc
    ? <img key={actionSrc} src={actionSrc} alt="" draggable={false} />
    : <img key="idle" src={idleSrc} alt="" draggable={false} />;

  if (!a.action && a.note && !story) {
    return (
      <button
        type="button"
        className="studio__asset studio__asset--interactive studio__asset--note"
        style={style}
        data-asset={a.id}
        data-open={hop > 0 || undefined}
        onClick={showNote}
        onKeyDown={(e) => { if (e.key === "Escape") setHop(0); }}
        aria-label={a.label}
        aria-expanded={hop > 0}
      >
        <span key={hop} className={hop > 0 ? "studio__hop" : undefined} style={{ display: "block", width: "100%", height: "100%" }}>{img}</span>
        {hop > 0 && <span className="studio__note" role="status">{a.note}</span>}
      </button>
    );
  }
  if (!a.action && story) {
    return (
      <button
        type="button"
        className="studio__asset studio__asset--interactive studio__asset--story"
        style={style}
        data-asset={a.id}
        onClick={() => onOpen?.(a.id)}
        aria-haspopup="dialog"
        aria-label={`${a.label}: ${story.title}`}
        title={a.label}
      >
        {img}
      </button>
    );
  }
  if (!a.action) {
    return (
      <div className="studio__asset" style={style} data-asset={a.id} role="img" aria-label={a.label} title={a.label}>
        {img}
      </div>
    );
  }
  return (
    <button
      type="button"
      className="studio__asset studio__asset--interactive"
      style={style}
      data-asset={a.id}
      data-acting={acting || undefined}
      onClick={play}
      onPointerEnter={() => { if (!reduced) loadAction(); }}
      aria-label={acting ? `${a.label} is dancing` : `${a.label}${a.sleepy ? " is asleep" : ""}. ${a.action.cta}`}
    >
      {img}
      {a.sleepy && !acting && (
        <span className="studio__zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>
      )}
    </button>
  );
}

export default function StudioRoom() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [canPan, setCanPan] = useState(false);
  // The present room is what everyone sees; "#past" (or the button) opens the past.
  const [era, setEra] = useState<Era>("present");
  const room = ERAS[era];
  // Story pop-up: which object is open, and the element to return focus to on close.
  const [openId, setOpenId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const openStory = (id: string) => { opener.current = document.querySelector<HTMLElement>(`[data-asset="${id}"]`); setOpenId(id); };
  const closeStory = useCallback(() => { setOpenId(null); opener.current?.focus(); }, []);

  useEffect(() => {
    const sync = () => setEra(window.location.hash === "#past" ? "past" : "present");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // Warm the past room so the switch is instant.
  useEffect(() => { const t = setTimeout(() => preload(ERAS.past.src), 1500); return () => clearTimeout(t); }, []);

  const toggleEra = () => {
    const next: Era = era === "present" ? "past" : "present";
    const go = () => {
      flushSync(() => setEra(next)); // commit inside the view transition so it captures the new room
      history.replaceState(null, "", next === "past" ? "#past" : window.location.pathname + window.location.search);
    };
    // Cross-fade between the two rooms where the browser supports it.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !prefersReducedMotion()) doc.startViewTransition(go);
    else go();
  };

  // On narrow/portrait screens the room is wider than the viewport: start the
  // view centred on the room's focus point and let people swipe to explore.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let first = true;
    const update = () => {
      const overflow = stage.scrollWidth - stage.clientWidth;
      const pans = getComputedStyle(stage).overflowX === "auto" && overflow > 40;
      setCanPan(pans);
      if (pans && (first || stage.scrollLeft === 0)) {
        const target = (room.focusX / ROOM.w) * stage.scrollWidth - stage.clientWidth / 2;
        stage.scrollLeft = Math.max(0, Math.min(overflow, target));
      }
      first = false;
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [room.focusX]);

  return (
    <section className="studio" aria-labelledby="studio-title" data-era={era}>
      <style>{`
        .studio { position: relative; margin-top: var(--site-nav-h); height: calc(100svh - var(--site-nav-h)); min-height: 320px; background: ${ROOM.wall}; }
        .studio__stage { position: absolute; inset: 0; overflow: hidden; }
        /* Landscape: fit the WHOLE room inside the stage (never cropped), centred.
           Leftover space is the wall colour; the image edges fade into it so there's no hard seam. */
        .studio__scene {
          position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          width: min(100%, calc((100svh - var(--site-nav-h)) * ${ROOM.w} / ${ROOM.h}));
          aspect-ratio: ${ROOM.w} / ${ROOM.h};
        }
        .studio__room {
          -webkit-mask-image: linear-gradient(to right, transparent 0, #000 2.5%, #000 97.5%, transparent 100%), linear-gradient(to bottom, #000 0, #000 96%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image: linear-gradient(to right, transparent 0, #000 2.5%, #000 97.5%, transparent 100%), linear-gradient(to bottom, #000 0, #000 96%, transparent 100%);
          mask-composite: intersect;
        }
        /* Portrait / narrow (taller than 4:3): keep full height, pan sideways. */
        @media (max-aspect-ratio: 4/3) {
          .studio__stage { overflow-x: auto; overflow-y: hidden; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
          .studio__stage::-webkit-scrollbar { display: none; }
          .studio__scene { left: 0; top: 0; transform: none; height: 100%; width: auto; }
          .studio__room { -webkit-mask-image: none; mask-image: none; }
        }
        .studio__room { position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; }
        .studio__asset { position: absolute; }
        .studio__asset img { width: 100%; height: 100%; display: block; object-fit: contain; user-select: none; -webkit-user-drag: none; }
        .studio__asset--interactive {
          padding: 0; border: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1); transform-origin: 50% 100%;
        }
        .studio__asset { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1); transform-origin: 50% 100%; }
        .studio__asset--interactive:not([data-acting]):hover { transform: translateY(-2%) scale(1.03); }
        .studio__asset:not(.studio__asset--interactive):hover { transform: translateY(-3%) scale(1.04); }
        /* soft warm glow that follows the object's outline on hover / keyboard focus */
        .studio__asset img { transition: filter 0.3s ease; }
        .studio__asset:hover img,
        .studio__asset--interactive:focus-visible img {
          filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 10px rgba(251, 191, 36, 0.75)) drop-shadow(0 0 22px rgba(251, 191, 36, 0.4));
        }
        .studio__asset--interactive:focus-visible { outline: 3px solid var(--bauhaus-red); outline-offset: 4px; border-radius: 12px; }
        .studio__asset--interactive[data-acting] { cursor: default; }

        /* floating "z z z" while asleep */
        .studio__zzz { position: absolute; right: 4%; top: 2%; width: 30%; height: 30%; pointer-events: none; }
        .studio__zzz i {
          position: absolute; font-style: normal; font-family: var(--font-body); font-weight: 800; color: var(--bauhaus-blue);
          opacity: 0; animation: studioZ 2.7s ease-in-out infinite;
        }
        .studio__zzz i:nth-child(1) { left: 0;   bottom: 0;   font-size: clamp(9px, 0.9vw, 14px); }
        .studio__zzz i:nth-child(2) { left: 30%; bottom: 30%; font-size: clamp(11px, 1.1vw, 17px); animation-delay: 0.9s; }
        .studio__zzz i:nth-child(3) { left: 62%; bottom: 62%; font-size: clamp(13px, 1.35vw, 21px); animation-delay: 1.8s; }
        @keyframes studioZ { 0% { opacity: 0; transform: translateY(6px); } 30% { opacity: 1; } 80% { opacity: 0.9; } 100% { opacity: 0; transform: translateY(-10px); } }

        @media (prefers-reduced-motion: reduce) { .studio__zzz i { animation: none; opacity: 0.8; } }

        .studio__label {
          position: absolute; z-index: 2; left: var(--gutter); top: clamp(16px, 3vw, 32px); margin: 0; pointer-events: none;
          font-family: var(--font-body); font-weight: 800; font-size: clamp(14px, 1.5vw, 22px);
          letter-spacing: 0.02em; text-transform: uppercase; color: var(--ink);
        }
        .studio__label span { color: var(--bauhaus-red); }
        .studio__hint {
          position: absolute; z-index: 2; left: 50%; bottom: 16px; transform: translateX(-50%); pointer-events: none;
          padding: 6px 14px; border-radius: 999px; background: rgba(13,13,13,0.78); color: var(--cream);
          font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
          white-space: nowrap; animation: studioHint 4s ease forwards;
        }
        /* clickable objects (past room): hop + caption bubble */
        .studio__asset--note { overflow: visible; }
        .studio__asset--note[data-open] img { filter: drop-shadow(0 0 2px rgba(255,255,255,0.95)) drop-shadow(0 0 10px rgba(251,191,36,0.75)) drop-shadow(0 0 22px rgba(251,191,36,0.4)); }
        .studio__hop { animation: studioHop 0.5s cubic-bezier(0.22,1,0.36,1); transform-origin: 50% 100%; }
        @keyframes studioHop { 0% { transform: none } 35% { transform: translateY(-10%) scale(1.06, 0.96) } 65% { transform: translateY(0) scale(0.97, 1.03) } 100% { transform: none } }
        .studio__note {
          position: absolute; z-index: 5; left: 50%; bottom: calc(100% + 10px); transform: translateX(-50%);
          width: max-content; max-width: 240px; padding: 10px 14px; border: 2px solid var(--ink); border-radius: 12px;
          background: var(--cream); color: var(--ink); box-shadow: 3px 3px 0 var(--ink); pointer-events: none;
          font-family: var(--font-body); font-size: 13px; font-weight: 600; line-height: 1.35; text-align: left; white-space: normal;
          animation: studioNote 3.8s ease forwards;
        }
        .studio__note::after { content: ""; position: absolute; left: 50%; top: 100%; width: 10px; height: 10px; background: var(--cream); border-right: 2px solid var(--ink); border-bottom: 2px solid var(--ink); transform: translate(-50%, -5px) rotate(45deg); }
        @keyframes studioNote { 0% { opacity: 0; transform: translate(-50%, 6px) } 8%, 88% { opacity: 1; transform: translate(-50%, 0) } 100% { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .studio__hop { animation: none } .studio__note { animation: none } }
        @keyframes studioHint { 0%, 70% { opacity: 1 } 100% { opacity: 0 } }

        /* era switch: "A look into the past" / "Back to the present" */
        .studio__era {
          position: absolute; z-index: 3; right: var(--gutter); top: clamp(12px, 2.6vw, 28px);
          display: inline-flex; align-items: center; gap: 10px; padding: 9px 16px 9px 12px;
          border: 2px solid var(--ink); border-radius: 999px; background: var(--cream); color: var(--ink);
          box-shadow: 3px 3px 0 var(--ink); cursor: pointer;
          font-family: var(--font-body); font-weight: 800; font-size: clamp(11px, 1vw, 13px); letter-spacing: 0.1em; text-transform: uppercase;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.2s ease;
        }
        .studio__era:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--ink); background: #fff; }
        .studio__era:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--ink); }
        .studio__era:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
        .studio__era svg { width: 18px; height: 18px; flex: none; transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
        .studio__era:hover svg { transform: rotate(-30deg); }
        .studio[data-era="past"] .studio__era svg { transform: scaleX(-1); }
        .studio[data-era="past"] .studio__era:hover svg { transform: scaleX(-1) rotate(-30deg); }
        .studio__era-tag {
          position: absolute; z-index: 2; left: var(--gutter); top: calc(clamp(16px, 3vw, 32px) + clamp(22px, 2.2vw, 32px)); margin: 0; pointer-events: none;
          font-family: var(--font-body); font-size: clamp(11px, 0.95vw, 13px); font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--bauhaus-blue);
        }
        @media (max-width: 560px) { .studio__era-text { display: none; } .studio__era { padding: 10px; } }
        ::view-transition-old(root), ::view-transition-new(root) { animation-duration: 0.6s; }
      `}</style>

      <h1 id="studio-title" className="studio__label"><span>✦</span> Interactive Studio</h1>
      {era === "past" && <p className="studio__era-tag">A look into the past</p>}

      <button
        type="button"
        className="studio__era"
        onClick={toggleEra}
        aria-pressed={era === "past"}
        aria-label={era === "past" ? "Back to the present studio" : "A look into the past: see the room as it used to be"}
      >
        {/* rewind clock */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v4.5h4.5" /><path d="M12 7.5V12l3 2" />
        </svg>
        <span className="studio__era-text">{era === "past" ? "Back to the present" : "A look into the past"}</span>
      </button>

      <div className="studio__stage" ref={stageRef}>
        <div className="studio__scene">
          <img
            key={room.src}
            className="studio__room"
            src={room.src}
            alt={room.alt}
            width={ROOM.w}
            height={ROOM.h}
            fetchPriority="high"
            draggable={false}
          />
          {room.assets.map((a) => <RoomAsset key={a.id} a={a} onOpen={openStory} />)}
        </div>
      </div>

      {canPan && <p className="studio__hint" aria-hidden="true">← Swipe to explore →</p>}
      {openId && STORIES[openId] && <StudioStory story={STORIES[openId]} onClose={closeStory} />}
    </section>
  );
}

/* Personal Artifacts: the collage on /experience/personal-artifacts.
 * A STORY is what opens in the lightbox (title, text, links and a gallery).
 * A TILE is one piece of the collage; several tiles can open the same story at different media.
 * Desktop layout is a 12-column grid of square cells: d = [column, column span, row, row span].
 * Phones use a 4-column grid: m = [column span, row span], placed in the order of `mo`. */

export type Media = {
  type: "image" | "video";
  src: string;
  poster?: string;
  w: number;
  h: number;
  alt: string;
  /* Background shown behind letterboxed media (charts, print plates). */
  bg?: string;
};

export type Story = {
  title: string;
  kind: string;
  meta: string;
  text: string;
  media: Media[];
  links?: { label: string; href: string }[];
  accent: string;
};

export type Tile = {
  id: string;
  story: string;
  /* Which of the story's media the tile shows, and where the lightbox opens. */
  at: number;
  label: string;
  d: [number, number, number, number];
  m: [number, number];
  mo: number;
  fit?: "contain";
  /* The Peru tile cycles through its four ink plates on hover. */
  plates?: boolean;
};

const A = "/artifacts";
const S = "/studio/stories";
const PAPER = "#F6F1E6";
const CHART = "#FAF7ED";

export const PLATES = [
  { ink: "Cornflower", color: "#62A8E5", src: `${A}/plate-cornflower-4a8c88c7.webp` },
  { ink: "Fluorescent pink", color: "#FF48B0", src: `${A}/plate-fluorescentpink-a75b9520.webp` },
  { ink: "Yellow", color: "#FFE800", src: `${A}/plate-yellow-45122f8a.webp` },
  { ink: "Black", color: "#1a1a1a", src: `${A}/plate-black-9995f64a.webp` },
];

export const STORIES: Record<string, Story> = {
  peru: {
    title: "PERU",
    kind: "Risograph poster",
    meta: "Personal poster · four-ink risograph · 2026",
    text: "My final personal poster: the Andes in flat color, separated into four risograph inks (cornflower, fluorescent pink, yellow and black). Each ink is printed from its own plate, one pass at a time, and the colors only meet on the paper. Hover the poster in the collage to watch the plates go by.",
    accent: "#FF48B0",
    media: [
      { type: "image", src: `${A}/peru-poster-bcfd47a1.webp`, w: 1111, h: 1652, alt: "Risograph poster reading PERU, with mountains in cornflower blue, fluorescent pink, yellow and black" },
      ...PLATES.map((p): Media => ({ type: "image", src: p.src, w: 741, h: 1101, alt: `The ${p.ink.toLowerCase()} plate of the PERU poster on its own`, bg: PAPER })),
    ],
  },
  tanforan: {
    title: "Reconstructing the Tanforan Art School",
    kind: "3D web",
    meta: "EE292J: Designing for Authenticity · Stanford · Spring 2026 · Team project",
    text: "In 1942, Japanese Americans were held at the Tanforan racetrack in San Bruno before being sent to inland camps. There, the artist Chiura Obata founded an art school: 23 courses, 17 teachers and exhibitions that drew 9,000 visitors. Our team rebuilt the camp in 3D so you can walk through it. The first prototype was built in Blender and PlayCanvas; the second is a Three.js website with info panels along the way.",
    accent: "#E63329",
    links: [
      { label: "Walk through it", href: "https://playcanv.as/b/47bfbe4d" },
      { label: "Code on GitHub", href: "https://github.com/mathbecsan/tanforan-art-school" },
    ],
    media: [
      { type: "video", src: `${A}/tan-walk-ee23f1f1.mp4`, poster: `${A}/tan-walk-poster-46881de4.webp`, w: 1280, h: 776, alt: "Walking between the barracks of the rebuilt Tanforan camp at dusk" },
      { type: "image", src: `${A}/tan-hall-6f3a2d75.webp`, w: 1280, h: 776, alt: "A lit mess hall in the 3D reconstruction" },
      { type: "image", src: `${A}/tan-panel-ebad39fb.webp`, w: 1280, h: 776, alt: "An info panel titled Instruction Under Confinement floating in the 3D camp" },
      { type: "video", src: `${A}/tan-blender-4aa8661c.mp4`, poster: `${A}/tan-blender-poster-3e6db5ac.webp`, w: 960, h: 720, alt: "Aerial view of the barrack rows being built in Blender" },
      { type: "video", src: `${A}/tan-sand-af823d7b.mp4`, poster: `${A}/tan-sand-poster-1ae8047c.webp`, w: 960, h: 582, alt: "The first prototype: barracks on sand" },
    ],
  },
  lab: {
    title: "Robots, dancers, data",
    kind: "Reel",
    meta: "Lab reel · 2026",
    text: "Twelve seconds from the lab: Reachy Mini, motion capture, Reachoreo in VR, the Gitandem game, a data story and more.",
    accent: "#005CAA",
    links: [
      { label: "Reachoreo case study", href: "/experience/human-robot-interaction/reachoreo" },
      { label: "Gitandem case study", href: "/experience/human-robot-interaction/gita" },
    ],
    media: [
      { type: "video", src: `${A}/reel-lab-4c47bf46.mp4`, poster: `${A}/reel-lab-poster-52d89c72.webp`, w: 720, h: 900, alt: "A fast reel of robots, motion capture, VR dancing and a pixel-art game" },
    ],
  },
  kawsay: {
    title: "Kawsay Ripuy",
    kind: "Short film",
    meta: "Animated short · sped up 8×",
    text: "My animated short film, sped up 8×: the whole four-minute story in 30 seconds. The full version, with narration, is on my YouTube channel.",
    accent: "#FBBF24",
    media: [
      { type: "video", src: `${S}/kawsay-ripuy-fast-78c18410.mp4`, poster: `${A}/kawsay-poster-aa0aca62.webp`, w: 960, h: 540, alt: "Kawsay Ripuy, sped up: a boy in a plaid shirt in a dim room, then mountains and stars" },
    ],
  },
  iso: {
    title: "The World Is Ours",
    kind: "Apparel",
    meta: "ISO 2026 shirt · Stanford International Student Orientation",
    text: "The shirt I designed for Stanford's International Student Orientation, worn by around 200 international freshmen.",
    accent: "#E63329",
    media: [
      { type: "image", src: `${S}/iso-tshirt-54439b9f.webp`, w: 900, h: 1200, alt: "Red ISO 2026 T-shirt reading The World Is Ours" },
      { type: "image", src: `${S}/iso-tshirt-2-fcb1f484.webp`, w: 900, h: 1200, alt: "Back of the ISO T-shirt with country names" },
    ],
  },
  bdd: {
    title: "Beyond the Digital Divide",
    kind: "Data story",
    meta: "CS 448B: Data Visualization · Stanford · Team project",
    text: "A data story about Quechua-language media in Peru. My part, the third visualization and the conclusion, maps where the 64 media projects we catalogued come from, by region and medium (radio reaches the most places), and counts Quechua speakers census by census: more people each time, but a smaller share of the country, from 16.5% in 1993 to 13.6% in 2017.",
    accent: "#E63329",
    media: [
      { type: "image", src: `${A}/bdd-map-f9083edd.webp`, w: 1816, h: 916, alt: "Map of Peru next to a heatmap of Quechua-language media projects by region and medium", bg: CHART },
      { type: "image", src: `${A}/bdd-yarn-289e1a07.webp`, w: 1600, h: 620, alt: "Three balls of red yarn growing in size: 3.18 million Quechua speakers in 1993, 3.36 million in 2007 and 3.74 million in 2017", bg: CHART },
    ],
  },
  logo: {
    title: "MATHBECSAN",
    kind: "Brand mark",
    meta: "Wordmark and motion",
    text: "My Bauhaus wordmark: letters built from circles, triangles and bars in red, blue and yellow, animated for this site.",
    accent: "#FBBF24",
    media: [
      { type: "video", src: "/experience-screen4/logostory.mp4", poster: "/experience-screen4/logostory-poster.jpg", w: 1280, h: 720, alt: "The MATHBECSAN wordmark assembling from geometric shapes" },
    ],
  },
  design: {
    title: "Design reel",
    kind: "Reel",
    meta: "Moving moodboard · 2026",
    text: "A moving moodboard of my design work: app screens and mascots, 3D worlds and this portfolio.",
    accent: "#FF48B0",
    links: [{ label: "Speak.io case study", href: "/experience/app-development/speakio" }],
    media: [
      { type: "video", src: `${A}/reel-design-b16495e9.mp4`, poster: `${A}/reel-design-poster-cc584035.webp`, w: 720, h: 892, alt: "A four-panel moodboard of app screens, a chameleon mascot, 3D scenes and portfolio pages" },
    ],
  },
  nightfall: {
    title: "Nightfall · Concept sketches",
    kind: "Sketchbook",
    meta: "Hand-drawn concepts for a narrative platformer",
    text: "My hand-drawn concepts for Nightfall, our narrative platformer: the original Infinity Train, Butch, Mara and the Conductor.",
    accent: "#005CAA",
    media: [
      { type: "image", src: `${S}/nightfall-mara-7fcd31c8.webp`, w: 1001, h: 1200, alt: "Character sheet of Mara" },
      { type: "image", src: `${S}/nightfall-train-97b920a5.webp`, w: 768, h: 506, alt: "Pencil sketch of the Infinity Train interior" },
      { type: "image", src: `${S}/nightfall-butch-8d34d7c6.webp`, w: 1200, h: 680, alt: "Character sheet of Butch with facial expressions" },
      { type: "image", src: `${S}/nightfall-conductor-8edd12f2.webp`, w: 1200, h: 902, alt: "Sketches of the Conductor and train creatures" },
    ],
  },
  board: {
    title: "Tabletop game: AI futures",
    kind: "Tabletop",
    meta: "Card game prototype",
    text: "A card game about steering AI: train or stay safe, push the doom track up or keep it down.",
    accent: "#FBBF24",
    media: [
      { type: "image", src: `${S}/board-game-4-78e8097c.webp`, w: 1200, h: 900, alt: "The game laid out on a table: cards, tokens and the doom track" },
      { type: "image", src: `${S}/board-game-1-22a3293d.webp`, w: 1200, h: 900, alt: "Round summary and Export Controls cards" },
      { type: "image", src: `${S}/board-game-2-d8418088.webp`, w: 1200, h: 900, alt: "Aligned and Accelerationist cards next to a stack of 404 cards" },
    ],
  },
  print3d: {
    title: "3D printing",
    kind: "3D print",
    meta: "Fresh off the printer",
    text: "Fresh off the 3D printer: a little blue dog with a red bow.",
    accent: "#005CAA",
    media: [
      { type: "image", src: `${S}/3d-print-bc52ab8a.webp`, w: 675, h: 1200, alt: "A blue 3D-printed dog wearing a red ribbon" },
    ],
  },
};

export const TILES: Tile[] = [
  { id: "peru", story: "peru", at: 0, label: "PERU", d: [1, 4, 1, 6], m: [4, 6], mo: 1, plates: true },
  { id: "tan-walk", story: "tanforan", at: 0, label: "Tanforan Art School", d: [5, 8, 1, 4], m: [4, 2], mo: 2 },
  { id: "tan-hall", story: "tanforan", at: 1, label: "Mess hall", d: [5, 4, 5, 2], m: [2, 1], mo: 3 },
  { id: "tan-blender", story: "tanforan", at: 3, label: "Building the camp", d: [9, 4, 5, 2], m: [2, 1], mo: 4 },
  { id: "lab", story: "lab", at: 0, label: "Robots, dancers, data", d: [1, 4, 7, 5], m: [4, 5], mo: 6 },
  { id: "kawsay", story: "kawsay", at: 0, label: "Kawsay Ripuy", d: [5, 6, 7, 3], m: [4, 2], mo: 7 },
  { id: "iso", story: "iso", at: 0, label: "The World Is Ours", d: [11, 2, 7, 3], m: [2, 3], mo: 8 },
  { id: "bdd-yarn", story: "bdd", at: 1, label: "Quechua speakers", d: [5, 4, 10, 2], m: [4, 2], mo: 11, fit: "contain" },
  { id: "logo", story: "logo", at: 0, label: "MATHBECSAN", d: [9, 4, 10, 2], m: [4, 2], mo: 12 },
  { id: "tan-sand", story: "tanforan", at: 4, label: "Prototype 1", d: [1, 4, 12, 2], m: [4, 2], mo: 5 },
  { id: "bdd-map", story: "bdd", at: 0, label: "Beyond the Digital Divide", d: [5, 4, 12, 2], m: [4, 2], mo: 10, fit: "contain" },
  { id: "design", story: "design", at: 0, label: "Design reel", d: [9, 4, 12, 5], m: [4, 5], mo: 13 },
  { id: "nightfall", story: "nightfall", at: 0, label: "Nightfall", d: [1, 3, 14, 3], m: [2, 2], mo: 14 },
  { id: "board", story: "board", at: 0, label: "AI futures", d: [4, 3, 14, 3], m: [2, 2], mo: 15 },
  { id: "print3d", story: "print3d", at: 0, label: "3D print", d: [7, 2, 14, 3], m: [2, 3], mo: 9 },
];

/* Lightbox order: stories in the order their first tile appears. */
export const STORY_ORDER = TILES.reduce<string[]>((acc, t) => (acc.includes(t.story) ? acc : [...acc, t.story]), []);

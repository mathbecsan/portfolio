/* Every published project, in one place.
 *
 * A project can belong to several fields. List them in `categories`, home field first:
 * the project then shows up on every one of those field pages (/experience/<field>), with
 * "Also in" tags linking to the others. To add a project, add one entry here; to put an
 * existing project in another field, add that field's slug to its `categories`.
 *
 * Field slugs are the keys of FIELD_NAMES below (the same slugs the /experience/<field> URLs use). */

export const FIELD_NAMES: Record<string, string> = {
  "music-production": "Music Production",
  "human-robot-interaction": "Human-Robot Interaction",
  "data-visualization": "Data Visualization",
  "digital-fabrication": "Digital Fabrication",
  "photography": "Photography",
  "immersive-technologies": "Immersive Technologies",
  "visual-arts-crafting": "Visual Arts & Crafting",
  "uxui": "UX/UI Implementation",
  "personal-artifacts": "Personal Artifacts",
  "physical-digital-animation": "Physical and Digital Animation",
  "game-development": "Game Development",
  "app-development": "App Development",
  "filmmaking": "Filmmaking",
  "web-development": "Web Development",
  "physical-computing-hardware": "Physical Computing & Hardware",
  "ai-governance-research": "AI Governance Research",
  "community-education": "Community-Centered Education Prototypes",
};

export type Project = {
  /** stable id, also the last part of the URL */
  slug: string;
  title: string;
  href: string;
  /** fields this project belongs to, home field first */
  categories: string[];
  /** short line of year and topics, e.g. "2026 · Motion capture · Film" */
  meta: string;
  /** one or two sentences for cards */
  summary: string;
  /** a slightly longer paragraph for the field index rows */
  blurb: string;
  /** accent colour for hover states */
  accent: string;
  image: string;
  video?: string;
  /** when it shipped, "YYYY-MM". The project with the latest date is the
   * "Latest project" on /projects; give a new project a date to put it there. */
  date?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "parola-paradoxa",
    title: "Pʰår̃ølâ p̚ar̃ádøxá",
    href: "/experience/music-production/parola-paradoxa",
    categories: ["music-production", "data-visualization"],
    meta: "2025 · Spatial audio · Data visualization",
    summary: "An original soundtrack made of voices in 13 languages, mixed for headphones in REAPER and shown as a 3D audio visualization.",
    blurb: "My final project for MUSIC 19AX in Stanford’s Arts Intensive: speech from native speakers, Stanford students and the internet, cut and placed around the listener in a binaural REAPER mix, then played through a credited 3D audio visualizer whose sphere I chart second by second.",
    accent: "#E63329",
    image: "/case-studies/parola-paradoxa/thumb-poster.jpg",
    video: "/case-studies/parola-paradoxa/thumb.mp4",
    date: "2025-09",
  },
  {
    slug: "unicode-silicon",
    title: "Unicode × SILICON",
    href: "/experience/ai-governance-research/unicode-silicon",
    categories: ["ai-governance-research", "community-education"],
    meta: "2025 · Language policy · Unicode CLDR · Fieldwork",
    summary: "A summer with Stanford SILICON and Unicode: interviews on how language communities decide new words, CLDR terms pulled from open corpora, and a poster at AISES.",
    blurb: "As a 2025 SILICON-Unicode intern I interviewed Quechua speakers in Peru and language experts in Africa and South Asia about who decides new words, pulled CLDR interface terms out of Meta's NLLB corpus, drafted the Decider report, and presented the research as a poster at AISES.",
    accent: "#FBBF24",
    image: "/case-studies/unicode-silicon/field-lamas.webp",
    date: "2025-08",
  },
  {
    slug: "connection",
    title: "Connection",
    href: "/experience/human-robot-interaction/connection",
    categories: ["human-robot-interaction"],
    meta: "2026 · Motion capture · Humanoid dance",
    summary: "Teaching humanoid robots salsa starts with data: a motion-captured Latin duet, turned into skeletons and 3D animation with TinyPilot, Claude and Blender.",
    blurb: "Humanoid robots learn to dance from mocap, and almost none of it is Latin dance. Stephanie Zhao and I danced a salsa duet in motion-capture suits, then turned it into skeletons in TinyPilot and 3D animation with Claude and Blender via MCP: a first step toward teaching a humanoid salsa, set against twenty years of robot dance.",
    accent: "#E63329",
    image: "/case-studies/connection/thumb-poster-ff467b0c.jpg",
    video: "/case-studies/connection/thumb-ef99e32c.mp4",
  },
  {
    slug: "reachy-polyglot-science",
    title: "Human-Centered Robotics: Immersive Language and STEM Learning in Extreme Environments with Interactive Embodied AI",
    href: "/experience/human-robot-interaction/reachy-polyglot-science",
    categories: ["human-robot-interaction", "community-education"],
    meta: "2026 · Embodied AI · Multilingual STEM",
    summary: "Conversations, experiments and reactions from our first Reachy Mini user sessions, on the way to co-teaching science workshops in rural schools in Junín, Peru.",
    blurb: "Teaching science in every language with a Reachy Mini robot. Conversations, experiments and reactions from our first user sessions, on the way to rural schools in Junín, Peru.",
    accent: "#FBBF24",
    image: "/case-studies/reachy-polyglot/room-hands-poster.jpg",
    video: "/case-studies/reachy-polyglot/room-hands.mp4",
  },
  {
    slug: "gita",
    title: "Gitandem",
    href: "/experience/human-robot-interaction/gita",
    categories: ["human-robot-interaction", "game-development"],
    meta: "2026 · Robot following · Game design",
    summary: "When does Gita, a robot that follows one person, lose you? Six clips, the rules they became, and a pixel-art game where you lead.",
    blurb: "Gita follows one person at walking pace. I filmed where it loses track or runs into things, turned each moment into a rule, and built a six-room maze game where you have to walk a route it can follow.",
    accent: "#D4E43A",
    image: "/case-studies/gita/thumb-poster-717d5834.jpg",
    video: "/case-studies/gita/thumb-6f169e11.mp4",
  },
  {
    slug: "beat-in-sync",
    title: "Beat in Sync (Prototype)",
    href: "/experience/human-robot-interaction/beat-in-sync",
    categories: ["human-robot-interaction", "physical-computing-hardware"],
    meta: "2026 · Biosignals · Reachy Mini · Weekly check-ins",
    summary: "An art piece shaped by heartbeats while people talk and play music with Reachy. Built week by week: assembly, first reactions, other robots, a safe heart circuit.",
    blurb: "With Victoria Virgen: people talk and play music with Reachy while a heart-rate circuit listens, and their pulse turns the room into moving light. Follow the build week by week, from assembling the robots to the circuit.",
    accent: "#F472B6",
    image: "/case-studies/beat-in-sync/thumb-poster-97ca0eb0.jpg",
    video: "/case-studies/beat-in-sync/thumb-976401c1.mp4",
  },
  {
    slug: "reachoreo",
    title: "Reachoreo (Final Project)",
    href: "/experience/human-robot-interaction/reachoreo",
    categories: ["human-robot-interaction", "immersive-technologies", "game-development"],
    meta: "2026 · VR dance game · Reachy Mini · Meta Quest 3",
    summary: "A VR dance game for Meta Quest 3: dance with Reachy Mini robots in real places at Stanford, and lead a real one with your body. Arms-only scoring makes seated play the full game.",
    blurb: "A VR dance game and an installation: follow a coach through eight dance styles with Reachy Minis and four companion robots beside you, or lead a real Reachy with your own body. Built for people with mobility disabilities and older adults, and played standing or seated.",
    accent: "#38BDF8",
    image: "/case-studies/reachoreo/g18-crew-poster-9e77bee3.jpg",
    video: "/case-studies/reachoreo/g18-crew-2de8b80e.mp4",
    date: "2026-12",
  },
  {
    slug: "aruco-markers",
    title: "Bit by Bit (Mini Game)",
    href: "/experience/human-robot-interaction/aruco-markers",
    categories: ["human-robot-interaction", "game-development", "community-education"],
    meta: "2026 · ArUco markers · Puzzle game for kids",
    summary: "A 12-level puzzle game that teaches children to design ArUco markers, inspired by real markers around the Stanford Robotics Center.",
    blurb: "After office hours with Yalcin, I photographed the markers robots read all around the Stanford Robotics Center, then made a 12-level puzzle game where children learn to design their own: its parts, its data, how a robot reads it and where to put it.",
    accent: "#6B73FF",
    image: "/case-studies/aruco-markers/thumb-8dfb90da.jpg",
  },
  {
    slug: "speakio",
    title: "Speak.io",
    href: "/experience/app-development/speakio",
    categories: ["app-development", "uxui"],
    meta: "2026 · AI language learning · iOS",
    summary: "An AI language-learning app you talk to. I led UX research and front-end, and it won Best Generative Research in CS377U.",
    blurb: "An AI language-learning app you talk to: AI tutors, real-life scenes, human teachers and a multilingual community in one place. I led UX research and front-end in React Native, and we tested it with 62 learners over 14 days. Best Generative Research Award in Stanford's CS377U.",
    accent: "#F0B100",
    image: "/app-dev/demo-poster.jpg",
    video: "/app-dev/tile.mp4",
    date: "2026-06",
  },
];

/** The most recently shipped project (latest `date`), shown as "Latest project" on /projects. */
export function latestProject(): Project {
  const dated = PROJECTS.filter((p) => p.date);
  if (!dated.length) return PROJECTS[PROJECTS.length - 1];
  return dated.reduce((a, b) => (b.date! >= a.date! ? b : a));
}

/** "2026-12" → "December 2026" */
export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** Projects tagged with a field: the ones whose home field it is first, then the ones that also belong to it. */
export function projectsIn(field: string): Project[] {
  const tagged = PROJECTS.filter((p) => p.categories.includes(field));
  return [...tagged.filter((p) => p.categories[0] === field), ...tagged.filter((p) => p.categories[0] !== field)];
}

/** The other fields a project belongs to, as links, for "Also in" tags. */
export function otherFields(p: Project, field: string) {
  return p.categories.filter((c) => c !== field && FIELD_NAMES[c]).map((c) => ({ slug: c, name: FIELD_NAMES[c], href: `/experience/${c}` }));
}

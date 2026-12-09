import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, FullVideo, LoopVideo, Section, SectionNav } from "@/components/CaseStudy";
import { ClipTabs, Compare, Count, Deck, Gallery, Journey, MoveLibrary, Risks, type Move, type Shot, type TabItem } from "./Interactive";
import { MEDIA } from "./media";
import { RC_CSS } from "./styles";

/* Reachoreo — final project for CS334 Robots and Arts (Stanford, Fall 2026). A VR dance game for Meta Quest 3 and
 * the installation built around it. Content comes from the final report; the page is organised around the questions
 * a first-time visitor asks (what is it, what is it like, why, who played it, how did it get here, how is it built).
 * Media: /public/case-studies/reachoreo (names in media.ts). Clips of levels that use licensed songs, footage of
 * people who haven't agreed to be shown, and third-party images are left out on purpose. Process media from the
 * Beat in Sync and Connection pages is reused from their folders. */

export const metadata: Metadata = {
  title: "Reachoreo — Mathias Becerra",
  description: "Reachoreo is a VR dance game for Meta Quest 3 where you dance with Reachy Mini robots in real places at Stanford. Arms-only scoring makes seated play the full game. Final project, CS334 Robots and Arts.",
};

const m = (k: string) => MEDIA[k];
const clip = (k: string) => ({ src: m(k), poster: m(`${k}-poster`) });
const css = (o: Record<string, string | number>) => o as CSSProperties;
const BIS = "/case-studies/beat-in-sync";
const CON = "/case-studies/connection";
const RED = "var(--bauhaus-red)", YEL = "var(--bauhaus-yellow)", BLU = "var(--bauhaus-blue)";

const NAV = [
  { id: "work", label: "The work" },
  { id: "game", label: "Inside the game" },
  { id: "why", label: "Why dance" },
  { id: "visit", label: "The visit" },
  { id: "people", label: "Who played" },
  { id: "process", label: "How it evolved" },
  { id: "build", label: "How it's built" },
  { id: "context", label: "Context" },
  { id: "team", label: "Team & growth" },
  { id: "next", label: "What's next" },
  { id: "appendix", label: "Appendix" },
];

/* ── Inside the game ─────────────────────────────────────────────────────────── */
const MODES: TabItem[] = [
  { id: "coach", tab: "Dance with the coach", color: RED, tag: "Mode 1 · scored", title: "Follow the coach, beat by beat",
    clip: clip("g03-merengue"), alt: "Merengue level: the coach dances in front of the player's blue avatar while ratings pop up on each beat",
    body: <><p>Eight levels, eight styles. On every beat the game compares the direction of your upper and lower arms with the coach&apos;s, and checks that your wrists actually moved. Then it rates the beat <b>Excellent, Great, Nice, OK or Miss</b>.</p><p>Streaks build combos, and long combos tip into <b>Fever</b>. A 3-2-1 count-in starts every song and every resume.</p></> },
  { id: "freestyle", tab: "Freestyle with Reachy", color: BLU, tag: "Mode 2 · scored", title: "Improvise, and dance with the robot",
    clip: clip("g11-freestyle"), alt: "Freestyle: the player improvises on the original track Encendido while two Reachys dance alongside",
    body: <><p>No coach to copy. The score adds up how much you move, how varied and how big your movement is, how well you keep the beat, and a <b>Reachy score</b> for how much the robots move because of you.</p><p>That last number is the project&apos;s thesis in arithmetic: connection measured as the effect one body has on another.</p></> },
  { id: "follow", tab: "Follow me", color: "#7C3AED", tag: "Mode 3 · teleoperation", title: "You lead, the Reachys copy you",
    clip: clip("g13-follow"), alt: "Follow me: both virtual Reachys turn and tilt as the player moves their head and hands",
    body: <><p>Your shoulder line turns Reachy&apos;s body, your head moves its head, your hand tilt moves its antennas, and crouching lowers its head. The mapping builds on the Honda Research Institute&apos;s reachy-vr-quest by Chao Wang, extended for dance.</p><p>The same stream drives a physical Reachy Mini on the table, over the headset&apos;s USB cable. The puppeteer is the player, in plain sight.</p></> },
  { id: "free", tab: "Free dance", color: YEL, tag: "Mode 4 · no score", title: "Just music and robots",
    clip: clip("g12-free"), alt: "Free dance: the player dances without a score while the Reachys move to the music",
    body: <p>No ratings, no results screen. A mode for warming up, for a first-time visitor who wants to look around, or for anyone who just wants to move.</p> },
];

const LEVELS = [
  { s: "Merengue", t: "Notanico Merengue", k: "g03-merengue", shot: "s-03-notanico-merengue", c: RED },
  { s: "Samba + capoeira", t: "Lagoa", k: "g04-lagoa", shot: "s-04-lagoa", c: "#16A34A" },
  { s: "Hip-hop", t: "Vicious", k: "g06-vicious", shot: "s-06-vicious", c: "#0F766E" },
  { s: "Disco", t: "Disco con Tutti", k: "g07-disco", shot: "s-07-disco-con-tutti", c: "#7C3AED" },
  { s: "Swing", t: "Zazie", k: "g08-zazie", shot: "s-08-zazie", c: BLU },
];

const PLACES: TabItem[] = [
  { id: "src", tab: "SRC dance studio", color: RED, title: "SRC dance studio", img: { src: m("s-17-place-src-dance-studio"), alt: "The SRC dance studio in VR: mirror wall, barre, dance mark, the coach and two Reachys on plinths" }, alt: "",
    body: <p>The room the experience was first designed for: a mirror wall and a barre, so you can watch your avatar dance with the coach.</p> },
  { id: "hoover", tab: "Hoover Tower", color: YEL, title: "Hoover Tower", img: { src: m("s-17-place-hoover-tower"), alt: "Hoover Tower in VR, with the stage rig set up in the plaza" }, alt: "",
    body: <p>Outdoors, under the tower. The mirror becomes a freestanding panel so the same choreography works in the open air.</p> },
  { id: "memchu", tab: "Memorial Church", color: BLU, title: "Memorial Church", img: { src: m("s-17-place-memorial-church"), alt: "The Main Quad in front of Memorial Church in VR, with the dance mark and the robots" }, alt: "",
    body: <p>The Main Quad in front of the church&apos;s façade, the most recognisable spot on campus.</p> },
  { id: "mcmurtry", tab: "McMurtry Building", color: "#0F766E", title: "McMurtry Building", img: { src: m("s-17-place-mcmurtry-building"), alt: "The McMurtry art building in VR with the stage rig in front" }, alt: "",
    body: <p>The art building, a nod to where this class lives. All four places share one stage rig: the dance mark, coach, mirror and two Reachy spots never move, so every level works everywhere.</p> },
];

const CREW: TabItem[] = [
  { id: "all", tab: "The whole crew", color: RED, title: "Four companions join the Reachys", clip: clip("g18-crew"), alt: "Headset view in the SRC studio: Mirokai, Stretch 3, Sprout and gitamini dance with the coach and the Reachys",
    body: <p>Each companion can be switched on per song. A hidden copy of the coach plays slightly ahead, so robots with slower motors still land on the beat with the Reachys.</p> },
  { id: "mirokai", tab: "Mirokai", color: "#7C3AED", title: "Mirokai", clip: clip("g19-mirokai"), alt: "Mirokai, a round-bodied robot on a ball base, dancing to swing next to the player",
    body: <p>Enchanted Tools&apos; robot that rolls on a ball. Built from simple shapes and matched to photos, with an original face.</p> },
  { id: "stretch", tab: "Stretch 3", color: YEL, title: "Stretch 3", clip: clip("g20-stretch"), alt: "Stretch 3, a tall mobile robot with a telescoping arm, dancing to disco at Hoover Tower",
    body: <p>Built from Hello Robot&apos;s official URDF with its real motor speeds. Its lift rises across a whole phrase instead of bouncing on every beat, because the real motor can&apos;t do more.</p> },
  { id: "sprout", tab: "Sprout", color: "#16A34A", title: "Sprout", clip: clip("g21-sprout"), alt: "Sprout, a friendly humanoid robot, dancing to samba at Memorial Church",
    body: <p>Fauna Robotics&apos; humanoid, made with the image-to-3D tool TRELLIS from Fauna&apos;s published front and side views, then cut into 15 jointed links.</p> },
  { id: "gitamini", tab: "gitamini", color: BLU, title: "gitamini", clip: clip("g22-gitamini"), alt: "gitamini, a small two-wheeled cargo robot, rocking to merengue at the McMurtry Building",
    body: <p>Piaggio Fast Forward&apos;s following robot, from my own photo scan with the KIRI Engine app. It rocks and spins on its two wheels.</p> },
];

const sh = (k: string, caption: string, group: string): Shot => ({ src: m(k), caption, group, alt: caption });
const SHOT_GROUPS = ["Menus", "Levels", "Modes & moods", "Places & crew", "Full song"];
const SHOTS: Shot[] = [
  sh("s-01-main-menu", "Main menu: dance with the coach, freestyle with Reachy, how to play, settings", "Menus"),
  sh("s-01-freestyle-modes", "Freestyle has three flavours: with Reachy, improvise, and Follow me", "Menus"),
  sh("s-01-how-to-play", "How to play, readable inside the headset", "Menus"),
  sh("s-01-settings", "Settings: place, robots, standing or seated, coach view, count-in and audio", "Menus"),
  sh("s-02-song-selection", "The song library, sorted by genre", "Menus"),
  sh("s-02-latin-songs", "Filtering the library by genre", "Menus"),
  sh("s-02-favorites", "Hearts keep favourite songs one tap away", "Menus"),
  sh("s-15-pause-screen", "Pause, with volume and a way out", "Menus"),
  sh("s-15-resume-countdown", "Resuming always counts 3-2-1 first", "Menus"),
  sh("s-16-results-summary", "Results: points, best combo, ratings and how in sync you were", "Menus"),
  ...LEVELS.flatMap((l) => [
    sh(`${l.shot}-first-person`, `${l.s}: what the player sees`, "Levels"),
    sh(`${l.shot}-player-and-reachys`, `${l.s}: the player between the two Reachys`, "Levels"),
    sh(`${l.shot}-wide`, `${l.s}: wide, with the coach`, "Levels"),
  ]),
  sh("s-11-freestyle-player", "Freestyle with Reachy, close", "Modes & moods"),
  sh("s-11-freestyle-wide", "Freestyle with Reachy, wide", "Modes & moods"),
  sh("s-12-free-dance", "Free dance, no score", "Modes & moods"),
  sh("s-13-follow-me-wide", "Follow me: both Reachys copy the player", "Modes & moods"),
  sh("s-13-follow-me-reachy-close-reachy-mini", "Follow me, close on a Reachy", "Modes & moods"),
  sh("s-14-reachy-moods-screen", "The moods screen: expressions on controller buttons", "Modes & moods"),
  sh("s-14-reachy-happy", "Reachy happy", "Modes & moods"),
  sh("s-14-reachy-surprised", "Reachy surprised", "Modes & moods"),
  sh("s-14-reachy-dance", "Reachy dancing", "Modes & moods"),
  sh("s-18-src-dance-studio-first-person", "Headset view with the whole crew, SRC studio", "Places & crew"),
  sh("s-18-src-dance-studio-companions-wide", "The whole crew, wide", "Places & crew"),
  sh("s-18-src-dance-studio-companions-side", "The whole crew from the side", "Places & crew"),
  sh("s-18-mirokai-close-src-dance-studio", "Mirokai, close", "Places & crew"),
  sh("s-18-stretch-3-close-src-dance-studio", "Stretch 3, close", "Places & crew"),
  sh("s-18-sprout-close-src-dance-studio", "Sprout, close", "Places & crew"),
  sh("s-18-gitamini-close-src-dance-studio", "gitamini, close", "Places & crew"),
  sh("s-19-mirokai-dancing-with-the-player-src-dance-studio", "Mirokai dancing with the player", "Places & crew"),
  sh("s-19-mirokai-close-src-dance-studio", "Mirokai mid-move", "Places & crew"),
  sh("s-19-src-dance-studio-first-person", "Swing in the studio, headset view", "Places & crew"),
  sh("s-19-src-dance-studio-companions-wide", "Swing with Mirokai, wide", "Places & crew"),
  sh("s-19-src-dance-studio-companions-side", "Swing with Mirokai, side", "Places & crew"),
  sh("s-20-hoover-tower-first-person", "Hoover Tower, headset view", "Places & crew"),
  sh("s-20-hoover-tower-companions-wide", "Hoover Tower with Stretch 3, wide", "Places & crew"),
  sh("s-20-hoover-tower-companions-side", "Hoover Tower, side", "Places & crew"),
  sh("s-20-stretch-3-close-hoover-tower", "Stretch 3 at Hoover Tower", "Places & crew"),
  sh("s-20-stretch-3-dancing-with-the-player-hoover-tower", "Stretch 3 dancing with the player", "Places & crew"),
  sh("s-21-memorial-church-first-person", "Memorial Church, headset view", "Places & crew"),
  sh("s-21-memorial-church-companions-wide", "Memorial Church with Sprout, wide", "Places & crew"),
  sh("s-21-memorial-church-companions-side", "Memorial Church, side", "Places & crew"),
  sh("s-21-sprout-close-memorial-church", "Sprout at Memorial Church", "Places & crew"),
  sh("s-21-sprout-dancing-with-the-player-memorial-church", "Sprout dancing with the player", "Places & crew"),
  sh("s-22-mcmurtry-building-first-person", "McMurtry Building, headset view", "Places & crew"),
  sh("s-22-mcmurtry-building-companions-wide", "McMurtry with gitamini, wide", "Places & crew"),
  sh("s-22-mcmurtry-building-companions-side", "McMurtry, side", "Places & crew"),
  sh("s-22-gitamini-close-mcmurtry-building", "gitamini at McMurtry", "Places & crew"),
  sh("s-22-gitamini-dancing-with-the-player-mcmurtry-building", "gitamini dancing with the player", "Places & crew"),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => sh(`s-23-full-song-notanico-merengue-moment-${n}`, `Full merengue run, moment ${n} of 10`, "Full song")),
  sh("s-23-full-song-notanico-merengue-results", "The end of the run: 975,000 points, 179 Excellent, 0 Miss, “In perfect sync!”", "Full song"),
];

/* ── The visit ──────────────────────────────────────────────────────────────── */
const JOURNEY = [
  { k: "Through the glass", title: "You see it before you try it", img: { src: m("r-room-3"), alt: "The glass-walled domestic suite at the Stanford Robotics Center seen from the corridor" },
    caption: "The SRC domestic suite from the corridor. The glass wall is part of the piece.",
    body: <><p>Walking through the SRC, visitors see a person in a headset dancing, a small Reachy Mini moving on the table, and the live view of the headset. Latin music carries into the corridor.</p><p>Many came in because a friend or family member was already dancing.</p></> },
  { k: "The invitation", title: "Stand or sit?", img: { src: m("r-room-4"), alt: "Inside the suite: the rug that marks the play area, the sofa and the director's desk" },
    caption: "The marked play area faces the physical Reachy; the director's desk sits to the side.",
    body: <p>I welcomed people at the door, often in Spanish, asked whether they wanted to stand or sit, fitted the headset and placed them on the dance mark facing Reachy.</p> },
  { k: "Choosing", title: "A place you know, a song you love", clip: clip("g02-songs"), alt: "Picking a song by genre in the VR menu with a pointer ray",
    caption: "In the headset: pick a Stanford place, then a song by genre. Most visitors picked a Latin song first.",
    body: <p>The menus are built for a first-timer in VR: big buttons, a pointer ray and a sound on every press.</p> },
  { k: "Dancing", title: "Coach in front, a Reachy on each side", clip: clip("g04-lagoa"), alt: "Samba level: the coach in front, a Reachy on each side, ratings flashing on the beat",
    caption: "The coach counts in 3-2-1. Every beat flashes a rating and combos climb into Fever.",
    body: <p>Outside the headset the real Reachy turns, tilts and wiggles its antennas with the player. People watching see both dancers at once, the person and the small robot. They cheer, laugh and dance along.</p> },
  { k: "Leading the robot", title: "The roles flip", clip: clip("t2-d"), alt: "Mathias in the headset leading a physical Reachy Mini on the table with his movements",
    caption: "Follow me in the real room: the player moves, the physical Reachy follows.",
    body: <p>In Follow me and Freestyle, the virtual and physical Reachys copy the player&apos;s head and hands. This was often the moment of surprise: people looked up from the headset and saw a real robot moving because of them.</p> },
  { k: "Exit", title: "Out of breath, smiling", img: { src: m("s-23-full-song-notanico-merengue-results"), alt: "Results screen reading In perfect sync, with points, best combo and ratings" },
    caption: "The results screen: score, best combo, ratings, and how in sync you were.",
    body: <p>Most people took the headset off smiling and out of breath, and handed it to the next family member.</p> },
];

const DORM: Shot[] = [
  ["r-dorm-compact-robotics-lab-with-glass-corridor-5", "Design render: the suite from the glass corridor"],
  ["r-dorm-compact-robotics-lab-with-glass-corridor-7", "Design render: the corridor view, closer"],
  ["r-dorm-compact-robotics-lab-from-entrance-8", "Design render: from the entrance"],
  ["r-dorm-compact-robotics-lab-interior-9", "Design render: the interior"],
  ["r-dorm-compact-robotics-lab-sofa-and-robots-2", "Design render: sofa and robots"],
  ["r-dorm-reverse-view-of-a-compact-robotics-lab-1", "Design render: the reverse view"],
  ["r-dorm-robotics-lab-entrance-with-articulated-arm-3", "Design render: the entrance, with the lab's robot arm"],
  ["r-dorm-ceiling-view-of-a-compact-robotics-lab-6", "Design render: ceiling view"],
  ["r-dorm-compact-robotics-lab-from-above-4", "Design render: from above"],
  ["r-dorm-clean-cable-routing-behind-sofa-2", "Cables routed behind the sofa, so no one in a headset can trip"],
  ["r-dorm-reachy-workspace-cable-routing-1", "Reachy's workspace and its cables"],
  ["r-dorm-corrected-reachy-dorm-wiring-plan", "The wiring plan: Reachy, director, headset user, water"],
  ["r-env-setup", "Placing Reachy, the director and the user"],
  ["r-striped-glass", "The striped glass, as people see it from outside"],
  ["r-studio-concept", "The first concept, for the SRC dance studio, before the room changed"],
].map(([k, c]) => ({ src: m(k), alt: c, caption: c, group: "Design" }));
const ROOM: Shot[] = ["The suite before setup", "A mannequin and the striped glass", "The glass wall from the corridor", "Play area, sofa and desk", "The live view on the TV", "The play area facing Reachy"]
  .map((c, i) => ({ src: m(`r-room-${i + 1}`), alt: `The real installation in the SRC domestic suite: ${c.toLowerCase()}`, caption: c, group: "As built" }));

/* ── How it's built ─────────────────────────────────────────────────────────── */
const styleOf = (n: string) =>
  /salsa|samba|capoeira|rumba|belly/i.test(n) ? "Latin & world" : /ballet/i.test(n) ? "Ballet" : /jazz|swing|can can/i.test(n) ? "Jazz & swing" : /hip hop|funk/i.test(n) ? "Hip-hop & funk" : "Retro & club";
const MOVES: Move[] = Object.keys(MEDIA).filter((k) => k.startsWith("m-") && !k.endsWith("-poster")).sort().map((k) => {
  const raw = k.replace(/^m-\d+-/, "").replace(/-/g, " ");
  const name = raw.replace(/\b\w/g, (c) => c.toUpperCase()).replace("Hip Hop", "Hip-hop").replace(/ (On|The) /g, (s) => s.toLowerCase());
  return { name, style: styleOf(raw), clip: clip(k) };
});

const RISKS = [
  { t: "Doing everything myself", cost: "No one to debug with, no one to cover a failure while I talked with visitors, and four days with very little sleep.", reward: "A project that is entirely mine, rooted in my family's dances, my body and my beliefs, and proof that I could lead a piece from idea to gallery." },
  { t: "One laptop for everything", cost: "Game, robot, headset link, projector and TV all ran through my computer: a single point of failure that was stressful to debug live.", reward: "When the TV failed, one source meant I could re-route the live view to a projector and keep the dance visible." },
  { t: "The headset as the main medium", cost: "One player at a time, setup takes a while, some visitors hesitate to put on a headset, and the audience needs a working display.", reward: "The most immersive version of the idea. The visitors most drawn to it were grandparents, who tried to follow every move." },
  { t: "A live physical robot", cost: "Sometimes Reachy stayed still, especially in Freestyle with Reachy. In a piece about a robot responding to you, a frozen robot is the worst failure.", reward: "When it worked, people looked up and saw a real machine moving because of their body. That moment is the argument." },
  { t: "VR teleoperation, from week 8", cost: "The biggest departure from Beat in Sync, a hard conversation with my partner, and a new project with very little time.", reward: "Follow me, where the player becomes Reachy's choreographer, and the whole direction of Reachoreo." },
];

const BUILD_PHOTOS: [string, string][] = [["01", "9f1b211b"], ["03", "7e0c162d"], ["06", "79671d95"], ["09", "414e944a"], ["12", "be6d734d"], ["14", "2759ca01"]];

const SLIDES = [
  ["01", "Reachoreo: dancing with robots in VR, beat by beat"], ["02", "Motivation"], ["03", "What is Reachoreo?"], ["04", "Where it started: human dance"],
  ["06", "HRI in VR"], ["07", "Robots with personality"], ["08", "Prototype 1: Encendido"], ["09", "Dancing with real robots"], ["10", "Encendido, the full run"],
  ["11", "The concept: Reachoreo VR"], ["12", "Designing the space"], ["13", "The coach's dance moves"], ["14", "Dance at Stanford"], ["15", "Menus and modes"],
  ["16", "The song library"], ["20", "More ways to play"], ["21", "Reachy moods and sounds"], ["24", "What's next"], ["25", "Thank you"],
].map(([n, title]) => ({ src: m(`deck-${n}`), title }));

const Card = ({ c, n, t, children }: { c?: string; n?: string; t: string; children: ReactNode }) => (
  <div className="rc-card" style={c ? css({ "--c": c }) : undefined}>{n && <span className="rc-card__n">{n}</span>}<h3>{t}</h3><p>{children}</p></div>
);
const Voice = ({ c, who, children }: { c: string; who: string; children: ReactNode }) => (
  <blockquote className="rc-voice" style={css({ "--c": c })}><p>{children}</p><cite>{who}</cite></blockquote>
);

export default function ReachoreoCaseStudy() {
  return (
    <main className="cs rc">
      <CaseStudyStyles />
      <style>{RC_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Opening screen ─────────────────────────────────────────────── */}
      <header className="rc-hero">
        <div className="rc-shapes" aria-hidden="true"><i /><i /></div>
        <div className="rc-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Reachoreo" },
          ]} />
          <div className="rc-hero__grid">
            <div>
              <div className="rc-logo" aria-hidden="true"><i /><i /><i /></div>
              <p className="rc-k">Final project · CS334 Robots and Arts · Stanford, Fall 2026</p>
              <h1 className="rc-h1">Reach<em>oreo</em></h1>
              <p className="rc-hero__sub">The art of gamified choreobotics</p>
              <p className="rc-hero__lede">
                A VR dance game where you dance with <b>Reachy Mini</b> robots in real places at Stanford, and lead a real one
                with your own body. It scores only your arms, so the whole game can be played standing or seated.
              </p>
              <div className="rc-hero__ctas">
                <a className="rc-btn rc-btn--solid" href="#work">Watch a full song <span aria-hidden="true">↓</span></a>
                <a className="rc-btn" href="#visit">Walk through a visit</a>
              </div>
            </div>
            <figure className="rc-hero__media" style={{ margin: 0 }}>
              <span className="rc-hero__badge">Headset view</span>
              <LoopVideo src={m("g18-crew")} poster={m("g18-crew-poster")} label="Headset view: the coach dances hip-hop between two Reachy Minis while Mirokai, Stretch 3, Sprout and gitamini dance along in the SRC studio" />
              <figcaption>The whole crew in the SRC dance studio: the coach, two Reachys and four companion robots, each moving only as its real body can.</figcaption>
            </figure>
          </div>

          <div className="rc-stats">
            <div><b style={{ color: RED }}>8</b><span>levels in eight dance styles</span></div>
            <div><b style={{ color: YEL }}>4</b><span>ways to play</span></div>
            <div><b style={{ color: "#38BDF8" }}>4</b><span>places at Stanford</span></div>
            <div><b style={{ color: RED }}>85</b><span>Reachy expressions and sounds</span></div>
            <div><b style={{ color: YEL }}>4</b><span>days to build the game before the Dec 2 showcase</span></div>
          </div>

          <dl className="rc-meta">
            <div><dt>Made by</dt><dd>Mathias Becerra Sanchez: design, code, choreography, research, set and hosting</dd></div>
            <div><dt>Grew out of</dt><dd><Link href="/experience/human-robot-interaction/beat-in-sync">Beat in Sync</Link>, with Victoria Virgen</dd></div>
            <div><dt>Mentor</dt><dd>Yalcin Tur</dd></div>
            <div><dt>Built with</dt><dd>Unity 6, Meta Quest 3, Movement SDK, Reachy Mini SDK, Mixamo, Blender</dd></div>
          </dl>
        </div>
      </header>

      <SectionNav items={NAV} />

      {/* ── 01 The work ─────────────────────────────────────────────── */}
      <Section id="work" n={1} label="The work" title="A dance game, and an installation built around it" tone="paper">
        <Count label="Abstract" tone="light" />
        <div className="rc-split">
          <div>
            <p className="cs-p">
              Reachoreo is a virtual reality dance game in which people dance with Reachy Mini, a small and expressive robot.
              Wearing a Meta Quest headset, players follow a virtual coach through eight levels, from merengue and samba to
              hip-hop and swing, earning points for matching the coach&apos;s arm movements on the beat. In <b>Follow me</b>, a real
              Reachy Mini on the table copies the player&apos;s head and arm movements in real time, so the player becomes the
              robot&apos;s choreographer.
            </p>
            <p className="cs-p">
              It is designed for people with mobility disabilities and for older adults, for whom exercise is often repetitive, hard
              to get to or not designed for their bodies. Inspired by Dr. Catie Cuan&apos;s choreorobotics, it treats dance as a shared
              language between people and machines, and asks whether a playful partner that responds to you can make movement
              feel like play.
            </p>
          </div>
          <div className="rc-cards" style={css({ "--cols": 1 })}>
            <Card c={RED} n="● The game" t="Meta Quest 3 · Unity 6 · body tracking">You stand or sit in a real Stanford place. A coach dances in front of you and a Reachy Mini on each side. Four ways to play, a song library by genre, and four companion robots.</Card>
            <Card c={BLU} n="▲ The installation" t="A glass-walled domestic suite at the SRC">A marked play area facing a physical Reachy Mini, a director&apos;s desk, water for players and cables routed behind the sofa. People walking by see the dance before they try it.</Card>
          </div>
        </div>

        <h3 className="rc-sub">One full song, start to finish</h3>
        <div className="rc-split rc-split--wide">
          <div>
            <p className="cs-p">A complete merengue run with the whole crew, as the game records it. The ratings, combos and robot reactions are the game responding live, not edited in.</p>
            <ul className="cs-list">
              <li><b>975,000 points</b>, 179 Excellent and 0 Miss.</li>
              <li>The view rotates between the headset, the player between the Reachys, and each companion robot.</li>
              <li>Music: “Notanico Merengue” by Kevin MacLeod (CC BY 4.0).</li>
            </ul>
            <p className="rc-note">Gameplay clips were recorded in the Unity editor with a simulated player whose joints feed the scoring exactly like real body tracking. The room, headset and robot footage further down is real.</p>
          </div>
          <Figure caption="Full song with sound, 3:17. Nothing downloads until you press play.">
            <FullVideo src={m("g23-fullsong")} poster={m("g23-fullsong-poster")} label="A full merengue level played start to finish with the coach, two Reachys and four companion robots, ending on the results screen" />
          </Figure>
        </div>

        <div className="rc-argue">
          <small>The argument</small>
          <p>Everyone deserves to dance. Movement and joy shouldn&apos;t depend on having a fully able body, a dance studio or the ability to leave home. Robots and VR should bring people back into their bodies, not out of them.</p>
        </div>
      </Section>

      {/* ── 02 Inside the game ─────────────────────────────────────── */}
      <Section id="game" n={2} label="Inside the game" title="Four ways to dance with a robot" tone="ink">
        <Count label="Modes" />
        <ClipTabs items={MODES} label="Ways to play" hint="Pick a mode to see it played" />

        <h3 className="rc-sub rc-sub--sq">Eight levels, eight styles</h3>
        <p className="cs-p">The levels open with the Latin dances of my family in Peru. Each coach is cut to its song&apos;s beats, bars and sections by a song-analysis tool I wrote. The five levels below use free music by Kevin MacLeod. The salsa, electronic ballet and pop-rock levels use licensed songs, so they are played in person but not shown here.</p>
        <div className="rc-grid" style={css({ "--cols": 5 })}>
          {LEVELS.map((l) => (
            <Figure key={l.k} caption={<><b style={{ color: l.c }}>{l.s}</b> · {l.t}</>}>
              <LoopVideo src={m(l.k)} poster={m(`${l.k}-poster`)} label={`${l.s} level: the player dances with the coach and two Reachys`} />
            </Figure>
          ))}
        </div>

        <h3 className="rc-sub rc-sub--tri">Real places at Stanford</h3>
        <ClipTabs items={PLACES} label="Places" />
        <div style={{ maxWidth: 760, marginTop: 20 }}>
          <Figure caption="Travelling between the four places from the menu.">
            <LoopVideo src={m("g17-places")} poster={m("g17-places-poster")} label="The stage rig travelling from the SRC studio to Hoover Tower, Memorial Church and the McMurtry Building" />
          </Figure>
        </div>

        <h3 className="rc-sub">Companion robots, honest bodies</h3>
        <p className="cs-p">Every robot in the game, virtual or physical, moves only within its real joints and speeds. What you dance with in VR is what the real robot could do, which is also why the same movement can be sent to a physical Reachy.</p>
        <ClipTabs items={CREW} label="Companion robots" />

        <h3 className="rc-sub rc-sub--sq">Moods, pause and results</h3>
        <div className="rc-grid">
          <Figure caption="Reachy's moods come from Pollen Robotics' emotions library: 85 recorded expressions in seven moods, used to cheer, never to scold.">
            <LoopVideo src={m("g14-moods")} poster={m("g14-moods-poster")} label="Reachy cycling through happy, surprised and dancing expressions" />
          </Figure>
          <Figure caption="Pause, volume, and a 3-2-1 count before the music comes back.">
            <LoopVideo src={m("g15-pause")} poster={m("g15-pause-poster")} label="The pause menu and the 3-2-1 resume countdown" />
          </Figure>
          <Figure caption="Results: points, best combo, every rating and how in sync you were.">
            <LoopVideo src={m("g16-results")} poster={m("g16-results-poster")} label="The results summary screen" />
          </Figure>
        </div>
        <div className="rc-grid" style={css({ "--cols": 2, marginTop: 16 })}>
          <Figure caption="The main menu and settings, built for VR.">
            <LoopVideo src={m("g01-menu")} poster={m("g01-menu-poster")} label="Navigating the main menu and settings with a pointer ray" />
          </Figure>
          <Figure caption="The whole crew with sound (hip-hop, “Vicious” by Kevin MacLeod).">
            <FullVideo src={m("g18-crew-full")} poster={m("g18-crew-full-poster")} label="Headset view of the whole crew dancing hip-hop, with sound" />
          </Figure>
        </div>

        <h3 className="rc-sub rc-sub--tri">Every screen, up close</h3>
        <p className="rc-hint"><span aria-hidden="true">▲</span>Choose a set, then open any image. Arrow keys move through the viewer; Esc closes it.</p>
        <Gallery shots={SHOTS} groups={SHOT_GROUPS} />
      </Section>

      {/* ── 03 Why dance ───────────────────────────────────────────── */}
      <Section id="why" n={3} label="Why dance" title="The game I would have wanted when I couldn't move" tone="cream">
        <Count label="Project identity" tone="light" />
        <div className="rc-split">
          <div>
            <p className="cs-p">Growing up in Peru, I heard Andean huayno and Afro-Peruvian festejo next to bachata, cumbia and rumba from across Latin America. I come from a family of artists: ceramicists, origami folders and dancers.</p>
            <p className="cs-p">After paralysis and losing mobility, I took medical leave from Stanford. I remember the wires around me in the hospital, one appointment after another, and how much of my life revolved around what my body could and couldn&apos;t do. Somewhere in all of that, I realised how much I missed moving just because it felt good.</p>
            <p className="cs-p">When I came back, a familiar song could still make me want to move, even when I wasn&apos;t sure what that movement would look like now. I learned that a PhD student in Stanford&apos;s Movement Lab had taught a humanoid robot to dance rumba, and I wondered whether a robot partner could pick up on the movements I was able to make and follow my lead, even if all I had to offer at first was a small movement.</p>
          </div>
          <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 2 })}>
            <Figure caption="Me as a child in Peru.">
              <img src={m("i-peru-kid-2")} alt="Mathias as a small child in Peru, smiling outdoors" loading="lazy" decoding="async" style={css({ "--ar": "3/4" })} />
            </Figure>
            <Figure caption="In traditional Andean wear.">
              <img src={m("i-peru-kid-3")} alt="Mathias as a child wearing a traditional Andean chullo and woven poncho" loading="lazy" decoding="async" style={css({ "--ar": "3/4" })} />
            </Figure>
            <div style={{ gridColumn: "1 / -1" }}>
              <Figure caption="Back in Peru, at Machu Picchu, with the flag.">
                <img src={m("i-peru-flag")} alt="Mathias holding the Peruvian flag in front of Huayna Picchu" loading="lazy" decoding="async" style={css({ "--ar": "4/3" })} />
              </Figure>
            </div>
          </div>
        </div>

        <h3 className="rc-sub">Every design choice makes the argument</h3>
        <div className="rc-cards">
          {[
            ["Dance is a right, not a reward for able bodies", "Scoring reads only the arms, and seated mode is the full game. A wheelchair user and a standing player play the same levels for the same score."],
            ["Exercise can come to you", "The studio, the coach, the music and the partners all live in a headset in your own room. The installation sits in a domestic suite, not on a stage, for the same reason."],
            ["Play, not therapy", "Rehab is often repetitive and lonely. A coach, ratings, combos, Fever and songs you love make reaching, turning and lifting your arms feel like a performance, not a prescription."],
            ["Limits are choreography", "Reachy has no legs, so the rhythm moves into its head and antennas. A partner with a small body shows you can dance fully with what you have."],
            ["Partners, not replacements", "In Follow me, Reachy only moves when you move. A body, even a seated one, sets a real machine in motion. If technology is going to change us, it should change us toward movement."],
            ["Embodiment over conversation", "After scripted words felt hollow in earlier sessions, I removed speech completely. Robots earn connection through timing, posture and responsiveness."],
            ["Culture belongs in technology", "The game opens with merengue and samba, dances of many Latin American families, and I welcomed visitors in Spanish."],
            ["Dancing is social, even in a headset", "The glass walls, the live view and families taking turns turned a solo VR game into a shared event."],
            ["Familiar places invite you in", "Dancing in front of Hoover Tower or Memorial Church puts you in a community you know, not an abstract void."],
          ].map(([t, d], i) => <Card key={t} c={[RED, YEL, BLU][i % 3]} n={String(i + 1).padStart(2, "0")} t={t}>{d}</Card>)}
        </div>
        <p className="rc-note">What this does and doesn&apos;t claim: the game is designed for players with mobility disabilities but hasn&apos;t been tested with them yet, and the observations about older visitors further down come from one event, not from measured data.</p>
      </Section>

      {/* ── 04 The visit ───────────────────────────────────────────── */}
      <Section id="visit" n={4} label="The visit" title="From the glass wall to the results screen" tone="paper">
        <Count label="Audience journey" tone="light" />
        <p className="rc-hint"><span aria-hidden="true">▲</span>Step through a visit with the buttons or the numbered rail.</p>
        <Journey steps={JOURNEY} />

        <h3 className="rc-sub rc-sub--sq">Designed for one room, built in another, in a day</h3>
        <p className="cs-p">I designed for the SRC dance studio. Two days before the showcase I learned it wouldn&apos;t be held there, and my card didn&apos;t open the glass-walled domestic suite until the day before. I redesigned the installation for a room I had never worked in and built it in one day.</p>
        <Compare
          before={{ src: m("r-dorm-compact-robotics-lab-with-glass-corridor-5"), alt: "Design render of the suite seen from the glass corridor" }}
          after={{ src: m("r-room-3"), alt: "Photo of the real suite seen from the corridor" }}
          beforeLabel="Designed" afterLabel="Built"
          caption="Drag the handle, or focus it and use the arrow keys, to compare the design render with the real room." />

        <div className="rc-split" style={{ marginTop: 28 }}>
          <Figure caption="Setting up the room, in 15 seconds.">
            <LoopVideo src={m("e-room-setup")} poster={m("e-room-setup-poster")} label="An animated walkthrough of setting up the room: rug, desk, Reachy and cables" />
          </Figure>
          <ul className="cs-list">
            <li><b>A marked play area</b> facing the physical Reachy Mini.</li>
            <li><b>A director&apos;s desk</b> where I ran the game and the robot.</li>
            <li><b>Seats</b> for people watching, and <b>water</b> for players.</li>
            <li><b>Every cable routed behind the sofa</b>, so no one in a headset could trip.</li>
            <li>Whatever I could find to <b>black out the light</b> and make it feel like a place to dance, not a lab.</li>
          </ul>
        </div>

        <h3 className="rc-sub rc-sub--tri">Renders, plans and photos</h3>
        <Gallery shots={[...DORM, ...ROOM]} groups={["Design", "As built"]} />

        <h3 className="rc-sub">What went wrong on the night</h3>
        <div className="rc-cards">
          <Card c={RED} n="Display" t="The live view dropped">The TV struggled to switch channels and sometimes lost the player&apos;s session. Watching is half the experience, so I connected the game to my own computer and projected it onto the curtains: darker than planned, but larger than a TV.</Card>
          <Card c={YEL} n="Robot" t="Reachy sometimes froze">Especially in Freestyle with Reachy. With everything on one laptop, finding the cause live was hard, so I explained and restarted in the moment.</Card>
          <Card c={BLU} n="Lesson" t="An installation is a live system">The display, cables, robot link and room all have to work together, and each one needs a backup.</Card>
        </div>
      </Section>

      {/* ── 05 Who played ──────────────────────────────────────────── */}
      <Section id="people" n={5} label="Who played" title="Voices from the gallery and the playtests" tone="ink">
        <Count label="Feedback" />
        <div className="rc-split rc-split--wide">
          <div>
            <p className="cs-p">To respect visitors&apos; privacy, I didn&apos;t record the children or families at the showcase. A classmate offered to be filmed in the third playtest session; the other playtest clips are me.</p>
            <p className="cs-p">What surprised me most: <b>I observed that older visitors and grandparents were the most eager to play.</b> They tried their best to follow every move. Dr. Catie Cuan&apos;s mother asked me in Spanish to try it and came back to play three times. The group my title named was the one that stayed longest.</p>
          </div>
          <Figure caption="Third playtest session: a classmate dancing with the coach on a real Quest 3. With sound.">
            <FullVideo src={m("t3-session")} poster={m("t3-session-poster")} label="A classmate in a Quest 3 headset dancing with her arms out in the glass-walled suite" />
          </Figure>
        </div>

        <div className="rc-voices">
          <Voice c={YEL} who="Michelle Baldonado, at the showcase">Looking around the room, she saw all her friends dancing to the rhythm of the song. The headset is private, but the dancing was shared.</Voice>
          <Voice c={RED} who="Jussi Ängeslevä, visiting scholar, Stanford Robotics Center">The hardest question of the night: why choose Reachy as a dance partner if it barely has a body? My answer: its limits are the choreographic constraint, and a partner with a small body has something in common with players who dance with only part of theirs.</Voice>
          <Voice c="#38BDF8" who="Zen Yaskawa, playtester">Fun and physically demanding. Some moments felt intimidating, because the avatar did moves that seemed impossible to copy.</Voice>
          <Voice c={YEL} who="Max, playtester">Improve the interface, so players can navigate the game and manage their session more easily.</Voice>
          <Voice c={RED} who="A participant who finished the full session">The three-minute song was a full workout. She danced to the end and earned a soda for finishing.</Voice>
          <Voice c="#38BDF8" who="A father and his teenage daughter (anonymous)">The game created family bonds. She loved watching her dad move to Latin rhythms and choreographies with the robots.</Voice>
          <Voice c={YEL} who="A children's session, held in Spanish">“No quiero bailar” (“I don&apos;t want to dance”): a reminder that an invitation to move has to be earned.</Voice>
          <Voice c={RED} who="Dr. Catie Cuan">She enjoyed trying the game and called it a fun experience.</Voice>
        </div>

        <h3 className="rc-sub rc-sub--sq">Playtesting on the real headset</h3>
        <p className="cs-p">The second session, in the suite on December 1: me on a Quest 3 with the physical Reachy Mini on the table, checking the count-in, the arm scoring and the robot link before the showcase.</p>
        <div className="rc-strip">
          {["t2-b", "t2-c", "t2-d", "t2-e"].map((k, i) => (
            <Figure key={k} caption={["Warming up with the coach", "Testing the count-in", "Leading the physical Reachy", "Arms up for the chorus"][i]}>
              <LoopVideo src={m(k)} poster={m(`${k}-poster`)} label={`Mathias playtesting Reachoreo on a Quest 3 in the suite, clip ${i + 1}`} />
            </Figure>
          ))}
          <div className="rc-tall">
            <Figure caption="Filmed in portrait">
              <LoopVideo src={m("t2-a")} poster={m("t2-a-poster")} label="Mathias dancing in the headset, filmed in portrait" />
            </Figure>
          </div>
        </div>
      </Section>

      {/* ── 06 How it evolved ──────────────────────────────────────── */}
      <Section id="process" n={6} label="How it evolved" title="From a heartbeat to a body dancing in VR" tone="paper">
        <Count label="Process & evolution" tone="light" />
        <p className="cs-p">The project began as <Link href="/experience/human-robot-interaction/beat-in-sync">Beat in Sync</Link> with Victoria Virgen: could a robot sense a person&apos;s inner state and reflect it back? What stayed is a loop in which the person&apos;s body drives the robot. What changed is everything around it:</p>
        <div className="rc-cards" style={css({ "--cols": 5, marginBottom: 40 })}>
          {[["Signal", "Heartbeat → movement"], ["Robot's language", "Words → dance, expressions and sound"], ["Audience", "One guest at a sensor → anyone who wants to move"], ["Medium", "A projected room of light → a VR game tied to a real robot"], ["My role", "Researcher on a team of two → sole designer and developer"]].map(([a, b], i) => (
            <div key={a} className="rc-card" style={css({ "--c": [RED, YEL, BLU, RED, YEL][i] })}><span className="rc-card__n">{a}</span><p>{b}</p></div>
          ))}
        </div>

        <ol className="rc-time">
          <li style={css({ "--c": RED })}>
            <span className="rc-time__date">Check-in 1 · building</span>
            <h3>Building the robots, and the first seed</h3>
            <p className="cs-p">I assembled both of our Reachy Minis, almost eight hours each, often overnight, and repaired Reachys for other groups. I tested who else could share the stage: Stretch, drones in the dance studio, and small companions I 3D-printed at the GSE Makery. The best moment wasn&apos;t a clean signal on the oscilloscope. It was a robot I had just built turning its head toward me.</p>
            <div className="rc-strip">
              {BUILD_PHOTOS.map(([n, h]) => (
                <Figure key={n} caption={`Assembly, photo ${Number(n)}`}><img src={`${BIS}/build-${n}-${h}.jpg`} alt={`Assembling a Reachy Mini, photo ${Number(n)}`} loading="lazy" decoding="async" style={css({ "--ar": "4/3" })} /></Figure>
              ))}
              <Figure caption="Stretch in the lab"><LoopVideo src={`${BIS}/stretch-9c341d2c.mp4`} poster={`${BIS}/stretch-poster-9a239c5f.jpg`} label="Stretch, a mobile robot with a telescoping arm, moving in the lab" /></Figure>
              <Figure caption="Drones in the dance studio"><LoopVideo src={`${BIS}/drones-adab983f.mp4`} poster={`${BIS}/drones-poster-991d858b.jpg`} label="Small drones flying in the dance studio" /></Figure>
              <Figure caption="A 3D-printed companion"><img src={m("a-3d-print")} alt="A small blue 3D-printed robot companion with a red scarf" loading="lazy" decoding="async" style={css({ "--ar": "4/3" })} /></Figure>
            </div>
            <p className="rc-note">All fourteen assembly photos and Reachy&apos;s first twelve reactions are on <Link href="/experience/human-robot-interaction/beat-in-sync#week-1">Beat in Sync, check-in 1</Link>.</p>
          </li>

          <li style={css({ "--c": YEL, "--rad": "0" })}>
            <span className="rc-time__date">Check-in 2 · week 8</span>
            <h3>The heartbeat finds somewhere to go, and I find dance</h3>
            <p className="cs-p">Feeding the sensors and camera tracking into Reachy&apos;s behaviour, I built the first Reachoreo: a web app where a laptop camera tracks you and two Reachy Minis dance with you on the beat. It has a setup wizard for each robot&apos;s side, turn direction and timing; a song analyser that builds choreography from moves the robots already know; a rehearsal page that scores how in sync you are; a control room; and a 3D kitchen with a coach between two Reachys that opens in VR. With it I made <b>Encendido</b>, an original 76-second piece for two Reachys and a dancer.</p>
            <p className="cs-p">Before any robot danced, I danced: partner-dance demos in motion-capture suits with Stephanie Zao in the Human Motion Lab, studying how bodies lead, follow and mirror. That work became <Link href="/experience/human-robot-interaction/connection">Connection</Link>.</p>
            <div className="rc-strip">
              <Figure caption="Encendido, the scoring view"><LoopVideo src={`${BIS}/c2-encendido-run-04e8a5ce.mp4`} poster={`${BIS}/c2-encendido-run-poster-d25ba330.jpg`} label="Split-screen recording of a full Encendido run: the dancer, both Reachys and the live match score" /></Figure>
              <Figure caption="Encendido in the room"><LoopVideo src={`${BIS}/c2-encendido-room-8309abda.mp4`} poster={`${BIS}/c2-encendido-room-poster-75e09092.jpg`} label="Mathias dancing Encendido between two real Reachy Minis" /></Figure>
              <Figure caption="The web app counting a dance"><LoopVideo src={m("p-encendido-phone")} poster={m("p-encendido-phone-poster")} label="The Reachoreo web app counting a choreography with both Reachys' camera views" /></Figure>
              <Figure caption="The 3D rehearsal room"><LoopVideo src={`${BIS}/c2-vr3d-play-98ad6596.mp4`} poster={`${BIS}/c2-vr3d-play-poster-d658127a.jpg`} label="The WebXR rehearsal room with a coach between two Reachys" /></Figure>
              <Figure caption="Mocap duet, Human Motion Lab"><LoopVideo src={`${CON}/s1-duet-a34102d3.mp4`} poster={`${CON}/s1-duet-poster-58fa0c80.jpg`} label="Two dancers in motion-capture suits dancing a partner duet" /></Figure>
              <Figure caption="The first Unity freestyle prototype"><LoopVideo src={`${BIS}/c2-vr-freestyle-e816ac1c.mp4`} poster={`${BIS}/c2-vr-freestyle-poster-671361a2.jpg`} label="An early Unity freestyle prototype" /></Figure>
            </div>
            <p className="cs-p" style={{ marginTop: 18 }}>Two surprises. Songs that carry their rhythm in the hips and feet looked mechanical on Reachy, which has no legs, so rhythm moved into head tilts, torso turns and antenna timing. And the pulse sensors made people hold a fingertip perfectly still: our experience asked people to freeze to connect with a robot. I wanted one that asked them to move. So I took my biggest risk, VR teleoperation, after the Honda Research Institute&apos;s Quest-to-Reachy work.</p>
          </li>

          <li style={css({ "--c": BLU })}>
            <span className="rc-time__date">Check-in 3 · November 17</span>
            <h3>The conversation fails, and the paths split</h3>
            <p className="cs-p">I built Emotional Reachy, the control room for Beat in Sync: fifteen personalities, voice, heart-rate sensors, projectors and a seven-step hardware check. On November 17 we tested it with real people, and it failed.</p>
            <div className="rc-split">
              <ul className="cs-list">
                <li>Reachy forgot what people had just said, ignored them or went off track; some called it a “mean robot.”</li>
                <li>It couldn&apos;t make sense of music: “a very expensive paperweight for musicians.”</li>
                <li>Asked whether Reachy <b>reacted to them rather than to a script</b>, participants scored it <b>2–3 out of 7</b>.</li>
                <li>Behind the scenes, gestures split replies, tags swallowed real words, the microphone heard Reachy&apos;s own voice, and latency undid every emotional moment.</li>
              </ul>
              <Figure caption="The midpoint review: guests meet the Reachys.">
                <LoopVideo src={`${BIS}/c2-midpoint-guests-56ad2de1.mp4`} poster={`${BIS}/c2-midpoint-guests-poster-547d8598.jpg`} label="Guests at the midpoint review watching the Reachys react" />
              </Figure>
            </div>
            <div className="rc-grid" style={{ marginTop: 16 }}>
              <Figure caption="Two Reachys talking to each other in French. With sound.">
                <FullVideo src={m("h-reachy-french")} poster={m("h-reachy-french-poster")} label="Two Reachy Minis on a desk holding a conversation in French" />
              </Figure>
              <Figure caption="Emotional Reachy's hardware check: the pulse sensors.">
                <img src={m("p-er-call-poster")} alt="The Emotional Reachy setup screen checking both pulse sensors" loading="lazy" decoding="async" style={css({ "--ar": "16/9" })} />
              </Figure>
              <Figure caption="HRI research: triggering expressions from the controller.">
                <LoopVideo src={m("h-research-1")} poster={m("h-research-1-poster")} label="Mathias in a headset triggering Reachy's expressions with controller buttons" />
              </Figure>
            </div>
            <p className="cs-p" style={{ marginTop: 18 }}>Every time Reachy moved well, people lit up; every time it talked, the illusion was fragile. Victoria saw VR as too complex for our time, and she was right that it was a risk. We split so each of us could commit fully: Victoria continued Beat in Sync, and I took Reachy into a VR dance game.</p>
          </li>

          <li style={css({ "--c": RED, "--rad": "0" })}>
            <span className="rc-time__date">Nov 10–11 → Dec 2</span>
            <h3>Four days, on a borrowed headset</h3>
            <p className="cs-p">I had prototyped the foundations in Unity on November 10–11: the coach, the body-tracked avatar, the mirror and the link to real robots. In the four days before the showcase I built the game on top of them, with a headset I only had securely thanks to Zen, while managing my own mobility condition. The heartbeat taught me that a robot should respond to your body. The VR game let your whole body speak.</p>
          </li>
        </ol>

        <h3 className="rc-sub rc-sub--sq">Every feature traces back to an experiment</h3>
        <table className="rc-trace">
          <thead><tr><th scope="col">Experiment</th><th scope="col">What it became in Reachoreo</th></tr></thead>
          <tbody>
            {[
              ["Assembling and repairing the Reachys", "Check-in 1", "Knowing Reachy's real joints: every robot in the game moves only within its real range."],
              ["Stretch, drones and 3D-printed companions", "Check-in 1", "The companion robots, as dance partners instead of props."],
              ["Camera tracking and scoring in the web app", "Check-in 2", "Body-tracked scoring that compares your arms with the coach's on every beat."],
              ["The mechanical-looking dances", "Check-in 2", "Rhythm in Reachy's head and antennas, and music chosen to suit its body."],
              ["Motion capture with Stephanie Zao", "Check-in 2", "The coach's choreography and the sense of leading, following and mirroring."],
              ["The 3D kitchen with a coach between two Reachys", "Check-in 2", "Every level's layout: coach in front, a Reachy on each side, you in the middle."],
              ["VR teleoperation", "Check-in 2", "Follow me, virtual and physical."],
              ["Holding fingers still on sensors", "Check-in 2", "A game that asks you to move instead of freeze, read by the headset."],
              ["The failed conversation sessions", "Check-in 3", "Reachy never speaks: it expresses itself through movement, sound and mood."],
              ["Participant feedback", "Check-in 3", "Feedback on every beat, a count-in and a clear coach, and Reachy reacting to the player's energy."],
              ["Room designs", "Check-ins 2–3", "The installation: play area, seats for watchers, safe cables, a director's desk."],
            ].map(([a, w, b]) => <tr key={a}><td>{a}<small>{w}</small></td><td>{b}</td></tr>)}
          </tbody>
        </table>

        <h3 className="rc-sub rc-sub--tri">What I left out, and why</h3>
        <div className="rc-cards">
          {[
            ["Heart-rate sensors and light", "The core of Beat in Sync, and Victoria's work. Holding a finger still goes against a game that asks you to dance."],
            ["Conversation and fifteen personalities", "Scripted words, latency and forgetfulness broke presence. Reachy's personality now lives in moods, sounds and dancing."],
            ["A hidden performer in a transition room", "An unseen human behind the robot raised questions of authenticity. In Follow me, the puppeteer became the dancer."],
            ["Laptop-camera scoring", "The headset's body tracking works seated, at home and without a camera setup."],
            ["The 3D kitchen and learning moves from video", "Replaced by real Stanford places and motion-capture-based Mixamo dances that feel more natural."],
            ["A heart-rate ring, and two live Reachys in every mode", "Once the project moved to movement, the headset became the wearable. In VR the side Reachys are virtual, with one physical Reachy in the room, until the link is reliable."],
          ].map(([t, d]) => <Card key={t} t={t}>{d}</Card>)}
        </div>
      </Section>

      {/* ── 07 How it's built ──────────────────────────────────────── */}
      <Section id="build" n={7} label="How it's built" title="Tools for getting from an idea about dance to something you can step into" tone="ink">
        <Count label="Technical & artistic choices" />
        <div className="rc-cards">
          {[
            ["The VR game", "Unity 6 (URP), Meta Quest 3 and OpenXR: the standard for Quest, and the engine of Pollen's own Reachy2Teleoperation. Meta Movement SDK reads arms and torso. XR Interaction Toolkit and XR Hands for the menus. ProBuilder for the four places and the shared stage rig."],
            ["Robots and their bodies", "Pollen's Reachy Mini SDK over WebSocket, through adb reverse on the headset's USB cable, so it works on any Wi-Fi. Pollen's Blender model by Clément Plays, its emotions library and dances library. Blender and Python scripts make every model light enough for the Quest."],
            ["Dances, coach and music", "Mixamo for the coach, chosen and sequenced from my motion-capture sessions and Latin couple-dance references. A Python, numpy and ffmpeg tool finds each song's beats, bars and sections. Free music by Kevin MacLeod (CC BY 4.0)."],
            ["The companion web app", "Python driving two real Reachy Minis on the beat; MediaPipe and OpenCV tracking a dancer through a laptop camera; three.js, Vite and WebXR for the rehearsal room; FastAPI for the dashboards."],
            ["Testing without a headset", "Without a developer-mode headset for recording, I built a simulated player that dances in the editor exactly like a tracked body, and captured every gameplay video and screenshot with Unity Recorder."],
            ["AI-assisted coding", "Claude Code through Unity MCP could inspect the scene, run checks and read errors in the editor. As one person with four days, it let me spend my own attention on choreography, feedback and how each robot moves."],
          ].map(([t, d], i) => <Card key={t} c={[RED, YEL, BLU][i % 3]} t={t}>{d}</Card>)}
        </div>

        <h3 className="rc-sub">The coach&apos;s move library</h3>
        <p className="cs-p">Thirty motion-capture dances the coach draws from. Each level mixes the moves of its own style.</p>
        <MoveLibrary moves={MOVES} />
        <p className="rc-note">Animations from Adobe Mixamo, rendered for this page. The original Mixamo files stay out of the public repository.</p>

        <h3 className="rc-sub rc-sub--sq">Five risks, both sides</h3>
        <Risks items={RISKS} />

        <h3 className="rc-sub rc-sub--tri">Where the technical and the artistic met</h3>
        <div className="rc-voices">
          <Voice c={RED} who="A limit that became art">Arms-only scoring began as a technical choice: arms are what headset tracking reads most reliably, and it fit in four days. It became the game&apos;s most important ethical choice, because it makes seated play complete.</Voice>
          <Voice c={RED} who="A limit that became art">Rebuilding every robot from URDFs, scans and published specs was hard. It made each dance honest: Stretch&apos;s dance is a Stretch dance, not a human dance pasted onto a robot.</Voice>
          <Voice c={YEL} who="Art pushing the technology">Wanting merengue and samba at the heart of the game forced me to build a song-analysis tool and choreograph every level to its music. The technology followed the culture.</Voice>
          <Voice c="#38BDF8" who="Tension: immersion vs sharing">A headset is private and dancing is social. The glass room and the live view were the answer, and they depended on the screens that failed.</Voice>
          <Voice c="#38BDF8" who="Tension: meaning vs reliability">A virtual Reachy always moves when it should; a physical one might not. I chose the physical robot for what it means, and would again, with a sturdier link.</Voice>
          <Voice c="#38BDF8" who="Tension: authenticity">A hidden performer behind Reachy worked technically but hid human labour behind a robot&apos;s “life.” Follow me is teleoperation in plain sight.</Voice>
        </div>

        <h3 className="rc-sub">Constraints</h3>
        <ul className="cs-list" style={{ maxWidth: 900 }}>
          <li><b>Time.</b> Four days for the playable game, on prototypes from November 10–11.</li>
          <li><b>Equipment.</b> The headset I first developed on belonged to a lab that wanted it back, and the projector didn&apos;t work at first on the night.</li>
          <li><b>My body.</b> I worked against a mobility disability, mostly alone. Appointments and limits on movement took time away from building, and they are the reason the project exists.</li>
          <li><b>Reachy&apos;s body.</b> A head, two antennas and a base that turns about 180 degrees; no arms, no legs.</li>
          <li><b>Copyright and ethics.</b> I studied commercial dance games for their mechanics, never their look, kept Mixamo files and licensed songs out of the public repo, and credited every model and track.</li>
        </ul>
      </Section>

      {/* ── 08 Context ─────────────────────────────────────────────── */}
      <Section id="context" n={8} label="Context" title="What if the robot didn't pretend to understand you, and followed you instead?" tone="cream">
        <Count label="Intellectual & artistic context" tone="light" />
        <div className="rc-split">
          <div>
            <h3 className="rc-h3">Choreorobotics, above all</h3>
            <p className="cs-p">Dr. Catie Cuan traces her field to her father&apos;s stroke and machines that felt frightening. Three of her points became design rules: people notice how a robot moves before anything else; the whole robot can be the interface; turning human motion into robot input is a choreographic problem. <i>Breathless</i>, her eight-hour duet with a UR5e arm, broke human dance into sine-wave joint motions, and her work with AXIS Dance Company showed that choreorobotics can be about who gets to dance.</p>
            <h3 className="rc-h3">Course readings</h3>
            <ul className="cs-list">
              <li><b>Banfield &amp; Burgess, “Flow as Embodied Knowing.”</b> Every artist&apos;s flow is limited by the body, so flow has to be designed around its limits.</li>
              <li><b>Sontag, “On Style.”</b> Emotion in art comes from form, which is why Reachy&apos;s scripted feelings failed, and why repetition, counts and phrases teach.</li>
              <li><b>Lanier.</b> “Tools not creatures,” the human in the driver&apos;s seat, and the best moment in VR: taking the headset off.</li>
              <li><b>Pendergrast, “Performing Automation.”</b> Robots as puppets for an audience that wants to believe. Reachoreo reverses her reversal: the robot performs for you, because of you.</li>
              <li><b>Abumrad.</b> “Gut churn,” and a pointing arrow from your future self that says “Follow me,” the name of the teleoperation mode.</li>
              <li><b>Koestler&apos;s bisociation.</b> Peruvian dance and a robotics lab; a rehab goal and a rhythm game.</li>
              <li><b>Smith, LeWitt, Rilke, Oliver, Wallace, Dillard.</b> Failing better, just doing, living the questions, and noticing bodies other than your own.</li>
            </ul>
          </div>
          <div>
            <h3 className="rc-h3">Projects it responds to</h3>
            <div className="rc-cards" style={css({ "--cols": 1 })}>
              <Card c={RED} t="Wallace, Glette & Szorkovszky (2025)">“How can we make robot dance expressive and responsive?” A survey from our mentor, already cited in the Beat in Sync proposal.</Card>
              <Card c={YEL} t="HRI-EU reachy-vr-quest">Chao Wang&apos;s Quest-to-Reachy Mini mapping, the basis of Follow me, extended so crouching lowers the robot&apos;s head.</Card>
              <Card c={BLU} t="Pollen Robotics">Reachy Mini, its emotions library (used to encourage, never to be sad or grumpy at the player) and its dances library.</Card>
              <Card t="Dance and fitness games">Just Dance VR, Les Mills XR Dance, Zumba VR and Persona 5: Dancing in Starlight taught the core loop: coach, cues, ratings, combos, results. I copied none of their content.</Card>
            </div>
          </div>
        </div>
        <div className="rc-argue" style={{ background: BLU }}>
          <small>Why now</small>
          <p>Small expressive robots and body-tracking headsets are both arriving in homes. Together they can serve the people fitness culture serves least, and send you back into your body, toward a real robot in your real room. Then you take the headset off.</p>
        </div>
      </Section>

      {/* ── 09 Team & growth ───────────────────────────────────────── */}
      <Section id="team" n={9} label="Team & growth" title="From supporting someone's vision to leading my own" tone="paper">
        <Count label="Collaboration & personal growth" tone="light" />
        <div className="rc-split">
          <div>
            <h3 className="rc-h3">Victoria&apos;s work</h3>
            <p className="cs-p">Victoria led the electronics of Beat in Sync with strong, careful work: the heart-rate circuit, whose first version swung from −9 V to 9 V until clamping diodes and a 2.5 V bias kept the Arduino safe; reading two people at once; the pulse-wave visuals; the top-down room plan; and the ring wearable that answered our participants. Her call that VR was too ambitious for Beat in Sync was a sound scope judgment. Yalcin Tur, our mentor, was generous throughout, from replacement parts to the research that seeded the dance direction.</p>
            <h3 className="rc-h3">Beyond our group</h3>
            <p className="cs-p">I repaired other groups&apos; Reachys and made the first origami crane prototype for the Thousand Folded Wishes group, from my family&apos;s craft. The class worked as a studio, not as separate teams.</p>
          </div>
          <div>
            <h3 className="rc-h3">What I&apos;d do differently</h3>
            <ul className="cs-list">
              <li>Test with people in week 5, not week 8.</li>
              <li>Prototype the riskiest pieces first: speech latency and echo, and access to a developer-mode headset.</li>
              <li>Agree with a partner on <i>how</i> to decide direction, not just who builds what.</li>
              <li>Recruit playtesters from the people it&apos;s for, and make seated mode adapt the choreography, not just the setup.</li>
              <li>Pace myself, with fewer all-nighters.</li>
            </ul>
          </div>
        </div>
        <blockquote className="cs-quote">
          <p>As you approach your vision and build your work, you change, so your work changes. The person who started Beat in Sync wanted to support someone else&apos;s vision from the side. The person who finished Reachoreo built one of his own.</p>
          <cite>On Jaron Lanier&apos;s visit to class</cite>
        </blockquote>
        <p className="cs-p">I learned to let evidence change my mind, to scope a whole game into days, to design around a robot&apos;s limits instead of fighting them, and to read a broken prototype as information rather than a verdict. Programming every robot to respect its real joints taught me to see my own limits as a source of design, not a reason to stop.</p>
      </Section>

      {/* ── 10 What's next ─────────────────────────────────────────── */}
      <Section id="next" n={10} label="What's next" title="Out of the headset, into the room" tone="ink">
        <Count label="Reflection & future directions" />
        <p className="cs-p">Did it succeed? By my own definition, further than I expected: I thought my final output would be a report, and instead I showed a complete, playable game. Where it falls short is just as clear: the robot link isn&apos;t reliable yet, the display setup was fragile, it hasn&apos;t been tested with its intended players, two of the three Reachys are virtual, and Jussi&apos;s question deserves a deeper answer than one game can give.</p>
        <div className="rc-grid" style={css({ "--cols": 2 })}>
          <Figure caption="Two-player mirror dance: two players, one choreography, one shared score.">
            <img src={m("n-mirror-duet")} alt="Sketch of two players dancing a mirrored choreography with robots beside them and an In sync score" loading="lazy" decoding="async" />
          </Figure>
          <Figure caption="An adaptive dance exoskeleton, from seated dance to supported standing.">
            <img src={m("n-exo-seated")} alt="Illustration: a dancer in a wheelchair with an adjustable cuff, and the same dancer standing with exoskeleton support at a barre" loading="lazy" decoding="async" />
          </Figure>
          <Figure caption="The first sketch: a robotic exoskeleton for assisted dancing.">
            <img src={m("n-exo-sketch")} alt="Hand-drawn sketch titled Robotic exoskeleton for assisted dancing, showing seated dance and supported standing" loading="lazy" decoding="async" />
          </Figure>
          <Figure caption="A lightweight, floating exoskeleton design.">
            <img src={m("n-exo-floating")} alt="Illustration of a lightweight exoskeleton frame for the arms, torso and legs" loading="lazy" decoding="async" />
          </Figure>
        </div>
        <h3 className="rc-sub">If I had another quarter</h3>
        <div className="rc-cards">
          <Card c={RED} t="An ensemble performance">Four Reachy Minis, Stretch, Mirokai, Sprout, gitamini and, if possible, a humanoid, led by a dancer or a player in VR, so the audience sees real robots dance together in response to a person.</Card>
          <Card c={YEL} t="Real robots in every mode">A robust headset-to-robot link, so physical Reachys dance live in coach levels, Freestyle and Follow me, with no frozen moments.</Card>
          <Card c={BLU} t="Testing with the people it's for">Sessions with players with mobility disabilities and older adults, ideally with physical therapists, measuring reach, range of motion and enjoyment over several weeks.</Card>
          <Card t="Dancing at home">A package people can play in their own rooms: the heart of the argument that exercise should come to you.</Card>
          <Card c={RED} t="More places, more culture">Places beyond Stanford, and dances from more communities, including the Peruvian dances I grew up with.</Card>
          <div className="rc-card" style={css({ "--c": YEL })}>
            <h3>References for the ensemble</h3>
            <p>Mirokai dancing with physicist and ballerina Merritt Moore in “Quantum Ballerina,” Fauna&apos;s Sprout in a social space, and the Unitree G1 humanoid&apos;s dance moves. Watch on YouTube: <a href="https://www.youtube.com/shorts/V2uf8k1pGyY" target="_blank" rel="noreferrer">short 1 ↗</a> · <a href="https://www.youtube.com/shorts/sgHDC5s9Py4" target="_blank" rel="noreferrer">short 2 ↗</a> · <a href="https://www.youtube.com/shorts/lkkNM-76Ioo" target="_blank" rel="noreferrer">short 3 ↗</a></p>
          </div>
        </div>
      </Section>

      {/* ── 11 Appendix ────────────────────────────────────────────── */}
      <Section id="appendix" n={11} label="Appendix" title="Slides, code and the rest of the story" tone="ink">
        <Count label="Supplementary materials" />
        <h3 className="rc-sub rc-sub--sq" style={{ marginTop: 0 }}>The final presentation</h3>
        <p className="rc-hint"><span aria-hidden="true">▲</span>Use the arrows or the slider, or focus the slide and press ← →.</p>
        <Deck slides={SLIDES} />
        <p className="rc-note">Slides showing third-party game footage, licensed song titles or people who haven&apos;t agreed to appear online are left out of this web version.</p>

        <div className="rc-split" style={{ marginTop: 32 }}>
          <Figure caption="The game design sketch: a dancer at the mirror wall with Reachys on plinths and companion robots.">
            <img src={m("d-game-design")} alt="Pencil sketch of a dancer and mannequins at a mirror wall, with Reachys on plinths and companion robots" loading="lazy" decoding="async" />
          </Figure>
          <div>
            <h3 className="rc-h3">Credits</h3>
            <p className="cs-p" style={{ fontSize: 15 }}>Music by Kevin MacLeod (incompetech.com), CC BY 4.0: Notanico Merengue, Lagoa, Vicious, Disco con Tutti and Zazie. Reachy Mini model by Clément Plays for Pollen Robotics; emotions and dances libraries by Pollen Robotics. Stretch 3 from Hello Robot&apos;s URDF. Coach animations from Adobe Mixamo. Follow me builds on HRI-EU&apos;s reachy-vr-quest by Chao Wang. Thanks to Victoria Virgen, Yalcin Tur, Zen Yaskawa, Stephanie Zao and everyone who danced.</p>
          </div>
        </div>

        <h3 className="rc-sub">Links</h3>
        <ul className="rc-links">
          <li><a href="https://github.com/mathbecsan/vrdancegamereachoreo" target="_blank" rel="noreferrer"><small>GitHub</small><b>Reachoreo VR ↗</b><span>The Unity game: README, architecture and contributor docs.</span></a></li>
          <li><a href="https://github.com/mathbecsan/Reachoreo" target="_blank" rel="noreferrer"><small>GitHub</small><b>Reachoreo web app ↗</b><span>The first prototype: two real Reachys dancing on the beat.</span></a></li>
          <li><a href="https://github.com/mathbecsan/Emotional-Reachy" target="_blank" rel="noreferrer"><small>GitHub</small><b>Emotional Reachy ↗</b><span>The control room from Beat in Sync.</span></a></li>
          <li><Link href="/experience/human-robot-interaction/beat-in-sync"><small>Process</small><b>Beat in Sync check-ins →</b><span>Weekly check-ins 1–3, with every early experiment.</span></Link></li>
          <li><Link href="/experience/human-robot-interaction/connection"><small>Motion capture</small><b>Connection →</b><span>The motion-capture duet behind the coach.</span></Link></li>
          <li><Link href="/experience/human-robot-interaction/aruco-markers"><small>Minigame</small><b>ArUco markers →</b><span>A small game from the same quarter.</span></Link></li>
        </ul>

        <div className="cs-next">
          <Link href="/experience/human-robot-interaction" className="rc-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
          <Link href="/experience/human-robot-interaction/beat-in-sync" className="rc-btn rc-btn--solid" transitionTypes={["nav-forward"]}>Beat in Sync →</Link>
        </div>
      </Section>
    </main>
  );
}

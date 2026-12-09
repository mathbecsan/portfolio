import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, LoopVideo, Section, SectionNav } from "@/components/CaseStudy";
import WeekTabs, { type Week } from "./WeekTabs";
import PhotoGrid, { type Photo } from "./PhotoGrid";

/* Beat in Sync (Prototype) — CS334 final project with Victoria Virgen, one tab per weekly check-in.
 * Sources: Downloads/Final Project Robots and Arts Presentation (Assembling Reachys, Videos/Reachy Reactions,
 * Experimenting with other robots) and the mid-point review slide. Web media lives in /public/case-studies/beat-in-sync.
 * To fill week 2 or 3: write its content below like WEEK_1 and pass it as that week's `content`. */

export const metadata: Metadata = {
  title: "Beat in Sync (Prototype) — Mathias Becerra",
  description: "An artistic piece shaped by heartbeats during language and music interactions with Reachy Mini. Weekly check-ins: assembling the robots, Reachy's first reactions, other robots we tried, and the biometric circuit.",
};

const M = "/case-studies/beat-in-sync";

/* ── Assembling the Reachy Minis ──────────────────────────────────────── */
const BUILD: Photo[] = [
  { src: `${M}/build-01-9f1b211b.jpg`, caption: "Head shell open, main board wired in", alt: "A half-assembled Reachy Mini: white body with the head shell open and a circuit board exposed" },
  { src: `${M}/build-02-b5791f4a.jpg`, caption: "Inside the head: speaker and camera mounts", alt: "The inside of a Reachy Mini head shell with speaker and camera modules" },
  { src: `${M}/build-03-7e0c162d.jpg`, caption: "Head board resting on the body", alt: "A Reachy Mini body with the head circuit board placed on top, next to the instruction card" },
  { src: `${M}/build-04-5b04f8b6.jpg`, caption: "The head platform on its six legs", alt: "The Reachy Mini head platform held up by six metal rods above the base" },
  { src: `${M}/build-05-e61a0f79.jpg`, caption: "Instruction booklet and parts laid out", alt: "The Reachy Mini instruction booklet open on a desk among parts and a screwdriver", wide: true },
  { src: `${M}/build-06-79671d95.jpg`, caption: "Fitting the head shell over the electronics", alt: "A Reachy Mini with its head shell lowered over the electronics, a laptop behind it" },
  { src: `${M}/build-07-c2704f4f.jpg`, caption: "Legs and cables before closing", alt: "The six-legged head platform with loose red and black cables" },
  { src: `${M}/build-08-af6aeadb.jpg`, caption: "Head board mounted on the platform", alt: "The head circuit board mounted on the six-legged platform inside the base" },
  { src: `${M}/build-09-414e944a.jpg`, caption: "Head frame on the rods, before the shell", alt: "The head frame attached to the rods of the platform, with cables running up" },
  { src: `${M}/build-10-1b07b92f.jpg`, caption: "Unboxing: screws, washers and the power supply", alt: "Open cardboard boxes with bags of screws, washers and a power supply", wide: true },
  { src: `${M}/build-11-1d7b0eb0.jpg`, caption: "The base board, step by step from the booklet", alt: "The round black base of a Reachy Mini with its board, on the instruction booklet", wide: true },
  { src: `${M}/build-12-be6d734d.jpg`, caption: "Checking the base board against the guide", alt: "The round black base board next to the instruction booklet page", wide: true },
  { src: `${M}/build-13-fc000ba0.jpg`, caption: "Camera ring and head parts", alt: "Camera ring parts and a head shell laid on the instruction booklet", wide: true },
  { src: `${M}/build-14-2759ca01.jpg`, caption: "Late night at the build table", alt: "A cardboard box set up as a stand on the build table late at night", wide: true },
];

/* ── Reachy Reactions (Nov 30 recordings) ─────────────────────────────── */
const REACTIONS = [
  ["01-99ac5c4b", "01-poster-f8b4c9ab", "0:54"], ["02-26142c47", "02-poster-fc0919ca", "0:39"],
  ["03-95b163b6", "03-poster-9968426a", "1:05"], ["04-55f72f4c", "04-poster-6db81bb1", "1:27"],
  ["05-790ff766", "05-poster-a23c9d84", "1:01"], ["06-28c345c1", "06-poster-90cf3854", "0:24"],
  ["07-177f791d", "07-poster-7d723838", "0:43"], ["08-d4f7d310", "08-poster-00ad56ba", "1:23"],
  ["09-034eb04b", "09-poster-2fbbcf03", "0:41"], ["10-be94e431", "10-poster-d20fa1d1", "1:45"],
  ["11-7633ea4e", "11-poster-57c9aa93", "4:30"], ["12-e0edbe59", "12-poster-71d6fe3f", "0:41"],
].map(([v, p, d], i) => ({ n: i + 1, src: `${M}/reaction-${v}.mp4`, poster: `${M}/reaction-${p}.jpg`, d }));

/* ── The biometric signal chain, from the mid-point slide ─────────────── */
const CHAIN = [
  { t: "Sensor circuit", d: "Picks up the heartbeat. Steady, but dips below 0 V; when noisy, spikes from −9 V to 9 V.", c: "var(--bauhaus-red)" },
  { t: "Protection", d: "Clamping diodes and a 2.5 V bias keep every reading inside 0–5 V.", c: "#FB923C" },
  { t: "Arduino Nano", d: "Reads 0–5 V only. Raw inputs would have burned the board.", c: "var(--bauhaus-blue)" },
  { t: "Laptop", d: "Signal processing: cleans the pulse and turns it into numbers.", c: "var(--bauhaus-yellow)" },
  { t: "Visuals", d: "Light waves on walls and fabric, moving with the heartbeat.", c: "#F472B6" },
];

/* ── Written reflection (individual) ──────────────────────────────────── */
const QA: { q: string; a: string[]; pending?: boolean }[] = [
  {
    q: "What did you create this week? What did you experiment with?",
    a: [
      "I assembled Reachy Minis. Each one took almost eight hours, and I also fixed two robots for every group in the class.",
      "Then, from zero, we started our own Reachy app for language interaction, so Reachy reacts to how we speak more fluently. We based it on Reachy's built-in conversation app and are pushing it to be more expressive, reactive and interactive.",
      "We also tried other robots to see what could fit the piece: Stretch, a mobile robot with a long arm; the drones in the dance studio; and, in my case, the GSE Makery, where I 3D-printed models of robots that could accompany our final performance.",
    ],
  },
  {
    q: "What did you edit this week?",
    a: [
      "The circuit: the first version produced signals that dipped below 0 V, and noisy readings spiked from −9 V to 9 V, which would have burned our Arduino. We added clamping diodes and a 2.5 V bias so the board only gets safe 0–5 V inputs.",
      "Reachy's built-in conversation app, which we are reshaping into our own. And the scripts and questions that will guide our pre-performance interactive sessions, still a work in progress.",
    ],
  },
  {
    q: "What went well, what went poorly?",
    a: [
      "Well: the assembled Reachys move and react (see the clips above), and the circuit now gives safe inputs.",
      "Poorly: assembly took much longer than planned because of failures in the robots' cameras and microphones. We decided to wait for Yalcin to help us find replacements.",
    ],
  },
  {
    q: "How did this week's reading direct your focus or inform your experiments?",
    a: ["To add."],
    pending: true,
  },
  {
    q: "How has this changed the trajectory of your project?",
    a: [
      "It hasn't changed the trajectory, but it showed us where we can improve, and how much work is left in the interaction itself: working with the robots, and especially connecting the language and music part with the electronics.",
    ],
  },
  {
    q: "How did you take risks this week?",
    a: [
      "Pulling all-nighters to finish assembling the Reachys. Counting on having all the Ocean rooms to run the project. Preparing for the mid-point review. Making the whole environment interactive through the data visualization, and deciding the story we want to tell.",
    ],
  },
  {
    q: "What changed between this week and last week?",
    a: [
      "We are still finding sync on our main idea: how to integrate electronics with the psychology of language and music, given our different expertise, and what we want to pursue going forward.",
    ],
  },
];

const SECTIONS_1 = [
  { id: "goal", label: "Goal" },
  { id: "assembly", label: "Assembling Reachys" },
  { id: "reactions", label: "Reachy Reactions" },
  { id: "other-robots", label: "Other robots" },
  { id: "circuit", label: "The circuit" },
  { id: "write-up", label: "Write-up" },
];

const WEEK_1 = (
  <>
    <SectionNav items={SECTIONS_1} />

    {/* ── 01 Goal ─────────────────────────────────────────────────────── */}
    <Section id="goal" n={1} label="Goal" title="Let the heartbeat paint the room">
      <div className="bs-split">
        <div>
          <p className="cs-p">
            An artistic piece shaped by biometric responses to language and music interactions with Reachy. Participants
            talk and play music with the robot while a heart-rate circuit listens. Their pulse becomes waves of light on
            the walls and on flowing fabric.
          </p>
          <p className="cs-p">This tab is our mid-point check-in: what we built, broke, fixed and tried this week.</p>
          <div className="bs-human">
            <small>Human interaction portion</small>
            <ul>
              <li>Getting Reachy to talk and interact in multiple languages.</li>
              <li>Writing the scripts and questions that guide our pre-performance interactive sessions (work in progress).</li>
            </ul>
          </div>
        </div>
        <Figure caption="Our mid-point review slide: the goal, the circuit, and the human interaction portion.">
          <img src={`${M}/midpoint-slide-60cdf9af.jpg`} alt="Mid-point review slide by Victoria and Mathias: a concept image of a person and Reachy in a room of colourful light waves, oscilloscope readings, the protection circuit schematic, and the human interaction plan" loading="lazy" decoding="async" />
        </Figure>
      </div>
    </Section>

    {/* ── 02 Assembling Reachys ───────────────────────────────────────── */}
    <Section id="assembly" n={2} label="Assembling Reachys" title="Eight hours a robot" tone="cream">
      <p className="cs-p">
        Every Reachy Mini arrives as a kit: a base, six legs that move the head, a head full of electronics, a camera, a
        speaker and microphones. Each one took me almost eight hours, and I also repaired two for every group. Some
        cameras and microphones failed, so we are waiting on replacements. Click any photo to see it large.
      </p>
      <PhotoGrid photos={BUILD} />
    </Section>

    {/* ── 03 Reachy Reactions ─────────────────────────────────────────── */}
    <Section id="reactions" n={3} label="Reachy Reactions" title="First signs of life" tone="ink">
      <p className="cs-p">
        Twelve clips from the night of November 30, right after assembly: Reachy turning its head, tilting, looking up
        and moving its antennas. These are the movements our app will tie to what people say, and later to their
        heartbeat. Press play for sound.
      </p>
      <ul className="bs-reels">
        {REACTIONS.map((r) => (
          <li key={r.n}>
            <video className="cs-video" src={r.src} poster={r.poster} controls preload="none" playsInline
              aria-label={`Reachy reaction ${r.n}, ${r.d}`} />
            <span>Reaction {String(r.n).padStart(2, "0")} · {r.d}</span>
          </li>
        ))}
      </ul>
    </Section>

    {/* ── 04 Other robots ─────────────────────────────────────────────── */}
    <Section id="other-robots" n={4} label="Experimenting with other robots" title="Who else joins the stage?">
      <p className="cs-p">
        Reachy is the heart of the piece, but we tested what else could share the room with it.
      </p>
      <div className="cs-three bs-robots">
        <Figure className="cs-portrait" caption={<><b>Stretch.</b> A mobile robot with a long, telescoping arm. Could it carry light or fabric through the room?</>}>
          <LoopVideo src={`${M}/stretch-9c341d2c.mp4`} poster={`${M}/stretch-poster-9a239c5f.jpg`} label="Stretch, a mobile robot with a tall mast and long arm, moving in the lab" />
        </Figure>
        <Figure className="cs-portrait" caption={<><b>Drones in the dance studio.</b> Flying a small drone by controller: movement above the audience.</>}>
          <LoopVideo src={`${M}/drones-adab983f.mp4`} poster={`${M}/drones-poster-991d858b.jpg`} label="A small drone hovering in a dance studio while a person flies it with a controller" />
        </Figure>
        <Figure className="cs-portrait" caption={<><b>GSE Makery.</b> I 3D-printed models of robot companions that could accompany the final performance.</>}>
          <img src={`${M}/makery-print-c68adaf9.jpg`} alt="A blue 3D-printed robot dog with a red ribbon tied around its neck" loading="lazy" decoding="async" />
        </Figure>
      </div>
    </Section>

    {/* ── 05 The circuit ──────────────────────────────────────────────── */}
    <Section id="circuit" n={5} label="The circuit" title="Safe inputs, from pulse to picture" tone="cream">
      <p className="cs-p">
        Victoria leads the electronics. Our first heart circuit worked, but its signal was unsafe for the Arduino:
        steady readings dipped below 0 V and noisy ones spiked to ±9 V. A few extra components fixed it.
      </p>
      <ol className="bs-chain" aria-label="Signal chain">
        {CHAIN.map((s, i) => (
          <li key={s.t} style={{ "--c": s.c } as CSSProperties}>
            <small>{String(i + 1).padStart(2, "0")}</small><b>{s.t}</b><span>{s.d}</span>
          </li>
        ))}
      </ol>
    </Section>

    {/* ── 06 Write-up ─────────────────────────────────────────────────── */}
    <Section id="write-up" n={6} label="Write-up" title="Week 1 reflection">
      <p className="cs-p">My individual written assignment for this check-in.</p>
      <dl className="bs-qa">
        {QA.map((x, i) => (
          <div key={x.q} className={x.pending ? "is-pending" : ""}>
            <dt><span>Q{i + 1}</span>{x.q}</dt>
            <dd>{x.pending ? <span className="cs-status">To add</span> : x.a.map((p) => <p key={p}>{p}</p>)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  </>
);

const WEEKS: Week[] = [
  { id: "week-1", label: "Project check-in", sub: "Week 1", status: "Week 1 · Mid-point", content: WEEK_1 },
  { id: "week-2", label: "Week 2", sub: "Week 2", status: "Coming soon" },
  { id: "week-3", label: "Week 3", sub: "Week 3", status: "Coming soon" },
];

export default function BeatInSyncCaseStudy() {
  return (
    <main className="cs bs">
      <CaseStudyStyles />
      <style>{BS_CSS}</style>
      <SiteNav current="Projects" />

      <header className="cs-hero bs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Beat in Sync" },
          ]} />
          <p className="cs-hero__eyebrow">Prototype · CS334 Robots and Arts · 2026</p>
          <h1>Beat in <em>Sync</em></h1>
          <p className="cs-lede">
            Visualizing heartbeats in human-robot interaction through language, music and motion. You talk and play
            music with Reachy; your pulse turns the room into moving light. Follow the build week by week.
          </p>
          <div className="bs-hero__clip">
            <LoopVideo src={`${M}/thumb-976401c1.mp4`} poster={`${M}/thumb-poster-97ca0eb0.jpg`} label="Four Reachy Mini robots turning their heads after assembly" />
          </div>
          <dl className="cs-meta">
            <div><dt>Team</dt><dd>Mathias Becerra · Victoria Virgen (Group 5)</dd></div>
            <div><dt>Mentor</dt><dd>Yalcin Tur</dd></div>
            <div><dt>My role</dt><dd>Robot assembly and repair, Reachy app, language and music interaction, scripts</dd></div>
            <div><dt>Tools</dt><dd>Reachy Mini SDK, Arduino Nano, heart-rate circuit, 3D printing</dd></div>
          </dl>
        </div>
      </header>

      <WeekTabs weeks={WEEKS} />

      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Project</h3><p>Beat in Sync, CS334 Robots and Arts, Stanford, Fall 2026</p></div>
            <div><h3>With</h3><p>Victoria Virgen (electronics)<br />Yalcin Tur (mentor)</p></div>
            <div><h3>Related</h3><p>Reachy × Polyglot Science, where the heart-rate exploration started</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/reachy-polyglot-science" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Reachy × Polyglot Science →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

const BS_CSS = `
  .bs-hero h1 { font-size: clamp(60px, 10vw, 150px); }
  .bs-hero h1 em { color: #F472B6; }
  .bs-hero__clip { margin: 0 0 clamp(28px, 4vw, 44px); border: 2px solid rgba(240,237,230,0.15); }
  .bs-hero__clip .cs-video { aspect-ratio: 16 / 9; }

  /* week tabs */
  .bs-tabs { background: var(--ink); border-top: 1px solid rgba(240,237,230,0.12); }
  .bs-tabs__inner { max-width: 1200px; margin: 0 auto; padding: 0 var(--gutter); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bs-tabs button { display: grid; grid-template-columns: auto 1fr; column-gap: 12px; align-items: center; text-align: left; padding: 18px 16px 16px; background: none; border: 0; border-bottom: 4px solid transparent; color: rgba(240,237,230,0.6); cursor: pointer; transition: color 0.2s, border-color 0.2s, background 0.2s; }
  .bs-tabs button + button { border-left: 1px solid rgba(240,237,230,0.12); }
  .bs-tabs button span { grid-row: span 2; display: grid; place-items: center; width: 34px; height: 34px; background: rgba(240,237,230,0.12); color: var(--cream); font-family: var(--font-geist-mono), monospace; font-size: 12px; }
  .bs-tabs button b { font-family: var(--font-body); font-size: 15px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
  .bs-tabs button small { font-family: var(--font-body); font-size: 12px; opacity: 0.75; }
  .bs-tabs button:hover { color: var(--cream); background: rgba(240,237,230,0.04); }
  .bs-tabs button[aria-selected="true"] { color: var(--cream); border-bottom-color: #F472B6; }
  .bs-tabs button[aria-selected="true"] span { background: #F472B6; color: var(--ink); }
  .bs-tabs button:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: -3px; }
  @media (max-width: 640px) { .bs-tabs button { grid-template-columns: 1fr; padding: 14px 8px; row-gap: 6px; } .bs-tabs button span { grid-row: auto; } .bs-tabs button b { font-size: 12px; } }
  .bs-empty { min-height: 50vh; }
  .bs-empty .cs-status { margin: 0 0 18px; color: var(--bauhaus-red); }

  /* goal */
  .bs-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  @media (max-width: 900px) { .bs-split { grid-template-columns: 1fr; } }
  .bs-split .cs-fig__media { background: #fff; }
  .bs-human { margin-top: 8px; padding: 20px 22px; border: 2px solid var(--ink); background: #EDE4F7; box-shadow: 6px 6px 0 #7C5CBF; }
  .bs-human small { display: block; margin-bottom: 8px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; }
  .bs-human ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font-family: var(--font-body); font-size: 16px; line-height: 1.55; }

  /* photos */
  .bs-photos { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-flow: dense; gap: clamp(10px, 1.4vw, 16px); }
  .bs-photos li { display: grid; gap: 8px; align-content: start; }
  .bs-photos li.is-wide { grid-column: span 2; }
  .bs-photos button { padding: 0; border: 2px solid var(--ink); background: #000; cursor: zoom-in; overflow: hidden; aspect-ratio: 3 / 4; }
  .bs-photos img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
  .bs-photos button:hover img { transform: scale(1.04); }
  .bs-photos button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .bs-photos span { font-family: var(--font-body); font-size: 13px; line-height: 1.4; color: rgba(31,41,55,0.75); }
  @media (max-width: 760px) { .bs-photos { grid-template-columns: 1fr 1fr; } }
  .bs-photos li.is-wide button { aspect-ratio: 4 / 3; height: auto; }
  .bs-lightbox { padding: 0; border: 0; background: transparent; max-width: min(1200px, 94vw); max-height: 94vh; }
  .bs-lightbox::backdrop { background: rgba(13,13,13,0.88); }
  .bs-lightbox figure { margin: 0; display: grid; gap: 10px; }
  .bs-lightbox img { max-width: 100%; max-height: 82vh; object-fit: contain; display: block; margin: 0 auto; }
  .bs-lightbox figcaption { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--cream); font-family: var(--font-body); font-size: 14px; }
  .bs-lightbox__btns { display: flex; gap: 8px; }
  .bs-lightbox__btns button { width: 40px; height: 40px; border: 2px solid var(--cream); background: none; color: var(--cream); font-size: 16px; cursor: pointer; }
  .bs-lightbox__btns button:hover { background: var(--cream); color: var(--ink); }

  /* reactions */
  .bs-reels { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 16px); }
  @media (max-width: 1000px) { .bs-reels { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .bs-reels { grid-template-columns: 1fr 1fr; } }
  .bs-reels li { display: grid; gap: 8px; }
  .bs-reels .cs-video { aspect-ratio: 9 / 21; object-fit: cover; border: 2px solid rgba(240,237,230,0.2); }
  .bs-reels span { font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(240,237,230,0.7); }

  /* other robots */
  .bs-robots { margin-top: clamp(22px, 3vw, 32px); }
  .bs-robots .cs-fig__media img { aspect-ratio: 9 / 16; object-fit: cover; }
  .bs-robots .cs-video { aspect-ratio: 9 / 16; }
  .bs-robots figcaption b { color: var(--ink); }

  /* circuit chain */
  .bs-chain { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 28px; }
  .bs-chain li { position: relative; padding: 16px 18px; background: var(--ink); color: var(--cream); border-top: 6px solid var(--c); display: grid; gap: 6px; align-content: start; }
  .bs-chain li + li::before { content: "→"; position: absolute; left: -23px; top: 50%; transform: translateY(-50%); color: var(--ink); font-size: 20px; font-weight: 800; }
  .bs-chain small { font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; }
  .bs-chain b { font-family: var(--font-body); font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase; }
  .bs-chain span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(240,237,230,0.82); }
  @media (max-width: 1000px) { .bs-chain { grid-template-columns: 1fr 1fr; gap: 14px; } .bs-chain li + li::before { display: none; } }
  @media (max-width: 520px) { .bs-chain { grid-template-columns: 1fr; } }

  /* write-up */
  .bs-qa { margin: clamp(22px, 3vw, 32px) 0 0; display: grid; border-top: 2px solid var(--ink); max-width: 980px; }
  .bs-qa > div { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr); gap: clamp(14px, 3vw, 40px); padding: 22px 0; border-bottom: 1px solid rgba(31,41,55,0.18); }
  @media (max-width: 800px) { .bs-qa > div { grid-template-columns: 1fr; gap: 8px; } }
  .bs-qa dt { font-family: var(--font-body); font-weight: 800; font-size: 17px; line-height: 1.4; }
  .bs-qa dt span { display: block; margin-bottom: 6px; font-family: var(--font-geist-mono), monospace; font-size: 12px; font-weight: 400; color: var(--bauhaus-red); }
  .bs-qa dd { margin: 0; }
  .bs-qa dd p { margin: 0 0 12px; font-family: var(--font-body); font-size: 16px; line-height: 1.7; }
  .bs-qa dd p:last-child { margin-bottom: 0; }
  .bs-qa .is-pending .cs-status { margin: 0; color: rgba(31,41,55,0.55); }

  .bs a:focus-visible, .bs button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .bs .cs-sec--ink a:focus-visible, .bs .cs-sec--ink button:focus-visible { outline-color: var(--bauhaus-yellow); }
`;

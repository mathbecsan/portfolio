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

/* ── Assembling the Reachy Minis, in build order: from the boxed kit to a closed head ── */
const BUILD: Photo[] = [
  { src: `${M}/build-14-2759ca01.jpg`, caption: "The kit arrives: boxes on the build table", alt: "A cardboard box set up as a stand on the build table late at night", wide: true },
  { src: `${M}/build-13-fc000ba0.jpg`, caption: "Starting with the camera ring and head parts", alt: "Camera ring parts and a head shell laid on the instruction booklet", wide: true },
  { src: `${M}/build-12-be6d734d.jpg`, caption: "The base board, step by step from the booklet", alt: "The round black base board next to the instruction booklet page", wide: true },
  { src: `${M}/build-11-1d7b0eb0.jpg`, caption: "Checking the base board against the guide", alt: "The round black base of a Reachy Mini with its board, on the instruction booklet", wide: true },
  { src: `${M}/build-10-1b07b92f.jpg`, caption: "Screws, washers and the power supply", alt: "Open cardboard boxes with bags of screws, washers and a power supply", wide: true },
  { src: `${M}/build-09-414e944a.jpg`, caption: "Head frame on the rods", alt: "The head frame attached to the rods of the platform, with cables running up" },
  { src: `${M}/build-08-af6aeadb.jpg`, caption: "Head board mounted on the platform", alt: "The head circuit board mounted on the six-legged platform inside the base" },
  { src: `${M}/build-07-c2704f4f.jpg`, caption: "Legs and cables, before closing", alt: "The six-legged head platform with loose red and black cables" },
  { src: `${M}/build-06-79671d95.jpg`, caption: "Fitting the head shell over the electronics", alt: "A Reachy Mini with its head shell lowered over the electronics, a laptop behind it" },
  { src: `${M}/build-05-e61a0f79.jpg`, caption: "Back to the booklet for the next steps", alt: "The Reachy Mini instruction booklet open on a desk among parts and a screwdriver", wide: true },
  { src: `${M}/build-04-5b04f8b6.jpg`, caption: "The head platform standing on its six legs", alt: "The Reachy Mini head platform held up by six metal rods above the base" },
  { src: `${M}/build-03-7e0c162d.jpg`, caption: "Head board resting on the body", alt: "A Reachy Mini body with the head circuit board placed on top, next to the instruction card" },
  { src: `${M}/build-02-b5791f4a.jpg`, caption: "Inside the head: speaker and camera mounts", alt: "The inside of a Reachy Mini head shell with speaker and camera modules" },
  { src: `${M}/build-01-9f1b211b.jpg`, caption: "Closing the head shell: almost done", alt: "A half-assembled Reachy Mini: white body with the head shell open and a circuit board exposed" },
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
const QA: { q: string; a: string[] }[] = [
  {
    q: "What did you create this week? What did you experiment with?",
    a: [
      "Most of my week went into assembling two Reachy Minis, and each one took almost eight hours: a base, six holders that steer the head, a head packed with electronics, a camera, a speaker and microphones. Along the way I also ended up fixing other Reachys for other groups in the class, which taught me more about how Reachy works inside than any tutorial could.",
      "Once the robots were alive, I started to play with the Reachy app to explore how I could modify it from scratch for our final project presentation, especially for the language interaction. We took Reachy's built-in conversation app as our starting point, because it already listens and answers well, and we are now pushing it to feel more expressive, more reactive and more interactive, so that Reachy responds to the way we speak and not just to the words.",
      "We also wanted to know whether Reachy should share the stage with anyone else. We tried Stretch, a mobile robot with a long, telescoping arm; we flew the drones in the dance studio; and I went to the GSE Makery to 3D-print small robot models that could accompany our final performance.",
    ],
  },
  {
    q: "What did you edit this week?",
    a: [
      "The biggest edit was to our heart-rate circuit. The first version worked, but its signal wasn't safe: steady readings dipped below 0 V, and noisy ones spiked anywhere from −9 V to 9 V. Our Arduino Nano only accepts 0 to 5 V, so those inputs would have burned the board. Adding clamping diodes and a 2.5 V bias fixed it, and now every reading stays inside a safe range.",
      "I also started reshaping Reachy's built-in conversation app into our own, and kept revising the scripts and questions that will guide our pre-performance interactive sessions. Those are still a work in progress, and I expect them to change again once we test them with real people.",
    ],
  },
  {
    q: "What went well, what went poorly?",
    a: [
      "What went well: the Reachys we assembled move and react, as you can see in the clips above, and the circuit finally gives us inputs we can trust. Seeing a robot I had just built turn its head toward me for the first time was the best moment of the week.",
      "What went poorly: assembly took far longer than we planned, mostly because some of the robots' cameras and microphones failed. Rather than force a workaround, we decided to wait for Yalcin to help us find replacement parts. It cost us time, but it means the robots in our piece will see and hear properly.",
    ],
  },
  {
    q: "How did this week's reading direct your focus or inform your experiments?",
    a: [
      "The reading pushed me to think about how robots can create deeper connections with us as humans, and not only follow commands. It made the role of human-robot interaction in storytelling and human connection feel central to our piece rather than a side detail.",
      "It also introduced me to socially assistive robots, and to the idea that they can take part in human performances. That shaped how I looked at every robot we tried this week: I kept asking whether it could help tell a story with people, instead of just being impressive on its own.",
    ],
  },
  {
    q: "How has this changed the trajectory of your project?",
    a: [
      "It hasn't changed where we are going, but it has made the path much clearer. We can see where there is room to improve, and how much work is still left in the interaction itself: working hands-on with the robots, and above all connecting the language and music side of the piece with the electronics.",
    ],
  },
  {
    q: "How did you take risks this week?",
    a: [
      "I pulled all-nighters to finish assembling the Reachys in time. We are also counting on having all the Ocean rooms available to run the project, which is a bet on space we don't fully control yet.",
      "On top of that, we prepared for the mid-point review while committing to an ambitious idea: making the whole environment interactive through the data visualization. And we started deciding the story we want to tell, which feels like the riskiest choice of all, because everything else will follow from it.",
    ],
  },
  {
    q: "What changed between this week and last week?",
    a: [
      "Honestly, we are still finding our own sync, which feels fitting for a project called Beat in Sync. Victoria comes from electrical engineering and I come from language, music and interaction design, so we are still working out how to bring electronics and the psychology of language and music together into one piece.",
      "What changed is that we now have working robots, a safe circuit and real footage to react to. That makes the conversation about what to pursue next much more concrete than it was a week ago.",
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
        speaker and microphones. I assembled two of them, almost eight hours each, and repaired two more for every group in the class. Some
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
          <div key={x.q}>
            <dt><span>Q{i + 1}</span>{x.q}</dt>
            <dd>{x.a.map((p) => <p key={p}>{p}</p>)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  </>
);

const WEEKS: Week[] = [
  {
    id: "week-1", label: "Check-in 1", title: "Mid-point", sections: SECTIONS_1.length, content: WEEK_1,
    teaser: "Building the Reachys, their first reactions, other robots and a safe heart circuit.",
  },
  {
    id: "week-2", label: "Check-in 2", title: "Heartbeat meets Reachy",
    teaser: "Connecting the pulse, the multilingual Reachy app and the visuals.",
    planned: [
      "Reachy talking and reacting in several languages through our own app.",
      "The heart-rate signal reaching the laptop and driving the first light visuals.",
      "A first pass of the script that guides each participant's session.",
    ],
  },
  {
    id: "week-3", label: "Check-in 3", title: "The performance",
    teaser: "Conversation with Reachy, then a room that moves with your heartbeat.",
    planned: [
      "Part one: participants sit with Reachy and talk or play music with it.",
      "Part two: their heartbeat from that conversation fills the room with light on walls and fabric.",
      "What we learned from the people who took part.",
    ],
  },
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
            music with Reachy, and your pulse turns the room into moving light. We are building it in the open, one
            check-in at a time.
          </p>
          <div className="bs-hero__ctas">
            <a className="cs-btn cs-btn--solid" href="#check-ins">Open the check-ins ↓</a>
            <span className="bs-hero__progress"><i aria-hidden="true">{WEEKS.map((w) => <b key={w.id} className={w.content ? "on" : ""} />)}</i>
              {WEEKS.filter((w) => w.content).length} of {WEEKS.length} check-ins posted</span>
          </div>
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

  /* check-in stepper */
  .bs-step { background: var(--ink); color: var(--cream); padding: clamp(40px, 6vw, 72px) var(--gutter) clamp(36px, 5vw, 56px); border-top: 1px solid rgba(240,237,230,0.12);
    background-image: radial-gradient(circle at 15% 0%, rgba(244,114,182,0.16), transparent 45%); }
  .bs-step__inner { max-width: 1200px; margin: 0 auto; }
  .bs-step__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px 32px; margin-bottom: clamp(22px, 3vw, 34px); }
  .bs-step__eyebrow { margin: 0 0 10px; font: 800 12px var(--font-body); letter-spacing: 0.22em; text-transform: uppercase; color: #F472B6; }
  .bs-step__title { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(32px, 4.2vw, 56px); line-height: 0.95; text-transform: uppercase; max-width: 24ch; }
  .bs-step__hint { margin: 0; display: flex; align-items: center; gap: 12px; font-family: var(--font-body); font-size: 15px; color: rgba(240,237,230,0.8); }
  .bs-step__tap { position: relative; width: 14px; height: 14px; border-radius: 50%; background: #F472B6; flex-shrink: 0; }
  .bs-step__tap::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid #F472B6; animation: bs-ping 1.6s ease-out infinite; }
  @keyframes bs-ping { from { transform: scale(0.6); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
  .bs-step__track { position: relative; height: 6px; margin: 0 0 18px; background: rgba(240,237,230,0.12); }
  .bs-step__track span { position: absolute; inset: 0 auto 0 0; width: var(--fill); background: linear-gradient(90deg, var(--bauhaus-red), #F472B6); }
  .bs-step__cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.8vw, 22px); }
  @media (max-width: 860px) { .bs-step__cards { grid-template-columns: 1fr; } }
  .bs-card { position: relative; display: grid; gap: 8px; align-content: start; text-align: left; padding: 22px 22px 18px 76px; min-height: 176px; cursor: pointer;
    background: rgba(240,237,230,0.05); color: var(--cream); border: 2px solid rgba(240,237,230,0.22);
    transition: transform 0.18s cubic-bezier(0.22,1,0.36,1), box-shadow 0.18s, border-color 0.18s, background 0.18s; }
  .bs-card.is-soon { border-style: dashed; }
  .bs-card:hover { transform: translate(-3px, -3px); border-color: var(--cream); box-shadow: 6px 6px 0 rgba(240,237,230,0.35); background: rgba(240,237,230,0.09); }
  .bs-card:active { transform: translate(0, 0); box-shadow: none; }
  .bs-card.is-on { background: var(--cream); color: var(--ink); border: 2px solid var(--cream); box-shadow: 8px 8px 0 #F472B6; transform: translate(-3px, -3px); }
  .bs-card:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 4px; }
  .bs-card__dot { position: absolute; left: 20px; top: 20px; width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%;
    font: 700 16px var(--font-geist-mono), monospace; background: rgba(240,237,230,0.12); color: var(--cream); }
  .bs-card.is-live .bs-card__dot { background: #F472B6; color: var(--ink); }
  .bs-card.is-on .bs-card__dot { background: var(--ink); color: #F472B6; }
  .bs-card__top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  .bs-card__label { font: 800 12px var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.75; }
  .bs-card__pill { padding: 3px 9px; font: 800 10px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; border: 1.5px solid currentColor; opacity: 0.7; }
  .bs-card.is-live .bs-card__pill { background: #F472B6; border-color: #F472B6; color: var(--ink); opacity: 1; }
  .bs-card__title { font-family: var(--font-display); font-weight: 400; font-size: clamp(26px, 2.6vw, 34px); line-height: 1; text-transform: uppercase; }
  .bs-card__teaser { font-family: var(--font-body); font-size: 14.5px; line-height: 1.5; opacity: 0.8; }
  .bs-card__foot { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; padding-top: 12px; border-top: 1px solid currentColor; border-top-color: rgba(127,127,127,0.35);
    font: 700 12px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .bs-card__foot > span:first-child { opacity: 0.65; }
  .bs-card__go { display: inline-flex; align-items: center; gap: 8px; }
  .bs-card__go i { font-style: normal; display: inline-block; transition: transform 0.18s; }
  .bs-card:hover .bs-card__go i { transform: translateX(4px); }
  .bs-card.is-on .bs-card__go i { animation: bs-nudge 1.4s ease-in-out infinite; }
  @keyframes bs-nudge { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px); } }
  @media (prefers-reduced-motion: reduce) { .bs-step__tap::after, .bs-card.is-on .bs-card__go i { animation: none; } .bs-card { transition: none; } }

  /* "now viewing" strip and pager */
  .bs-panel__bar { background: #F472B6; color: var(--ink); padding: 10px var(--gutter); }
  .bs-panel__bar-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; gap: 14px; font-family: var(--font-body); font-size: 13px; }
  .bs-panel__bar-inner > span:first-child { font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; font-size: 11px; opacity: 0.75; }
  .bs-panel__bar-inner b { font-weight: 800; letter-spacing: 0.04em; }
  .bs-panel__count { margin-left: auto; font-family: var(--font-geist-mono), monospace; }
  .bs-pager { background: var(--paper); padding: 0 var(--gutter) clamp(48px, 6vw, 80px); }
  .bs-pager__inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; border-top: 2px solid var(--ink); padding-top: clamp(24px, 3vw, 36px); }
  @media (max-width: 640px) { .bs-pager__inner { grid-template-columns: 1fr; } }
  .bs-pager__btn { display: grid; gap: 6px; text-align: left; padding: 18px 22px; background: #FFFDF7; color: var(--ink); border: 2px solid var(--ink); cursor: pointer; transition: transform 0.15s, box-shadow 0.15s; }
  .bs-pager__btn--next { grid-column: 2; text-align: right; background: var(--ink); color: var(--cream); }
  @media (max-width: 640px) { .bs-pager__btn--next { grid-column: 1; } }
  .bs-pager__btn:hover, .bs-pager__btn:focus-visible { transform: translate(-3px, -3px); box-shadow: 6px 6px 0 #F472B6; }
  .bs-pager__btn small { font: 800 11px var(--font-body); letter-spacing: 0.18em; text-transform: uppercase; opacity: 0.7; }
  .bs-pager__btn b { font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2.4vw, 30px); text-transform: uppercase; line-height: 1; }
  .bs-empty { min-height: 40vh; }
  .bs-empty .cs-status { margin: 0 0 18px; color: var(--bauhaus-red); }
  .bs-planned { list-style: none; padding: 0; margin: 20px 0 0; display: grid; gap: 12px; max-width: 760px; counter-reset: plan; }
  .bs-planned li { counter-increment: plan; position: relative; padding: 16px 18px 16px 58px; border: 2px dashed rgba(31,41,55,0.35); font-family: var(--font-body); font-size: 16px; line-height: 1.55; }
  .bs-planned li::before { content: counter(plan, decimal-leading-zero); position: absolute; left: 18px; top: 16px; font-family: var(--font-geist-mono), monospace; font-size: 13px; color: #F472B6; font-weight: 700; }

  /* hero call to action */
  .bs-hero__ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin: 0 0 clamp(28px, 4vw, 44px); }
  .bs-hero__ctas .cs-btn--solid { background: #F472B6; border-color: #F472B6; color: var(--ink); }
  .bs-hero__ctas .cs-btn { transition: transform 0.14s, box-shadow 0.14s, background 0.15s, color 0.15s; }
  .bs-hero__ctas .cs-btn:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--bauhaus-red); }
  .bs-hero__progress { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-body); font-size: 14px; color: rgba(240,237,230,0.75); }
  .bs-hero__progress i { display: inline-flex; gap: 4px; }
  .bs-hero__progress i b { width: 26px; height: 6px; background: rgba(240,237,230,0.2); }
  .bs-hero__progress i b.on { background: #F472B6; }

  /* goal */
  .bs-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  @media (max-width: 900px) { .bs-split { grid-template-columns: 1fr; } }
  .bs-split .cs-fig__media { background: #fff; }
  .bs-human { margin-top: 8px; padding: 20px 22px; border: 2px solid var(--ink); background: #EDE4F7; box-shadow: 6px 6px 0 #7C5CBF; }
  .bs-human small { display: block; margin-bottom: 8px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; }
  .bs-human ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font-family: var(--font-body); font-size: 16px; line-height: 1.55; }

  /* photos */
  .bs-photos { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 16px); }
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

  .bs a:focus-visible, .bs button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .bs .cs-sec--ink a:focus-visible, .bs .cs-sec--ink button:focus-visible { outline-color: var(--bauhaus-yellow); }
`;

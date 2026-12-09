import type { CSSProperties } from "react";
import PhotoGrid, { type Photo } from "./PhotoGrid";
import Annotated, { type Note } from "./Annotated";
import SignalCompare from "./SignalCompare";
import { BuildMeter, PulseRule, Reveal } from "./Motion";
import { Head, QA, type QAItem } from "./parts";

/* Check-in 1 — the mid-point. Sources: Downloads/Final Project Robots and Arts Presentation (Assembling Reachys,
 * Videos/Reachy Reactions, Experimenting with other robots) and the mid-point review slide. */

const M = "/case-studies/beat-in-sync";

/* ── Assembling the Reachy Minis, in build order: from the boxed kit to a closed head ── */
export const BUILD: Photo[] = [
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
  { t: "Sensor circuit", d: "Picks up the heartbeat. Steady, but dips below 0 V; when noisy, spikes from −9 V to 9 V.", c: "var(--pulse)" },
  { t: "Protection", d: "Clamping diodes and a 2.5 V bias keep every reading inside 0–5 V.", c: "#FB923C" },
  { t: "Arduino Nano", d: "Reads 0–5 V only. Raw inputs would have burned the board.", c: "var(--cyan)" },
  { t: "Laptop", d: "Signal processing: cleans the pulse and turns it into numbers.", c: "var(--violet)" },
  { t: "Visuals", d: "Light waves on walls and fabric, moving with the heartbeat.", c: "var(--mint)" },
];

/* ── Written reflection (individual) ──────────────────────────────────── */
const REFLECTION: QAItem[] = [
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
      "Kelly Pendergrast’s “Performing Automation” showed me that a robot’s “life” is often human work in disguise: her Wilbur the Coyote is a puppet steered from behind a one-way mirror, and the audience projects the rest. I felt that after almost eight hours assembling each Reachy, and it changed how I tested Stretch, the drones and my 3D-printed companions: not “is it impressive?” but “can it tell a story with people?”",
      "Susan Sontag’s “On Style” argues that art is an experience, not a statement, so Reachy’s emotion can’t live only in its words; it has to live in how it turns, tilts and lifts its antennas, the moves in our twelve reaction clips. Koestler’s bisociation, creativity as joining two fields that rarely meet, named our own challenge: Victoria’s electronics and my language and music, still finding their sync.",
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


const CONCEPT: Note[] = [
  { x: 27, y: 70, t: "A guest at the sensor", d: "Kneeling with a fingertip on the pulse sensor: their heartbeat starts the piece." },
  { x: 50, y: 44, t: "Reachy", d: "Waiting on its pedestal at the centre of the room." },
  { x: 49, y: 73, t: "The heartbeat, drawn on the floor", d: "The pulse travels from the guest to Reachy as a line of light." },
  { x: 57, y: 84, t: "The signal", d: "The same pulse as a clean wave, like the readout on our breadboard." },
  { x: 30, y: 20, t: "Fabric that carries light", d: "Waves of colour across hanging cloth, moving with the pulse." },
];

export const SECTIONS_1 = [
  { id: "goal", label: "Goal" },
  { id: "assembly", label: "Assembling Reachys" },
  { id: "reactions", label: "Reachy Reactions" },
  { id: "other-robots", label: "Other robots" },
  { id: "circuit", label: "The circuit" },
  { id: "write-up", label: "Write-up" },
];

export const WEEK_1 = (
  <>
    {/* ── 01 Goal ─────────────────────────────────────────────────────── */}
    <section id="goal" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={1} tone="light" label="Check-in 1 · 01" />
        <Head k="Goal" t="Let the heartbeat paint the room">
          An artistic piece shaped by biometric responses to language and music interactions with Reachy. Participants
          talk and play music with the robot while a heart-rate circuit listens; their pulse becomes waves of light on
          the walls and on flowing fabric.
        </Head>
        <div className="bs-goal">
          <Reveal>
            <Annotated src={`${M}/c-concept-e8148d4b.jpg`} alt="Concept image: a person kneels at a sensor in a dark room full of hanging fabric lit in rainbow waves, with Reachy on a pedestal" notes={CONCEPT} />
          </Reveal>
          <Reveal className="bs-goal__side" delay={120}>
            <div className="bs-human">
              <small>Human interaction portion</small>
              <ul>
                <li>Getting Reachy to talk and interact in multiple languages.</li>
                <li>Writing the scripts and questions that guide our pre-performance interactive sessions (work in progress).</li>
              </ul>
            </div>
            <figure className="bs-slide">
              <img src={`${M}/midpoint-slide-60cdf9af.jpg`} alt="Mid-point review slide by Victoria and Mathias: a concept image of a person and Reachy in a room of colourful light waves, oscilloscope readings, the protection circuit schematic, and the human interaction plan" loading="lazy" decoding="async" />
              <figcaption>Our mid-point review slide: the goal, the circuit, and the human interaction portion.</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>

    {/* ── 02 Assembling Reachys ───────────────────────────────────────── */}
    <section id="assembly" className="bs-sec bs-sec--cream">
      <div className="bs-sec__inner">
        <PulseRule beats={2} tone="light" label="02 · 14 photos" />
        <Head k="Assembling Reachys" t="Eight hours a robot">
          Every Reachy Mini arrives as a kit: a base, six legs that move the head, a head full of electronics, a camera,
          a speaker and microphones. I assembled two of them, almost eight hours each, and repaired more for other groups
          in the class. Scroll to build one, from the box to a closed head. Click any photo to see it large.
        </Head>
        <BuildMeter total={BUILD.length}><PhotoGrid photos={BUILD} /></BuildMeter>
      </div>
    </section>

    {/* ── 03 Reachy Reactions ─────────────────────────────────────────── */}
    <section id="reactions" className="bs-sec bs-sec--stage">
      <div className="bs-sec__inner">
        <PulseRule beats={3} color="var(--pulse)" label="03 · 12 clips" />
        <Head k="Reachy Reactions" t="First signs of life">
          Twelve clips from the night of November 30, right after assembly: Reachy turning its head, tilting, looking up
          and moving its antennas. These are the movements our app will tie to what people say, and later to their
          heartbeat. Press play for sound.
        </Head>
        <ul className="bs-reels">
          {REACTIONS.map((r, i) => (
            <Reveal as="li" key={r.n} delay={(i % 6) * 60}>
              <video className="cs-video" src={r.src} poster={r.poster} controls preload="none" playsInline aria-label={`Reachy reaction ${r.n}, ${r.d}`} />
              <span>Reaction {String(r.n).padStart(2, "0")} · {r.d}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* ── 04 Other robots ─────────────────────────────────────────────── */}
    <section id="other-robots" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={4} color="var(--violet)" label="04 · 3 experiments" />
        <Head k="Experimenting with other robots" t="Who else joins the stage?">
          Reachy is the heart of the piece, but we tested what else could share the room with it.
        </Head>
        <div className="bs-robots">
          {[
            { k: "Stretch", d: "A mobile robot with a long, telescoping arm. Could it carry light or fabric through the room?", v: ["stretch-9c341d2c.mp4", "stretch-poster-9a239c5f.jpg"], l: "Stretch, a mobile robot with a tall mast and long arm, moving in the lab" },
            { k: "Drones in the dance studio", d: "Flying a small drone by controller: movement above the audience.", v: ["drones-adab983f.mp4", "drones-poster-991d858b.jpg"], l: "A small drone hovering in a dance studio while a person flies it with a controller" },
          ].map((x, i) => (
            <Reveal key={x.k} delay={i * 100}>
              <figure className="bs-tile">
                <div className="bs-tile__media"><video className="cs-video" src={`${M}/${x.v[0]}`} poster={`${M}/${x.v[1]}`} controls preload="none" playsInline aria-label={x.l} /></div>
                <figcaption><b>{x.k}.</b> {x.d}</figcaption>
              </figure>
            </Reveal>
          ))}
          <Reveal delay={200}>
            <figure className="bs-tile">
              <div className="bs-tile__media"><img src={`${M}/makery-print-c68adaf9.jpg`} alt="A blue 3D-printed robot dog with a red ribbon tied around its neck" loading="lazy" decoding="async" /></div>
              <figcaption><b>GSE Makery.</b> I 3D-printed models of robot companions that could accompany the final performance.</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>

    {/* ── 05 The circuit ──────────────────────────────────────────────── */}
    <section id="circuit" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={5} tone="light" label="05 · 0–5 V" />
        <Head k="The circuit" t="Safe inputs, from pulse to picture">
          Victoria leads the electronics. Our first heart circuit worked, but its signal was unsafe for the Arduino:
          steady readings dipped below 0 V and noisy ones spiked to ±9 V. Drag the slider to add the fix.
        </Head>
        <Reveal><SignalCompare /></Reveal>
        <ol className="bs-chain" aria-label="Signal chain">
          {CHAIN.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 80}>
              <span className="bs-chain__n" style={{ "--c": s.c } as CSSProperties}>{String(i + 1).padStart(2, "0")}</span><b>{s.t}</b><span>{s.d}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    {/* ── 06 Write-up ─────────────────────────────────────────────────── */}
    <section id="write-up" className="bs-sec bs-sec--cream">
      <div className="bs-sec__inner">
        <PulseRule beats={6} tone="light" label="06 · reflection" />
        <Head k="Write-up" t="Check-in 1 reflection">My individual written assignment for this check-in.</Head>
        <QA items={REFLECTION} />
      </div>
    </section>
  </>
);

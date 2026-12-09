import type { CSSProperties } from "react";
import { LoopVideo } from "@/components/CaseStudy";
import AppTour, { type TourTab } from "./AppTour";
import Annotated, { type Note } from "./Annotated";
import { PulseRule, Reveal, ScrollRail } from "./Motion";
import { Head, QA, type QAItem } from "./parts";

/* Check-in 2 — Reachoreo, the web app, and what the mid-point review changed.
 * Sources: Videos/Project Development/Experimentation with Javascript and Laptop/Prototype 1 (screen recordings
 * and the app's own multi-camera recordings of Encendido and Biper y sus Amigos), Midpoint Review Recording,
 * Videos/In game (the Unity VR game), the check-in 2 slide, and screenshots of github.com/mathbecsan/Reachoreo
 * run locally with simulated robots and the recorded dancer as the camera. */

const M = "/case-studies/beat-in-sync";
const REPO = "https://github.com/mathbecsan/Reachoreo";
const HRI_REPO = "https://github.com/HRI-EU/reachy-vr-quest";
const HRI_VIDEO = "https://www.youtube.com/@wallacewangchao";

const FEEDBACK = [
  { q: "What do people take away?", a: "We sketched the whole visit, from the sensors at the table to the room of light, and listed what each guest should leave with.", go: "#c2-room", c: "var(--pulse)" },
  { q: "How do the sensors fit the interaction?", a: "Two pulses instead of one, the full pipeline to the visuals, and a plan to make the sensor something you wear.", go: "#c2-pulse", c: "var(--cyan)" },
  { q: "What is the experience, overall?", a: "Reachoreo: Reachy now dances with you, follows a choreography, and can be embodied by a person in VR.", go: "#c2-web", c: "var(--violet)" },
];

const SKETCH: Note[] = [
  { x: 46, y: 30, t: "Reachy at the centre", d: "On a round table under the curtains, facing the guests." },
  { x: 33, y: 73, t: "Sensor 1", d: "The first guest's pulse, read at the table edge." },
  { x: 60, y: 73, t: "Sensor 2", d: "A second guest, so two heartbeats can meet in the room." },
  { x: 14, y: 87, t: "Pillows", d: "Guests sit low and close to Reachy, like a conversation, not a stage." },
  { x: 86, y: 22, t: "Curtains", d: "Fabric on three sides: the surfaces the heartbeat waves are projected on." },
];

const STEPS = [
  { id: "c2-web", t: "Build the web app", c: "var(--cyan)" },
  { id: "c2-two", t: "Dance with two Reachys", c: "var(--pulse)" },
  { id: "c2-choreo", t: "Conduct a choreography", c: "var(--violet)" },
  { id: "c2-vr", t: "Bring in VR", c: "var(--mint)" },
];

const f = (n: string) => `${M}/${n}`;
const TOUR: TourTab[] = [
  {
    id: "home", tab: "Home", title: "Wake up the robots, pick a dance",
    d: "The front door. Three steps in order: bring up both Reachys and the show clock, choose a dance, then open the rehearsal room. With no robots plugged in, one tick runs everything with simulated ones.",
    frames: [{ src: f("app-home-4531c67f.jpg"), label: "Home", alt: "Reachoreo home page: three numbered steps, wake up the robots, choose the dance, rehearse and record, and a list of dances", spots: [
      { x: 20, y: 22, t: "Step 1: every process that has to run, with a green dot when it's up." },
      { x: 47, y: 22, t: "Step 2: the loaded dance. Both robots confirm they know it." },
      { x: 74, y: 74, t: "Step 3: open the rehearsal room." },
      { x: 14, y: 90, t: "Your dances: Encendido, Blondie, Biper y sus Amigos." },
    ] }],
  },
  {
    id: "setup", tab: "Set up", title: "A six-step wizard for two robots",
    d: "Before dancing, each robot has to know which side it is on, which way it turns and when it lands on the beat. The wizard checks each thing on the real robots and fixes it, nothing edited by hand.",
    frames: [
      { src: f("app-setup-sides-ba1ed95e.jpg"), label: "Left or right", alt: "Setup step 2: which Reachy sits on which side of the dancer", spots: [{ x: 10, y: 30, t: "Six steps; the done ones turn green." }, { x: 60, y: 22, t: "Reachy 1 sits on the left, Reachy 2 on the right, you in the middle." }] },
      { src: f("app-setup-directions-0366a6ca.jpg"), label: "Directions", alt: "Setup step 3: checking that both robots turn the right way", spots: [{ x: 50, y: 20, t: "Both heads turn toward one side; you confirm what you saw." }] },
      { src: f("app-setup-timing-eceb1bf4.jpg"), label: "Timing", alt: "Setup step 4: timing test so both robots land on the beat", spots: [{ x: 50, y: 20, t: "Each robot is timed so its moves land on the beat, together." }] },
    ],
  },
  {
    id: "create", tab: "Make a dance", n: 1, title: "Make a dance from any song",
    d: "Drop in a song: the page finds its beats and parts, then builds a dance from moves the robots already know, with the big hits on the song's accents. It can also learn moves from a dance video.",
    frames: [{ src: f("app-create-7c82ede4.jpg"), label: "Make a dance", alt: "Make a dance page with a song loaded: Biper y sus Amigos, Tori El Robot", spots: [{ x: 40, y: 12, t: "The song: Biper y sus Amigos, Tori El Robot." }, { x: 30, y: 40, t: "The beat, found from the audio, with tempo controls." }] }],
  },
  {
    id: "perform", tab: "Rehearse & record", n: 2, title: "Dance with both Reachys",
    d: "The camera tracks you, the two robots dance on either side, and the page scores how in sync the three of you are. Scrub through a real run of Encendido, recorded with the dancer footage as the camera.",
    frames: [
      { src: f("app-perform-ready-6a2de585.jpg"), label: "Camera on, ready", alt: "Rehearse page before starting: both robots ready, the camera showing the dancer", spots: [{ x: 48, y: 22, t: "Your camera, with the pose tracker on." }, { x: 30, y: 2, t: "Start gives you eight counts, then go." }] },
      { src: f("app-dance-1-80589f59.jpg"), label: "Count-in", alt: "Rehearse page: the dance starting, pose match shown on the camera" },
      { src: f("app-dance-2-077ce5d5.jpg"), label: "Phrase 4", alt: "Rehearse page mid-dance with a pose match score" },
      { src: f("app-dance-3-7e270841.jpg"), label: "Both Reachys cheer", alt: "Both robots show CHEER after the dancer hits an arm move on time", spots: [
        { x: 12, y: 21, t: "Reachy 1 cheers: it saw your arm go out on time." },
        { x: 46, y: 28, t: "Your skeleton against the target arms, with timing: +86 ms." },
        { x: 49, y: 65, t: "The choreography: you, in pink, between both robots." },
        { x: 87, y: 74, t: "Sync scores: following the dance, on the beat, watching you." },
        { x: 8, y: 91, t: "One button records every camera at once." },
      ] },
      { src: f("app-dance-4-d9338bd2.jpg"), label: "Peekaboo", alt: "Rehearse page later in the dance" },
      { src: f("app-dance-5-0a48c5ca.jpg"), label: "Chicken peck", alt: "Rehearse page near the end of the dance" },
    ],
  },
  {
    id: "control", tab: "Control room", title: "Every number, alert and log",
    d: "For the person running the show: the clock, both robots' commanded positions against the score, what the camera sees of the dancer, and every reaction they fired.",
    frames: [{ src: f("app-control-9d9de91e.jpg"), label: "Control room", alt: "Control room: show clock at 0:43, both robots' joint positions, recent cues and reactions", spots: [
      { x: 7, y: 12, t: "The show clock and the current phrase, 11. Circle." },
      { x: 15, y: 30, t: "Consistency check: both robots in step with the clock." },
      { x: 17, y: 60, t: "Each joint: what the score asks and what was sent." },
      { x: 40, y: 75, t: "Recent cues from the dancer: arm out, arms up." },
    ] }],
  },
  {
    id: "rehearse", tab: "3D / VR", title: "Rehearse in 3D, then in a headset",
    d: "The same dance in a 3D kitchen: a coach in the middle, both Reachy Minis on the counter, a lane of upcoming moves. On a Quest, the page opens in VR or AR.",
    frames: [
      { src: f("app-3d-1-f9352657.jpg"), label: "Get ready", alt: "3D rehearsal: a glowing coach figure between two Reachy Minis on a kitchen counter" },
      { src: f("app-3d-2-820fe90c.jpg"), label: "Phrase 4", alt: "3D rehearsal during the dance" },
      { src: f("app-3d-cam-7476cb1f.jpg"), label: "Camera on", alt: "3D rehearsal with the camera on: your ghost overlaid on the coach", spots: [
        { x: 4, y: 6, t: "The count, 1 to 8." },
        { x: 49, y: 45, t: "The coach dances the choreography; your camera adds your ghost." },
        { x: 31, y: 33, t: "Both Reachy Minis, driven in the robot's own units." },
        { x: 72, y: 94, t: "Camera on: every move is scored." },
      ] },
    ],
  },
];

const MODES = [
  { t: "Choreography matching", d: "Reachy follows or mirrors your moves inside a set dance.", c: "var(--pulse)" },
  { t: "Improvisation", d: "No score: Reachy answers your movement more freely.", c: "var(--violet)" },
  { t: "Song-themed sequences", d: "The song's mood and tempo shape how the robots move.", c: "var(--cyan)" },
];

const REFLECTION: QAItem[] = [
  { q: "What did you create this week? What did you experiment with?", a: [
    "This week I built Reachoreo, a web app that lets Reachy respond to a person's movement in real time. The app uses the laptop camera and computer vision to track the user's body, then translates what it sees into Reachy's motion: emotional reactions, small expressive gestures, and full dance sequences.",
    "I tested three modes. In choreography matching, Reachy follows or mirrors the user's moves. In improvisation, it responds more freely. In song-themed sequences, the music's mood and tempo shape how it moves.",
  ] },
  { q: "What did you edit this week?", a: [
    "Last week we got the heart-rate sensors working. This week the goal was to give that data somewhere meaningful to go. I reworked the pipeline so that sensor input and camera tracking both feed into Reachy's behavior, mapping them onto motions, reactions, and early “personalities.”",
    "Routing everything through Reachoreo made the robot's responses feel like one connected system rather than a set of separate demos.",
  ] },
  { q: "What went well, what went poorly?", a: [
    "Reachy responded to most of the movements we tested, which was encouraging. The harder challenge was musical. Some songs carry their rhythm in footwork and hip movement, and Reachy's body and antennas couldn't express that beat convincingly. Without legs, much of what makes a dancer look “in sync” disappears, so those moments felt mechanical.",
    "This pushed me to choose music that suits Reachy's body. It also showed me that rhythm should be expressed through head tilts, torso rotation, and antenna timing, rather than by copying human dance literally.",
  ] },
  { q: "How did this week's reading direct your focus or inform your experiments?", a: [
    "The readings focused on bringing expressive motion to non-humanoid robots, especially Dr. Catie Cuan's work at the intersection of choreography and robotics. Her approach helped me see Reachy's limited facial expression as a design constraint rather than a shortcoming. If emotion can't come through the face, it has to live in timing, posture, and the quality of movement.",
    "That idea shaped how I designed Reachoreo's reactions: I treated each emotion as a movement pattern, and I asked how embodied AI could build closer human connection through dance.",
  ] },
  { q: "How has this changed the trajectory of your project?", a: [
    "I believe the project should move away from static, button-based interaction and toward something the user wears. Right now, participants have to keep their fingers pressed on the sensors. That is tiring, and the data drops out whenever contact slips. A finger-worn wearable would solve several problems at once:",
  ], list: [
    "It would keep heart-rate readings continuous.",
    "It would remove the worry of “pressing it wrong.”",
    "It would free people to move, which matters now that dance is central to the piece.",
  ], after: "It would also change how the experience feels. The heartbeat becomes something you carry with you, rather than something you have to hold still to produce." },
  { q: "How did you take risks this week?", a: [
    "My biggest risk was experimenting with VR teleoperation. I was inspired by the Honda Research Institute's open-source work retargeting human expression onto Reachy Mini through a Meta Quest headset. I explored whether a person in a separate “transition room” could embody Reachy and respond live to the participant pressing the sensor.",
    "This is a real departure from purely sensor-driven behavior, because it puts a human performer behind the robot. That raises new questions about authenticity, latency, and what it means for a robot to “feel” alongside someone. The prototype is still rough, but it opened a direction I wouldn't have considered otherwise.",
  ] },
  { q: "What changed between this week and last week?", a: [
    "Last week, Reachy's behavior depended entirely on sensor data. This week, the sensors became one layer in a larger system, alongside computer vision for movement and VR teleoperation for human-guided emotion and motion.",
    "The project is shifting from a robot that reads you to a robot that can also be inhabited. That shift brings in improvisation and human presence that sensors alone couldn't provide.",
  ] },
];

function Clip({ src, poster, label, caption, sound = false, tall = false }: { src: string; poster: string; label: string; caption: React.ReactNode; sound?: boolean; tall?: boolean }) {
  return (
    <figure className={`bs-clip ${tall ? "is-tall" : ""}`}>
      <div className="bs-clip__media">
        {sound
          ? <video className="cs-video" src={src} poster={poster} controls preload="none" playsInline aria-label={label} />
          : <LoopVideo src={src} poster={poster} label={label} />}
        <span className="bs-clip__tag">{sound ? "▶ with sound" : "loop · muted"}</span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export const SECTIONS_2 = [
  { id: "c2-feedback", label: "Feedback" },
  { id: "c2-pulse", label: "Two pulses" },
  { id: "c2-room", label: "The room" },
  { id: "c2-web", label: "Reachoreo" },
  { id: "c2-two", label: "Two Reachys" },
  { id: "c2-choreo", label: "Choreography" },
  { id: "c2-vr", label: "VR" },
  { id: "c2-write-up", label: "Write-up" },
];

export const WEEK_2 = (
  <>
    {/* ── 01 Feedback ─────────────────────────────────────────────────── */}
    <section id="c2-feedback" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={1} tone="light" label="Check-in 2 · 01" />
        <Head k="Feedback from the mid-point review" t="Three good questions, one week to answer them">
          Our reviewers asked about the user&apos;s takeaway, how the sensors fit the interaction, and the overall
          experience we&apos;re building. This week went into answering them. Each card jumps to where we did.
        </Head>
        <ol className="bs-fb">
          {FEEDBACK.map((x, i) => (
            <Reveal as="li" key={x.q} delay={i * 90}>
              <a href={x.go} style={{ "--c": x.c } as CSSProperties}>
                <small>Question {i + 1}</small><b>{x.q}</b><span>{x.a}</span><em>See how ↓</em>
              </a>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <figure className="bs-slide">
            <img src={`${M}/c2-slide-c723664f.jpg`} alt="Check-in 2 slide: pulse sensing and visualization with two users, and the Reachy and user interaction plan with a room sketch and VR clips" loading="lazy" decoding="async" />
            <figcaption>Our check-in 2 slide, made with Victoria.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>

    {/* ── 02 Two pulses ───────────────────────────────────────────────── */}
    <section id="c2-pulse" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={2} color="var(--cyan)" label="02 · two heartbeats" />
        <Head k="Pulse sensing and visualization" t="Two people, two pulses, one picture">
          Victoria expanded the circuit to read two people at once. The whole pipeline now runs from fingertip to
          projection, and we started bringing it into the room.
        </Head>
        <div className="bs-pipe">
          <Reveal className="bs-pipe__step">
            <img src={`${M}/c-breadboard-25f0818c.jpg`} alt="The breadboard circuit with an Arduino Nano and colourful jumper wires, now reading two sensors" loading="lazy" decoding="async" />
            <span>Two sensors, one Arduino</span>
          </Reveal>
          <span className="bs-pipe__arrow" aria-hidden="true">→</span>
          <Reveal className="bs-pipe__step" delay={120}>
            <img src={`${M}/c-pulsewave-6baf5252.jpg`} alt="Two heartbeat waves drawn in cyan and magenta on black" loading="lazy" decoding="async" />
            <span>Pipeline complete: two waves</span>
          </Reveal>
        </div>
        <Reveal>
          <Clip src={`${M}/c2-midpoint-guests-56ad2de1.mp4`} poster={`${M}/c2-midpoint-guests-poster-547d8598.jpg`} sound
            label="Mid-point review: guests at the sensors while their heartbeat waves play on the big screen"
            caption={<><b>In the room.</b> Our mid-point review, with Ben and Victoria: guests at the sensors, their heartbeat on the big screen.</>} />
        </Reveal>
        <div className="bs-next">
          <b>To explore next</b>
          <ul><li>Music and sound in the room</li><li>Matching the vibe of the waves</li><li>Cross-room communication</li></ul>
        </div>
      </div>
    </section>

    {/* ── 03 The room ─────────────────────────────────────────────────── */}
    <section id="c2-room" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={3} tone="light" label="03 · the room" />
        <Head k="Reachy and user interaction" t="Sketching the visit">
          Where people sit, where their hands go, and where the light lands. Tap a number to read the sketch.
        </Head>
        <Annotated light src={`${M}/c-sketch-56dcc81c.jpg`} alt="Hand-drawn sketch: Reachy on a round table with two sensors, curtains on three sides and pillows on the floor" notes={SKETCH} />
        <ul className="bs-chips" aria-label="What we are planning next">
          {["Recruitment", "User testing", "VR integration", "Environment", "Takeaway"].map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>

    <div className="bs-railwrap">
    <ScrollRail steps={STEPS} />

    {/* ── 04 Reachoreo: building the web app ──────────────────────────── */}
    <section id="c2-web" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={4} color="var(--cyan)" label="04 · step 1 of 4" />
        <Head k="Step 1 · Build the web app" t="Reachoreo, from a blank page">
          A web app that lets Reachy respond to a person&apos;s movement in real time. The laptop camera tracks your
          body; the app turns what it sees into Reachy&apos;s motion: reactions, gestures and whole dances.{" "}
          <a className="bs-link" href={REPO} target="_blank" rel="noreferrer">See the code on GitHub ↗</a>
        </Head>
        <div className="cs-two bs-gap">
          <Reveal><Clip src={`${M}/c2-build-site-1-508fc794.mp4`} poster={`${M}/c2-build-site-1-poster-98ae3eb2.jpg`} label="Screen recording of an early Reachoreo page: the camera tracking me next to both robots"
            caption={<><b>3:48 a.m.</b> The first rehearsal page: my camera in the middle, a Reachy on each side.</>} /></Reveal>
          <Reveal delay={120}><Clip src={`${M}/c2-build-site-2-41a4796c.mp4`} poster={`${M}/c2-build-site-2-poster-2137e076.jpg`} label="Screen recording of Reachoreo forty minutes later: head-camera views and the choreography stage added"
            caption={<><b>4:28 a.m.</b> Forty minutes later: each robot&apos;s head camera, and the choreography on stage.</>} /></Reveal>
        </div>
        <h3 className="bs-h3">Try the app: click through it</h3>
        <p className="bs-p">Real screenshots, taken by running the app with simulated robots and my dance footage as the camera. Switch pages with the tabs, tap the numbers, and scrub through a dance.</p>
        <AppTour tabs={TOUR} />
      </div>
    </section>

    {/* ── 05 Dancing with two Reachys ─────────────────────────────────── */}
    <section id="c2-two" className="bs-sec bs-sec--stage">
      <div className="bs-sec__inner">
        <PulseRule beats={5} color="var(--pulse)" label="05 · step 2 of 4" />
        <Head k="Step 2 · Dance with two Reachys" t="Encendido: switched on">
          A 76-second piece for two Reachy Minis and a dancer. The robots wake up first, charge you back to life, and
          by the end all three of you dance at full power. Here is one run, recorded by the app from every camera.
        </Head>
        <Reveal><Clip src={`${M}/c2-encendido-run-04e8a5ce.mp4`} poster={`${M}/c2-encendido-run-poster-d25ba330.jpg`} label="Reachoreo's split-screen recording of a full Encendido run: me, both robots, their head cameras and the choreography"
          caption={<><b>Everything at once.</b> Me in the middle, both robots, what each one sees, and the choreography with my sync score.</>} /></Reveal>
        <div className="cs-two bs-gap">
          <Reveal><Clip src={`${M}/c2-encendido-room-8309abda.mp4`} poster={`${M}/c2-encendido-room-poster-75e09092.jpg`} label="The room camera: me dancing between two Reachy Minis in the lab"
            caption={<><b>The room camera.</b> Dancing between the two Reachys in the lab.</>} /></Reveal>
          <Reveal delay={120}><Clip src={`${M}/c2-headcams-2c89140a.mp4`} poster={`${M}/c2-headcams-poster-3f40bf26.jpg`} label="Both Reachys' head cameras side by side, looking around the room as they dance"
            caption={<><b>What the robots see.</b> Both head cameras, side by side, while they dance.</>} /></Reveal>
        </div>
        <h3 className="bs-h3">Play the piece yourself</h3>
        <p className="bs-p">This is Encendido&apos;s animated preview, the reference every robot move is tested against. It runs live here: pause it, mirror it, or loop a phrase.</p>
        <div className="bs-live">
          <div className="bs-live__bar" aria-hidden="true"><i /><i /><i /><span>encendido-preview.html · live</span></div>
          <iframe src={`${M}/encendido-preview.html`} title="Encendido animated preview: two Reachy Minis and a dancer, interactive" loading="lazy" sandbox="allow-scripts" />
        </div>
      </div>
    </section>

    {/* ── 06 Conducting a choreography ────────────────────────────────── */}
    <section id="c2-choreo" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={6} color="var(--violet)" label="06 · step 3 of 4" />
        <Head k="Step 3 · Conduct a choreography" t="A dance made from a song">
          For Biper y sus Amigos, the app found the song&apos;s beat and built a new dance from Encendido&apos;s moves.
          Then we tested how Reachy answers in three different modes.
        </Head>
        <ol className="bs-modes">
          {MODES.map((m, i) => (
            <Reveal as="li" key={m.t} delay={i * 90}><span style={{ "--c": m.c } as CSSProperties}>{i + 1}</span><b>{m.t}</b><p>{m.d}</p></Reveal>
          ))}
        </ol>
        <div className="cs-two bs-gap">
          <Reveal><Clip src={`${M}/c2-biper-run-b715dab0.mp4`} poster={`${M}/c2-biper-run-poster-f86da099.jpg`} label="Split-screen recording of the Biper y sus Amigos dance with both robots"
            caption={<><b>The full run.</b> A new choreography, generated from the song and taught to both robots. (Muted: the song is copyrighted.)</>} /></Reveal>
          <Reveal delay={120}><Clip src={`${M}/c2-biper-room-3b776ef5.mp4`} poster={`${M}/c2-biper-room-poster-da227036.jpg`} label="Room camera: me dancing Biper y sus Amigos between the two robots"
            caption={<><b>From the room.</b> Where it felt mechanical: the song&apos;s rhythm lives in the hips and feet.</>} /></Reveal>
        </div>
        <blockquote className="bs-quote">
          <p>Without legs, much of what makes a dancer look &ldquo;in sync&rdquo; disappears. Rhythm has to live in head tilts, torso turns and antenna timing.</p>
          <cite>What this step taught me</cite>
        </blockquote>
      </div>
    </section>

    {/* ── 07 VR ───────────────────────────────────────────────────────── */}
    <section id="c2-vr" className="bs-sec bs-sec--stage">
      <div className="bs-sec__inner">
        <PulseRule beats={7} color="var(--mint)" label="07 · step 4 of 4" />
        <Head k="Step 4 · Bring in VR" t="A robot you can step inside">
          Two directions at once: rehearsing the dance in a headset, and a person in another room embodying Reachy
          live. The second is the riskiest idea of the week.
        </Head>
        <div className="bs-vr">
          <Reveal className="bs-vr__main">
            <Clip src={`${M}/c2-vr-freestyle-e816ac1c.mp4`} poster={`${M}/c2-vr-freestyle-poster-671361a2.jpg`} sound label="The Reachoreo VR game: freestyle with two virtual Reachys"
              caption={<><b>In the headset.</b> The VR version of Reachoreo: freestyle with two Reachys, judged on movement, variety, size and beat.</>} />
          </Reveal>
          <Reveal className="bs-vr__side" delay={120}>
            <figure className="bs-shot">
              <img src={`${M}/app-3d-cam-7476cb1f.jpg`} alt="Reachoreo's 3D rehearsal mode: the coach between two Reachy Minis, with my camera ghost" loading="lazy" decoding="async" />
              <figcaption><b>WebXR.</b> The web app&apos;s 3D mode opens in VR or AR on a Quest.</figcaption>
            </figure>
            <a className="bs-inspo" href={HRI_REPO} target="_blank" rel="noreferrer">
              <small>Inspiration · teleoperation</small>
              <b>Reachy Mini + Meta Quest</b>
              <span>Honda Research Institute&apos;s open-source app retargets a person&apos;s head, hands and expression onto Reachy Mini. Created by Chao Wang.</span>
              <em>HRI-EU/reachy-vr-quest ↗</em>
            </a>
            <a className="bs-inspo bs-inspo--alt" href={HRI_VIDEO} target="_blank" rel="noreferrer">
              <small>Watch</small><b>The teleop demo</b><span>Chao Wang&apos;s channel</span><em>YouTube ↗</em>
            </a>
          </Reveal>
        </div>
        <div className="bs-shift">
          <div><small>Last week</small><b>A robot that reads you</b><span>Behavior from sensor data only.</span></div>
          <span aria-hidden="true">→</span>
          <div className="is-now"><small>This week</small><b>A robot you can inhabit</b><span>Sensors + computer vision + a human in VR.</span></div>
        </div>
      </div>
    </section>

    </div>

    {/* ── 08 Write-up ─────────────────────────────────────────────────── */}
    <section id="c2-write-up" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={8} tone="light" label="08 · reflection" />
        <Head k="Write-up" t="Check-in 2 reflection">My individual written assignment for this check-in.</Head>
        <QA items={REFLECTION} />
      </div>
    </section>
  </>
);

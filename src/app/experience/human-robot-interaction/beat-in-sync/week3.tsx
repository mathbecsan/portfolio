import type { CSSProperties } from "react";
import AppTour, { type TourTab } from "./AppTour";
import Annotated, { type Note } from "./Annotated";
import PhotoGrid, { type Photo } from "./PhotoGrid";
import { Clip } from "./week2";
import { PulseRule, Reveal } from "./Motion";
import { Head, QA, type QAItem } from "./parts";

/* Check-in 3: environment design, recruitment and the first user tests, all run from the Emotional Reachy app.
 * Sources: Victoria's week 9 slide (room top-down plan, ring sensor), the Emotional Reachy screen recording and
 * phone video from 18 Nov, the user session with Santiago and Dylan on 17 Nov, the recruitment form, the language
 * recruitment and sign-up sheets (published as counts only, no names or emails), the post-session questionnaire
 * charts, the original proposal, and github.com/mathbecsan/Emotional-Reachy. */

const M = "/case-studies/beat-in-sync";
const f = (n: string) => `${M}/${n}`;
const ER_REPO = "https://github.com/mathbecsan/Emotional-Reachy";

const ROOM: Note[] = [
  { x: 22, y: 30, t: "Pulse #1", d: "The first person's heartbeat, projected large on its own panel." },
  { x: 76, y: 30, t: "Pulse #2", d: "The second person's heartbeat, on the facing panel." },
  { x: 50, y: 84, t: "Pulse #1 and #2", d: "A third panel where both heartbeats play together: the moment the two of you are, or aren't, in sync." },
  { x: 40, y: 44, t: "Projectors", d: "Three projectors in the middle, one per panel. The code now drives three pulse panels at once." },
  { x: 70, y: 58, t: "Seats in the middle", d: "Seats and couches between the projectors, so people can sit and watch." },
  { x: 4, y: 16, t: "Black curtains", d: "The walls are blackout curtains: the room goes dark and only the heartbeats give light." },
];

const ATMOSPHERE = ["Blackout curtains", "Incense", "Perhaps a fog machine", "Soft, inviting colours", "Three pulse panels"];

const TOUR: TourTab[] = [
  {
    id: "setup", tab: "Setup checklist", title: "Seven checks before anyone sits down",
    d: "Before a participant arrives, the app checks every part of the room in order: the robot, both pulse sensors, the microphone, the voice, Reachy's range of motion, its camera and the projector. Each step runs a real test on the hardware and only turns green when it passes.",
    frames: [
      { src: f("er-setup-connect-0e5136e4.jpg"), label: "1. Connect Reachy", alt: "Setup step 1 of 7, Connect Reachy: checking the robot, with Test the motors and Reconnect Reachy buttons" },
      { src: f("er-setup-pulse-8a7ac2b4.jpg"), label: "2. Pulse sensors", alt: "Setup step 2 of 7, Pulse sensors: sensor 1 detects a finger, sensor 2 has none", spots: [
        { x: 8, y: 23, t: "The checklist: done steps turn green, the rest stay locked until it's their turn." },
        { x: 43, y: 46, t: "Sensor 1: finger detected, keep still. The heart beats on the card." },
        { x: 75, y: 46, t: "Sensor 2 waits for the second person." },
        { x: 27, y: 63, t: "Four checks: each sensor alone, one person on both, then two people." },
      ] },
      { src: f("er-setup-mic-27986822.jpg"), label: "3. Microphone & sounds", alt: "Setup step 3 of 7, Microphone and sounds: a live waveform and a sound classifier recognising speech and claps" },
      { src: f("er-setup-talk-15ccd979.jpg"), label: "4. Talk with Reachy", alt: "Setup step 4 of 7, Talk with Reachy: a short chat to check Reachy hears and is heard" },
      { src: f("er-setup-motion-5272e1b9.jpg"), label: "5. Range of motion", alt: "Setup step 5 of 7, Range of motion: checklists for head, expressions, height, body and antennas" },
      { src: f("er-setup-follow-433fedfd.jpg"), label: "6. See & follow", alt: "Setup step 6 of 7, See and follow: Reachy's camera tracks the person as they walk left and right", spots: [
        { x: 42, y: 40, t: "Done: Reachy says out loud where you are, “You're on your right.”" },
        { x: 44, y: 66, t: "What Reachy's camera sees, with the face it is following." },
        { x: 76, y: 63, t: "Walk past the edge of the camera: Reachy turns its body to keep you in view." },
        { x: 43, y: 94, t: "A map of the room: your left, the middle, your right." },
      ] },
      { src: f("er-setup-projector-eb875457.jpg"), label: "7. Light projector", alt: "Setup step 7 of 7, Light projector: find the projector and send a test heartbeat to the wall" },
      { src: f("er-setup-summary-25d18c5c.jpg"), label: "Summary", alt: "Setup summary: almost ready, with the checks that passed and what is still needed" },
    ],
  },
  {
    id: "session", tab: "New session", title: "Design the conversation before it starts",
    d: "A wizard that sets up one participant's session: which experience, which of Reachy's personalities and in what order, how big and fast it moves, how long it lasts, and what you might do together.",
    frames: [
      { src: f("er-new-experience-e5e4e55d.jpg"), label: "Experience", alt: "New session, step 1: choose Beating in Sync, Gentle, or Off-Brand Reachy" },
      { src: f("er-new-personalities-eef5c65c.jpg"), label: "Personalities", alt: "New session, step 2: a grid of fifteen personalities, from Base Reachy to Melodramatic", spots: [
        { x: 18, y: 51, t: "Base Reachy, the one everyone meets first." },
        { x: 57, y: 82, t: "Tap to add personalities; the numbers show the order Reachy will glitch into them." },
        { x: 50, y: 25, t: "Fifteen in all: bored teenager, noir detective, tía chismosa, hypochondriac, very flirty, jealous, smug genius..." },
      ] },
      { src: f("er-new-movement-3a0e07ea.jpg"), label: "Movement", alt: "New session, step 3: size of movements from subtle to dramatic, speed, and following the face" },
      { src: f("er-new-voice-b16a3494.jpg"), label: "Voice & tone", alt: "New session, step 4: how Reachy sounds, a warm, playful or bold tone, and how much it talks", spots: [
        { x: 62, y: 47, t: "One voice for every personality: what changes is the wording and the pace." },
        { x: 62, y: 72, t: "Tone: warm, playful or bold." },
        { x: 62, y: 90, t: "How much Reachy talks: brief, balanced or chatty." },
      ] },
      { src: f("er-new-length-060c529d.jpg"), label: "Length", alt: "New session, step 5: quick, standard or long, and waking up with a heartbeat" },
      { src: f("er-new-activities-a4b2deea.jpg"), label: "Activities", alt: "New session, step 6: music and dance, sing a song, tell a story, guessing game, copy my moves, heartbeat challenge" },
      { src: f("er-new-ready-8ec4cddd.jpg"), label: "Ready", alt: "New session, step 7: the line-up of personalities, participant ID, language and a summary", spots: [
        { x: 33, y: 47, t: "The line-up: the personalities this participant will meet, in order." },
        { x: 65, y: 42, t: "A participant ID instead of a name, and the language Reachy starts in." },
        { x: 73, y: 69, t: "The summary: experience, movement, voice, length, activities." }
      ] },
    ],
  },
  {
    id: "live", tab: "Live session", title: "Run the conversation as it happens",
    d: "During the session the facilitator sees the stage of the visit, which personality Reachy is in, the person's heart rate and the whole conversation. One press moves to the next personality or keeps the current one talking.",
    frames: [
      { src: f("er-live-asleep-50cccd2a.jpg"), label: "Asleep", alt: "Live session, stage 1: Reachy asleep, waiting for a fingertip on a pulse sensor", spots: [
        { x: 7, y: 12, t: "Stage 1, asleep: the session starts here." },
        { x: 18, y: 41, t: "Reachy sleeps until a fingertip touches a pulse sensor." },
        { x: 10, y: 66, t: "No heartbeat yet." },
      ] },
      { src: f("er-live-stirring-7305cd5e.jpg"), label: "Stirring", alt: "Live session: Reachy stirring as it reads the heartbeat, saying someone's there" },
      { src: f("er-live-awake-1dfaff7c.jpg"), label: "Awake", alt: "Live session: a heartbeat of 49 BPM wakes Reachy up and it introduces itself", spots: [
        { x: 17, y: 66, t: "The heartbeat arrives, and Reachy wakes up." },
        { x: 72, y: 47, t: "“Someone's heart woke me up. Hi! I'm Reachy.”" },
      ] },
      { src: f("er-live-base-868ce14e.jpg"), label: "Introductions", alt: "Live session in Introductions: Base Reachy, a heart rate of 67 BPM, and the conversation so far", spots: [
        { x: 47, y: 11, t: "The five stages: asleep, wake-up, introductions, conversation and personality, goodbye." },
        { x: 7, y: 23, t: "The personality Reachy is in right now." },
        { x: 67, y: 22, t: "Next personality, reset to base, keep talking, or close the interview." },
        { x: 17, y: 67, t: "The participant's heart, live." },
        { x: 72, y: 53, t: "Every line, labelled with who said it. A heartbeat woke Reachy up." },
      ] },
      { src: f("er-live-glitch-9ec1d487.jpg"), label: "Glitch: very flirty", alt: "Live session: Reachy glitches from Base Reachy into Very flirty" },
      { src: f("er-live-flirty-15311647.jpg"), label: "114 BPM", alt: "Live session: Very flirty, with the heart rate up to 114 BPM", spots: [
        { x: 18, y: 67, t: "The heart jumps to 114 BPM, mid-flirt." },
      ] },
      { src: f("er-live-smug-c936dc1a.jpg"), label: "Smug genius", alt: "Live session: Reachy glitches into Smug genius" },
    ],
  },
];

const APP_PHOTOS: Photo[] = [
  { src: f("er-new-personalities-eef5c65c.jpg"), alt: "Picking Reachy's personalities from a grid of fifteen", caption: "Pick the personalities" },
  { src: f("er-new-experience-e5e4e55d.jpg"), alt: "Choosing the experience: Beating in Sync, Gentle or Off-Brand Reachy", caption: "Choose the experience" },
  { src: f("er-new-movement-3a0e07ea.jpg"), alt: "Setting the size and speed of Reachy's movements", caption: "How Reachy moves" },
  { src: f("er-new-voice-b16a3494.jpg"), alt: "Setting Reachy's tone and how much it talks", caption: "How Reachy sounds" },
  { src: f("er-new-activities-a4b2deea.jpg"), alt: "Choosing activities: music and dance, a song, a story, a guessing game, copy my moves, a heartbeat challenge", caption: "What you'll do together" },
  { src: f("er-new-ready-8ec4cddd.jpg"), alt: "Ready to start: the personality line-up, participant ID and summary", caption: "Ready to start" },
  { src: f("er-live-asleep-50cccd2a.jpg"), alt: "Live session: Reachy asleep, waiting for a heartbeat", caption: "Asleep, waiting for a heartbeat" },
  { src: f("er-live-awake-1dfaff7c.jpg"), alt: "Live session: Reachy wakes up and introduces itself", caption: "A heartbeat wakes Reachy up" },
  { src: f("er-live-base-868ce14e.jpg"), alt: "Live session: introductions with Base Reachy at 67 BPM", caption: "Introductions" },
  { src: f("er-live-flirty-15311647.jpg"), alt: "Live session: Very flirty, the heart rate at 114 BPM", caption: "Very flirty, 114 BPM" },
  { src: f("er-live-smug-c936dc1a.jpg"), alt: "Live session: Smug genius", caption: "Smug genius" },
  { src: f("er-setup-pulse-8a7ac2b4.jpg"), alt: "Setup: checking both pulse sensors", caption: "Setup: pulse sensors" },
  { src: f("er-setup-motion-5272e1b9.jpg"), alt: "Setup: Reachy's range of motion checklist", caption: "Setup: range of motion" },
  { src: f("er-setup-follow-433fedfd.jpg"), alt: "Setup: Reachy's camera following the person", caption: "Setup: see & follow" },
  { src: f("er-setup-summary-25d18c5c.jpg"), alt: "Setup summary: almost ready", caption: "Setup: almost ready" },
];

const LANGS: { g: string; c: string; l: [string, number][] }[] = [
  { g: "Europe", c: "var(--cyan)", l: [["English", 1], ["Spanish", 1], ["Portuguese", 2], ["French", 2], ["Creole / French", 1], ["Italian", 0], ["Russian", 1], ["Ukrainian", 0]] },
  { g: "Asia", c: "var(--violet)", l: [["Burmese", 2], ["Korean", 2], ["Vietnamese", 2], ["Thai", 1], ["Uzbek", 1], ["Mandarin", 0], ["Japanese", 0], ["Mongolian", 0]] },
  { g: "Middle East", c: "var(--pulse)", l: [["Persian", 1], ["Turkish", 1], ["Hebrew", 0]] },
  { g: "Indic", c: "var(--pulse)", l: [["Bengali", 2], ["Urdu", 2], ["Hindi", 0]] },
  { g: "Africa", c: "var(--mint)", l: [["Ethiopian", 1], ["Swahili", 1], ["Dinka", 1], ["Kinyarwanda", 1], ["Twi", 0]] },
  { g: "Pacific", c: "var(--cyan)", l: [["Samoan", 1], ["Hawaiian", 1]] },
  { g: "Indigenous Americas", c: "var(--violet)", l: [["Towa", 1], ["Choctaw", 1], ["Navajo", 1], ["Mixtec", 1], ["Nahuatl", 0], ["Guarani", 1], ["Quechua (Chanka)", 2], ["Aymara", 0]] },
];

const TALKS = [
  { k: "superpowers", t: "Superpowers", d: "Reachy wants to never need a nap, freezes mid-answer, and calls it “a tiny moment of digital shyness.”", v: ["c3-talk-superpowers-e2bf3c4a.mp4", "c3-talk-superpowers-poster-9efc0dae.jpg", "c3-talk-superpowers-591a591e.vtt"] },
  { k: "portal", t: "Friendlier than GLaDOS", d: "Could Reachy live in the game Portal? Only with fewer deadly traps.", v: ["c3-talk-portal-1fe36952.mp4", "c3-talk-portal-poster-3d7dad3f.jpg", "c3-talk-portal-018afa2a.vtt"] },
  { k: "angry", t: "“My kindness is hard-coded”", d: "They ask Reachy to get angry. It tries a “digital grumble”, then refuses to be mean, even for a performance.", v: ["c3-talk-angry-fe4bc2c1.mp4", "c3-talk-angry-poster-96ccf39a.jpg", "c3-talk-angry-301320f9.vtt"] },
  { k: "charger", t: "The lost charger", d: "Acting grumpy about a missing charging cable: “deeply offended that my charger has vanished.”", v: ["c3-talk-charger-65d8d16b.mp4", "c3-talk-charger-poster-b3f92ad8.jpg", "c3-talk-charger-5eb8736a.vtt"] },
  { k: "brain", t: "Where is your brain?", d: "Reachy explains it is a computer and clever code, not a physical organ.", v: ["c3-talk-brain-05a5a206.mp4", "c3-talk-brain-poster-abf23ffb.jpg", "c3-talk-brain-c6388e83.vtt"] },
  { k: "math", t: "Math quiz", d: "2 + 2, then a Taylor series. Reachy brags a little and still answers fast.", v: ["c3-talk-math-ca9aa1d7.mp4", "c3-talk-math-poster-ec889bd7.jpg", "c3-talk-math-755eef4b.vtt"] },
  { k: "pitch", t: "Perfect pitch?", d: "“Perfect on paper, but probably terrible in a choir.” A note plays, and Reachy hears nothing.", v: ["c3-talk-pitch-941f2158.mp4", "c3-talk-pitch-poster-ec62d456.jpg", "c3-talk-pitch-95aba765.vtt"] },
  { k: "ghost", t: "A ghost note", d: "Reachy can hear speech but not music: “a very expensive paperweight for musicians.”", v: ["c3-talk-ghost-e3a23d91.mp4", "c3-talk-ghost-poster-93d7fbcf.jpg", "c3-talk-ghost-c08d5c78.vtt"] },
  { k: "bus", t: "The “bus” punishment", d: "Switched to the grumpy personality, Reachy is told it will be replaced unless it says “bus” after every sentence. It does, then goes to sleep.", v: ["c3-talk-bus-f1aa26d3.mp4", "c3-talk-bus-poster-93b69543.jpg", "c3-talk-bus-9c1282aa.vtt"] },
];

const FINDINGS = [
  { t: "Set expectations", d: "Explain what will happen before it starts, and let Reachy already “know” it too." },
  { t: "More freedom", d: "Give Reachy more liberty in what it says and does, and let it pick up slang and cultural expressions." },
  { t: "Match the energy", d: "Mirror the person's tone and energy, even when someone is mean to it." },
  { t: "Latency", d: "Quick replies kept the conversation alive. Long pauses before complex answers broke it." },
  { t: "Off track", d: "Frustration when Reachy forgot, ignored people or went off track: a “mean robot.”" },
  { t: "Music", d: "Music interrupted the conversation, and Reachy couldn't make sense of it." },
  { t: "Why the sensor?", d: "Show that the robot feels your heart. If it spikes, Reachy could ask why that question made you nervous." },
  { t: "Wear it", d: "A wristband would feel more natural than a sensor on the table. And softer, more inviting colours in the room." },
];

const STATS = [
  { n: "2 / 2", t: "never forgot Reachy was a robot" },
  { n: "2 · 3", t: "“reacted to me” vs “followed a script,” out of 7" },
  { n: "5 · 7", t: "Reachy understood my language, out of 7" },
  { n: "6 · 7", t: "comfortable around robots after the session, out of 7" },
];

const CHARTS = [
  { k: "feel", h: "b3e111e5", c: "How they felt during the session" },
  { k: "persona", h: "d30760c9", c: "How each of Reachy's behaviours felt" },
  { k: "forget", h: "bd962689", c: "Did you forget Reachy was a robot?" },
  { k: "feltlike", h: "7d773199", c: "Reachy felt like..." },
  { k: "script", h: "9180881a", c: "Reacted to me, or followed a script" },
  { k: "words", h: "a67d519f", c: "Words versus movements" },
  { k: "language", h: "978a09e5", c: "Reachy understood my language" },
  { k: "heart", h: "ac32048b", c: "Did Reachy notice my heart rate change?" },
  { k: "waves", h: "30ce9877", c: "The colour and waves matched my feeling" },
  { k: "comfort", h: "a3815c8f", c: "Comfort around robots, after" },
  { k: "calm", h: "264f57e6", c: "Calm or excited, after" },
  { k: "again", h: "556f659d", c: "Would you talk to Reachy again?" },
];

const QUOTES = [
  { q: "Grumpy, ignoring, talkative.", c: "Reachy in three words" },
  { q: "Reachy answering the lack of human conversation made me laugh internally.", c: "The strongest moment" },
  { q: "Reachy 1 said that he is not Alice.", c: "The strongest moment" },
  { q: "Repeat to me that he is a robot.", c: "What I wouldn't want a robot to do" },
];

const PROPOSAL = {
  beat: ["Finger-worn wearable sensors", "Heartbeat as part of the interaction", "Reachy as a social facilitator", "The room as the experience"],
  dance: ["Reachy as an instructor", "Computer vision of the body", "VR", "Wizard-of-Oz performer"],
};

const REFLECTION: QAItem[] = [
  { q: "What did you create this week? What did you experiment with?", a: [
    "I built Emotional Reachy, a web app that works as the control room for Beat in Sync. From one interface we run Reachy's emotions and expressions, its personalities and voices, the heart-rate sensor connection and the projector setup. Until now each piece ran on its own; having them in one place let us test the full experience with real people for the first time.",
    "We also moved from technical work to experience design. The room is planned from above: two pulse panels, a third that shows both heartbeats together, projectors between them, and seats in the middle for people watching. The code was changed to show three pulse panels at once.",
  ] },
  { q: "What did you edit this week?", a: [
    "Most edits came from our user session with Santiago and Dylan on Tuesday, November 17:",
  ], list: [
    "Setting expectations: people need to know what will happen before they start, and Reachy should already “know” it too.",
    "Personality and tone: more freedom in what Reachy says and does, picking up slang and cultural expressions, and matching the user's energy, even when someone is mean to it.",
    "Latency: fast replies kept the conversation alive; long pauses before complex answers broke it.",
    "The sensors' purpose: show that the robot feels your heart. If your heartbeat spikes, Reachy could ask why the question made you nervous. A wristband would feel more natural.",
    "The environment: softer, more inviting colours.",
  ], after: "We're building the next version on top of these notes." },
  { q: "What went well, what went poorly?", a: [
    "What went well: we put the whole system in front of real users and got honest, specific feedback. When the first robot understood the conversation, it was genuinely fun.",
    "What went poorly happened on two levels. For the final showcase, I wanted VR glasses to “simulate” Reachy's reactions from the heartbeat data; Victoria saw that as too complex for the time we had, so we split our paths. In the sessions themselves, Reachy kept failing: it didn't answer, went off track or ignored people, came across as a “mean robot,” couldn't make sense of music, and forgot what users had just talked about.",
  ] },
  { q: "How did this week's reading direct your focus or inform your experiments?", a: [
    "Zadie Smith’s “Fail Better” describes a writer whose perfect novel shrinks to a shadow, and failure as choosing the safe cliché over what is true. That was our November 17 session: our fifteen scripted personalities were clichés of emotion, and Reachy forgot, ignored people and felt like a “mean robot,” scoring 2–3 out of 7 on reacting to us rather than to a script. David Foster Wallace’s “This Is Water” named what was missing: attention to the person in front of you.",
    "Annie Dillard’s “The Chase” gave me the courage to split: commitment is all or nothing, and you have to fling yourself at what you’re doing. Two half-committed visions would make a weaker piece than two full ones, so, as Smith urges in “Read Better,” I drew my own map: Victoria leads Beat in Sync, and I take Reachy into a VR dance game.",
  ] },
  { q: "How has this changed the trajectory of your project?", a: [
    "Since we split, Victoria will lead Beat in Sync and carry forward the heartbeat, the room and the emotional conversation with Reachy.",
    "I'm building a separate project: a VR dance game in which you rehearse choreography with Reachy as your dance companion (choreorobotics). It grows out of Reachoreo.",
  ] },
  { q: "How did you take risks this week?", a: [
    "The biggest risk was choosing to split and start a whole new project with only a few days left before the final performance.",
    "Staying on one shared idea would have been safer, but two half-committed visions would make a weaker piece than two fully committed ones.",
  ] },
  { q: "What changed between this week and last week?", a: [
    "Last week the project was sensors, two pulses, one picture, and a robot that reacts to your heartbeat. This week it became:",
  ], list: [
    "VR, with one Reachy as a dance partner.",
    "A new final performance, planned almost from zero.",
    "Beat in Sync continuing under Victoria's lead, focused on the room and the emotional conversation.",
  ] },
];

export const SECTIONS_3 = [
  { id: "c3-pivot", label: "The pivot" },
  { id: "c3-room", label: "The room" },
  { id: "c3-app", label: "Emotional Reachy" },
  { id: "c3-recruit", label: "Recruitment" },
  { id: "c3-test", label: "User testing" },
  { id: "c3-results", label: "Results" },
  { id: "c3-next", label: "Next" },
  { id: "c3-write-up", label: "Write-up" },
];

export const WEEK_3 = (
  <>
    {/* ── 01 The pivot ────────────────────────────────────────────────── */}
    <section id="c3-pivot" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={1} tone="light" label="Check-in 3 · 01" />
        <Head k="Week 9 · from technology to experience" t="Planning the room, then testing it with people">
          With the sensors and the robot working, this week was about the experience: how the room looks and feels,
          who comes in, and what happens when real people sit down with Reachy. Everything ran from one app.
        </Head>
        <div className="bs-shift bs-shift--light">
          <div><small>From</small><b>Scripts and data</b><span>Structured scripts, repeated dialogue, and problems with data visualization.</span></div>
          <span aria-hidden="true">→</span>
          <div className="is-now"><small>Toward</small><b>Emotional AI</b><span>Expression through embodiment, reduced latency in response, and dialogue flexibility.</span></div>
        </div>
        <Reveal>
          <figure className="bs-slide">
            <img src={f("c3-slide-913f4342.jpg")} alt="Week 9 update slide: a top-down room plan with three pulse panels, the app, testing photos, a ring sensor and next steps" loading="lazy" decoding="async" />
            <figcaption>Our week 9 slide. The room plan and mock-up are Victoria&apos;s.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>

    {/* ── 02 Environment design ───────────────────────────────────────── */}
    <section id="c3-room" className="bs-sec bs-sec--stage">
      <div className="bs-sec__inner">
        <PulseRule beats={2} color="var(--pulse)" label="02 · environment design" />
        <Head k="Environment design" t="The room, from above">
          Victoria&apos;s top-down plan: three panels of light, one for each heartbeat and one where they meet, with
          the projectors and the audience in the middle. Tap a number to read the plan.
        </Head>
        <Annotated src={f("c3-room-plan-dfd17546.jpg")} alt="Hand-drawn top-down room plan: pulse #1 and pulse #2 panels at the top, a combined pulse panel at the bottom, three projectors in the centre" notes={ROOM} />
        <ul className="bs-chips bs-chips--dark" aria-label="The atmosphere we are designing for">
          {ATMOSPHERE.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>

    {/* ── 03 The Emotional Reachy app ─────────────────────────────────── */}
    <section id="c3-app" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={3} color="var(--cyan)" label="03 · the control room" />
        <Head k="Integration · one interface for everything" t="Emotional Reachy">
          The web app we tested with. It sets up the room, designs each participant&apos;s session and runs the
          conversation live: Reachy wakes up when it feels a heartbeat, gets to know you in your language, teases,
          flirts and sulks through its personalities, then goes back to sleep.{" "}
          <a className="bs-link" href={ER_REPO} target="_blank" rel="noreferrer">See the code on GitHub ↗</a>
        </Head>
        <div className="bs-trio bs-gap">
          <Reveal><Clip sound src={f("c3-phone-sensor-80bb597d.mp4")} poster={f("c3-phone-sensor-poster-3456fa97.jpg")} label="A finger rests on the pulse sensor next to Reachy while the app checks it"
            caption={<><b>Pulse check.</b> A finger on the sensor while the app waits for a steady beat.</>} /></Reveal>
          <Reveal delay={100}><Clip sound src={f("c3-phone-motion-9b18a03f.mp4")} poster={f("c3-phone-motion-poster-fef6be9f.jpg")} label="Reachy runs through its range of motion next to the laptop"
            caption={<><b>Range of motion.</b> Reachy runs every head, body and antenna move on the list.</>} /></Reveal>
          <Reveal delay={200}><Clip sound src={f("c3-phone-face-3fc1c574.mp4")} poster={f("c3-phone-face-poster-845f43c3.jpg")} label="Close-up of Reachy's face as it looks around"
            caption={<><b>See &amp; follow.</b> Reachy finds a face and keeps it in view.</>} /></Reveal>
        </div>
        <h3 className="bs-h3">Try the app: click through it</h3>
        <p className="bs-p">Frames from a full walkthrough on 18 November, with the real robot and sensors. Switch pages with the tabs, scrub through each sequence, and tap the numbers.</p>
        <AppTour tabs={TOUR} prefix="ertour" url="localhost:7860" ratio="2 / 1" brand="Beating in Sync" note="real Reachy" />
        <h3 className="bs-h3">More of the interface</h3>
        <p className="bs-p">Tap any screen to see it full size, then use the arrows to flip through.</p>
        <div className="bs-appgrid"><PhotoGrid photos={APP_PHOTOS} landscape /></div>
      </div>
    </section>

    {/* ── 04 Recruitment ──────────────────────────────────────────────── */}
    <section id="c3-recruit" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={4} tone="light" label="04 · recruitment" />
        <Head k="Recruitment" t="Finding people, and their languages">
          Reachy greets you in your language, so we recruited for languages as much as for people. A sign-up form went
          around campus, and a shared sheet tracked who could speak what.
        </Head>
        <div className="bs-recruit">
          <Reveal className="bs-recruit__form">
            <figure className="bs-slide">
              <img src={f("c3-recruit-form-e2cf3dd6.jpg")} alt="The sign-up form, Interact with Reachy!: a user testing session at the Stanford Robotics Center with a short session, a 2 to 3 minute interview and a questionnaire" loading="lazy" decoding="async" />
              <figcaption>The sign-up form: a short session with Reachy, a 2–3 minute interview and a questionnaire.</figcaption>
            </figure>
          </Reveal>
          <div className="bs-recruit__side">
            <ul className="bs-stats bs-stats--light">
              <li><b>37</b><span>languages on our list</span></li>
              <li><b>35</b><span>speakers found for them</span></li>
              <li><b>5</b><span>sign-ups for a session, 12–20 November</span></li>
            </ul>
            <p className="bs-p bs-small">
              Every sign-up spoke Spanish; one also French, two Portuguese. They brought music (guitar, piano, singing),
              dance and running, and most were free on weekends. Names and emails stay private.
            </p>
          </div>
        </div>
        <h3 className="bs-h3">The language board</h3>
        <p className="bs-p">How many speakers we found for each language. The empty ones we were still looking for.</p>
        <div className="bs-langs">
          {LANGS.map((g, i) => (
            <Reveal key={g.g} className="bs-langs__g" delay={i * 60}>
              <b style={{ "--c": g.c } as CSSProperties}>{g.g}</b>
              <ul>
                {g.l.map(([n, c]) => (
                  <li key={n} className={c ? "" : "is-open"}><span>{n}</span><i aria-label={c ? `${c} found` : "still looking"}>{c ? "●".repeat(c) : "○"}</i></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* ── 05 User testing ─────────────────────────────────────────────── */}
    <section id="c3-test" className="bs-sec bs-sec--stage">
      <div className="bs-sec__inner">
        <PulseRule beats={5} color="var(--violet)" label="05 · pre-performance testing" />
        <Head k="User testing · Tuesday 17 November" t="Santiago and Dylan meet Reachy">
          Our first session with participants, at the Stanford Robotics Center: first the two of them together with
          Reachy, then one at a time, close up with the laptop and the sensor. Ten minutes of real conversation, funny,
          awkward and revealing about what Reachy can and can&apos;t do.
        </Head>
        <h3 className="bs-h3 bs-h3--first">The conversations, with subtitles</h3>
        <p className="bs-p">Nine moments from the session, in order, with sound on. The subtitles show who is speaking: Reachy, or one of our guests.</p>
        <div className="bs-talks">
          {TALKS.map((x, i) => (
            <Reveal key={x.k} className={i === 2 ? "is-wide" : ""} delay={(i % 2) * 100}>
              <Clip sound natural src={f(x.v[0])} poster={f(x.v[1])} captions={f(x.v[2])}
                label={`User testing, ${x.t}: a guest talks with Reachy`}
                caption={<><b>{String(i + 1).padStart(2, "0")} · {x.t}{/[?.”]$/.test(x.t) ? "" : "."}</b> {x.d}</>} />
            </Reveal>
          ))}
        </div>
        <h3 className="bs-h3">What we heard</h3>
        <ul className="bs-feat bs-feat--find">
          {FINDINGS.map((x, i) => (
            <Reveal as="li" key={x.t} delay={i * 50}><b>{x.t}</b><span>{x.d}</span></Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* ── 06 Results ──────────────────────────────────────────────────── */}
    <section id="c3-results" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={6} tone="light" label="06 · the questionnaire" />
        <Head k="Results · after the session" t="What the questionnaire said">
          Both participants filled out our questionnaire after their session. Two answers are not a study, but they
          pointed the same way as the conversation: Reachy felt scripted, and the heartbeat wasn&apos;t yet part of it.
        </Head>
        <ul className="bs-stats bs-stats--light bs-stats--4">
          {STATS.map((s) => <li key={s.t}><b>{s.n}</b><span>{s.t}</span></li>)}
        </ul>
        <ul className="bs-quotes">
          {QUOTES.map((x, i) => (
            <Reveal as="li" key={x.q} delay={i * 80}><blockquote><p>&ldquo;{x.q}&rdquo;</p><cite>{x.c}</cite></blockquote></Reveal>
          ))}
        </ul>
        <h3 className="bs-h3">Every chart</h3>
        <ul className="bs-charts">
          {CHARTS.map((x) => (
            <li key={x.k}>
              <a href={f(`c3-form-${x.k}-${x.h}.jpg`)} target="_blank" rel="noreferrer">
                <img src={f(`c3-form-${x.k}-${x.h}.jpg`)} alt={`Questionnaire chart: ${x.c}`} loading="lazy" decoding="async" />
              </a>
              <span>{x.c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* ── 07 Next ─────────────────────────────────────────────────────── */}
    <section id="c3-next" className="bs-sec bs-sec--ink">
      <div className="bs-sec__inner">
        <PulseRule beats={7} color="var(--mint)" label="07 · next steps" />
        <Head k="Next steps" t="A sensor you wear, and two paths">
          The sessions made the case for a wearable: a ring that keeps the sensor steady on the person while they move.
          They also made us choose what each of us will build for the final performance.
        </Head>
        <div className="bs-ring">
          <Reveal className="bs-ring__img">
            <img src={f("c3-ring-3d14d26d.jpg")} alt="A pulse sensor wrapped around a finger like a ring" loading="lazy" decoding="async" />
          </Reveal>
          <Reveal className="bs-ring__copy" delay={100}>
            <b>CAD an encasing</b>
            <ol>
              <li>Hide the electronics.</li>
              <li>Keep the sensor stable while it&apos;s on the person.</li>
            </ol>
          </Reveal>
        </div>
        <h3 className="bs-h3">Where the original proposal went</h3>
        <p className="bs-p">Our first proposal, Reachy as an embodied social activity coach, held both of our ideas. This week they split into two projects.</p>
        <div className="bs-paths">
          <Reveal className="bs-paths__col">
            <small>Beat in Sync · led by Victoria</small>
            <b>The room and the conversation</b>
            <ul>{PROPOSAL.beat.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
          <Reveal className="bs-paths__col is-mine" delay={120}>
            <small>A new project · mine</small>
            <b>Dancing with Reachy in VR</b>
            <ul>{PROPOSAL.dance.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
        </div>
        <div className="bs-shift">
          <div><small>Last week</small><b>A robot that reacts</b><span>Sensors, two pulses, one picture.</span></div>
          <span aria-hidden="true">→</span>
          <div className="is-now"><small>This week</small><b>Two paths</b><span>The room and conversation carry on; I take Reachy into VR, as a dance partner.</span></div>
        </div>
      </div>
    </section>

    {/* ── 08 Write-up ─────────────────────────────────────────────────── */}
    <section id="c3-write-up" className="bs-sec bs-sec--paper">
      <div className="bs-sec__inner">
        <PulseRule beats={8} tone="light" label="08 · reflection" />
        <Head k="Write-up" t="Check-in 3 reflection">My individual written assignment for this check-in.</Head>
        <QA items={REFLECTION} />
      </div>
    </section>
  </>
);

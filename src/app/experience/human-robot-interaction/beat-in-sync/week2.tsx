import type { CSSProperties } from "react";
import { LoopVideo } from "@/components/CaseStudy";
import AppTour, { type TourTab } from "./AppTour";
import PhotoGrid, { type Photo } from "./PhotoGrid";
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
    frames: [
      { src: f("app-create-7c82ede4.jpg"), label: "Song and beat", alt: "Make a dance page with a song loaded: Biper y sus Amigos, Tori El Robot", spots: [{ x: 40, y: 12, t: "The song: Biper y sus Amigos, Tori El Robot." }, { x: 30, y: 40, t: "The beat, found from the audio, with tempo controls." }] },
      { src: f("app-create-teach-39c29aa8.jpg"), label: "Learn and teach", alt: "Make a dance page: learn moves from a dance video, then teach both Reachys", spots: [
        { x: 30, y: 30, t: "Drop in a dance video: the page finds where it sits in the song and turns the dancer's body into moves." },
        { x: 12, y: 79, t: "Save & teach both robots: they switch to the new dance when no run is playing." },
      ] },
    ],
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
    d: "The same dance in a 3D kitchen: a coach dances your part in the middle, both Reachy Minis move on the counter, and a lane shows the moves coming up. Walk around it, practise one phrase at half speed, turn your camera on to be scored, and on a Quest step inside it in VR or AR.",
    frames: [
      { src: f("app-vr-t4-b52c727c.jpg"), label: "2. A flicker", alt: "3D rehearsal at the start of Encendido: the coach frozen with its hood up between two sleeping Reachy Minis", spots: [
        { x: 3, y: 7, t: "The count, 1 to 8, big enough to read from across the room." },
        { x: 94, y: 5, t: "The phrase you are in, and which part of the story." },
        { x: 14, y: 71, t: "What to do now, in plain words: \u201cFrozen. Head glitch on count 6.\u201d" },
        { x: 14, y: 80, t: "The moves lane: the next poses slide toward NOW, like a rhythm game." },
        { x: 95, y: 87, t: "On a Quest: AR puts the coach and robots in your real room." },
        { x: 3, y: 92, t: "VR: the whole virtual kitchen, for a cleared space." },
      ] },
      { src: f("app-vr-t22-f81bdee5.jpg"), label: "6. Reboot", alt: "3D rehearsal: the coach reboots one limb at a time while the Reachys wake up", spots: [
        { x: 33, y: 34, t: "Reachy 1 and Reachy 2, moved in the robot's own units, the same commands the real ones get." },
        { x: 45, y: 71, t: "Boot ticks: head 1, right arm out 3, forearm 4..." },
      ] },
      { src: f("app-vr-t38-59fd5099.jpg"), label: "10. Chicken peck", alt: "3D rehearsal: the coach does the funky chicken under the lit kitchen lamp" },
      { src: f("app-vr-t52-767894cb.jpg"), label: "14. Running man turn", alt: "3D rehearsal: the coach does a running man while turning" },
      { src: f("app-vr-t68-9ac61090.jpg"), label: "18. Everybody", alt: "3D rehearsal near the end: the coach and both Reachys at full power" },
      { src: f("app-vr-orbit-side-4a4265ed.jpg"), label: "Walk around it", alt: "3D rehearsal seen from the side: the coach, the counter and both Reachy Minis", spots: [
        { x: 50, y: 40, t: "Drag to walk around the kitchen, scroll to zoom. Reset view brings back the audience's seat." },
        { x: 8, y: 92, t: "Reset view." },
      ] },
      { src: f("app-vr-orbit-top-39bba48f.jpg"), label: "From above", alt: "3D rehearsal seen from above the counter" },
      { src: f("app-vr-close-0d9e5b5b.jpg"), label: "Up close", alt: "3D rehearsal zoomed in on the coach and both Reachy Minis" },
      { src: f("app-vr-nomirror-aea5d5ed.jpg"), label: "Mirror off", alt: "3D rehearsal with mirroring turned off", spots: [
        { x: 56, y: 87, t: "Mirror: on, the coach moves like your reflection; off, like a dancer facing the same way as you." },
        { x: 62, y: 87, t: "Moves lane on or off." },
      ] },
      { src: f("app-vr-practice-ac27acc7.jpg"), label: "Practise a phrase", alt: "3D rehearsal set to practise phrases 10 to 12 on loop at 50% speed", spots: [
        { x: 30, y: 87, t: "Practise any range of phrases, here 10. Chicken peck to 12. Spin." },
        { x: 46, y: 87, t: "Loop it." },
        { x: 51, y: 87, t: "Slow it to 75% or 50%. The music keeps its pitch." },
        { x: 9, y: 87, t: "Again: counts you in and starts the range over." },
      ] },
      { src: f("app-vr-camera-2-b05f30f4.jpg"), label: "Camera on: your ghost", alt: "3D rehearsal with the webcam on: my tracked body as a see-through ghost over the coach", spots: [
        { x: 71, y: 87, t: "Camera on: your webcam scores every move." },
        { x: 50, y: 42, t: "Your ghost: your tracked body, see-through over the coach, so you see where you're off." },
        { x: 79, y: 87, t: "Calibrate: stand where you'll dance, arms relaxed." },
      ] },
      { src: f("app-vr-scored-d65d250e.jpg"), label: "Scored live", alt: "3D rehearsal with the camera on: a GOOD rating under the coach and the star score in the corner", spots: [
        { x: 92, y: 12, t: "Stars and points for the run, out of five." },
        { x: 50, y: 70, t: "A rating on every move: PERFECT, SUPER, GOOD, or a miss." },
      ] },
      { src: f("app-vr-taptest-6bfa4644.jpg"), label: "Tap to sync", alt: "The tap-to-the-beat dialog lining up the page with what you hear", spots: [
        { x: 50, y: 45, t: "Tap along to 16 clicks: the page measures your speakers' delay and lines the dance up with what you hear." },
      ] },
      { src: f("app-vr-compare-09e49e10.jpg"), label: "3D beside 2D", alt: "3D rehearsal with the 2D Encendido preview beside it, the same frame", spots: [
        { x: 75, y: 45, t: "The 2D preview, the reference every robot move is tested against, beside the 3D kitchen at the same moment." },
      ] },
    ],
  },
];

/* The 3D / VR mode, told in the order you'd use it: watch the dance, look around, practise, get scored, check it. */
type Stage = { n: string; t: string; d: string; points: string[]; clip?: { src: string; poster: string; label: string; cap: string }; stills: Photo[] };
const VR_STAGES: Stage[] = [
  {
    n: "4.1", t: "Watch the dance in 3D",
    d: "A coach dances your part in a kitchen while both Reachy Minis move on the counter, with the same commands the real robots get. A moves lane underneath shows what's coming.",
    points: ["Moves lane: upcoming poses slide toward NOW", "The count and the phrase, always on screen"],
    clip: { src: f("c2-vr3d-play-98ad6596.mp4"), poster: f("c2-vr3d-play-poster-d658127a.jpg"), label: "Reachoreo's 3D mode playing the end of Encendido: the coach and both Reachy Minis dancing in the kitchen", cap: "The last phrases of Encendido, at full power." },
    stills: [
      { src: f("app-vr-t4-b52c727c.jpg"), alt: "3D mode at the start of Encendido: the coach frozen with its hood up between two sleeping Reachy Minis", caption: "2. A flicker" },
      { src: f("app-vr-t22-f81bdee5.jpg"), alt: "3D mode: the coach reboots one limb at a time while the Reachys wake up", caption: "6. Reboot" },
      { src: f("app-vr-t38-59fd5099.jpg"), alt: "3D mode: the coach does the funky chicken under the kitchen lamp", caption: "10. Chicken peck" },
      { src: f("app-vr-t52-767894cb.jpg"), alt: "3D mode: the coach does a running man while turning", caption: "14. Running man turn" },
      { src: f("app-vr-t68-9ac61090.jpg"), alt: "3D mode near the end: the coach and both Reachys at full power", caption: "18. Everybody" },
    ],
  },
  {
    n: "4.2", t: "Walk around it",
    d: "Drag to orbit the kitchen and scroll to zoom, while the dance keeps playing. Reset view brings back the audience's seat.",
    points: ["Orbit and zoom", "Reset to the audience seat"],
    clip: { src: f("c2-vr3d-orbit-b49a0c58.mp4"), poster: f("c2-vr3d-orbit-poster-8f971ef0.jpg"), label: "Orbiting the 3D kitchen while the dance plays", cap: "Orbiting while it plays." },
    stills: [
      { src: f("app-vr-orbit-side-4a4265ed.jpg"), alt: "3D mode from the side of the counter", caption: "From the side" },
      { src: f("app-vr-orbit-top-39bba48f.jpg"), alt: "3D mode from above the counter", caption: "From above" },
      { src: f("app-vr-close-0d9e5b5b.jpg"), alt: "3D mode zoomed in on the coach and both Reachy Minis", caption: "Up close" },
    ],
  },
  {
    n: "4.3", t: "Practise a phrase",
    d: "Pick any range of phrases, loop it and slow it down; the music keeps its pitch. Turn the mirror on or off, and tap along once so the dance lines up with your speakers.",
    points: ["Any range, on loop, at 100, 75 or 50%", "Mirror on or off", "Tap to sync with your speakers' delay"],
    stills: [
      { src: f("app-vr-practice-ac27acc7.jpg"), alt: "3D mode set to practise phrases 10 to 12 on loop at 50% speed", caption: "Phrases 10–12, looped, 50%" },
      { src: f("app-vr-nomirror-aea5d5ed.jpg"), alt: "3D mode with mirroring turned off", caption: "Mirror off" },
      { src: f("app-vr-taptest-6bfa4644.jpg"), alt: "The tap-to-the-beat dialog lining up the page with what you hear", caption: "Tap to sync" },
    ],
  },
  {
    n: "4.4", t: "Get scored by your camera",
    d: "Turn the webcam on and calibrate: your tracked body appears as a see-through ghost over the coach, and every move is rated as you dance.",
    points: ["Calibrate to your size", "Your ghost over the coach", "PERFECT, SUPER, GOOD or a miss, plus stars"],
    clip: { src: f("c2-vr3d-ghost-0c84b780.mp4"), poster: f("c2-vr3d-ghost-poster-f42d0752.jpg"), label: "Camera on: my tracked ghost over the coach, scored live with stars and ratings", cap: "My ghost over the coach, scored live." },
    stills: [
      { src: f("app-vr-camera-2-b05f30f4.jpg"), alt: "3D mode with the webcam on: my tracked body as a see-through ghost over the coach", caption: "Camera on: your ghost" },
      { src: f("app-vr-scored-d65d250e.jpg"), alt: "3D mode with the camera on: a GOOD rating and the star score", caption: "Scored live" },
    ],
  },
  {
    n: "4.5", t: "Check it against the 2D",
    d: "Every robot move is tested against the 2D preview. Side by side, both play the same frame, so any drift shows up right away.",
    points: ["3D and 2D at the same moment"],
    clip: { src: f("c2-vr3d-compare-a382f43e.mp4"), poster: f("c2-vr3d-compare-poster-53da9a3f.jpg"), label: "The 3D kitchen beside the 2D Encendido preview, playing the same moment", cap: "3D beside 2D, frame by frame." },
    stills: [],
  },
  {
    n: "4.6", t: "Step inside, on a Quest",
    d: "On a Meta Quest the same page opens in AR, with the coach and robots in your real room, or in VR, inside the whole kitchen.",
    points: ["AR: the robots in your room", "VR: the whole kitchen, for a cleared space"],
    stills: [],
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
    "Jad Abumrad’s “Gut Wrench” says change can’t be planned, only recognized. When Reachoreo’s first dances looked mechanical because the song’s rhythm lived in hips and feet Reachy doesn’t have, I took it as my arrow and moved the rhythm into head tilts, torso turns and antenna timing. His line “why EXPLAIN a dolphin to you when I can EMBODY a dolphin’s point of view?” became my VR teleoperation test: a person inhabiting Reachy instead of scripting it.",
    "Jaron Lanier’s “Mindless Thought Experiments” warns that people bend themselves to make software seem smart, and asks us to put human responsibility before machine capability. I saw the first in participants holding their fingers perfectly still on the sensors, which is why I proposed a wearable. The second is why I put a visible human performer behind Reachy, and why authenticity and latency became my open questions.",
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

/** A video clip. `sound` clips play with their audio and controls; `captions` adds English subtitles (WebVTT), shown
 *  by default. Clips without `sound` are silent recordings (screen and browser captures) and loop. */
export function Clip({ src, poster, label, caption, sound = false, tall = false, natural = false, captions }: {
  src: string; poster: string; label: string; caption: React.ReactNode; sound?: boolean; tall?: boolean; natural?: boolean; captions?: string;
}) {
  return (
    <figure className={`bs-clip ${tall ? "is-tall" : ""} ${natural ? "is-natural" : ""}`}>
      <div className="bs-clip__media">
        {sound
          ? <video className="cs-video" src={src} poster={poster} controls preload="none" playsInline aria-label={label}>
              {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
            </video>
          : <LoopVideo src={src} poster={poster} label={label} />}
        <span className="bs-clip__tag">{sound ? (captions ? "▶ sound · subtitles" : "▶ with sound") : "loop · no sound recorded"}</span>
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
          <Reveal delay={120}><Clip sound src={`${M}/c2-headcams-d97e88d5.mp4`} poster={`${M}/c2-headcams-poster-3f40bf26.jpg`} label="Both Reachys' head cameras side by side, looking around the room as they dance"
            caption={<><b>What the robots see.</b> Both head cameras, side by side, while they dance.</>} /></Reveal>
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
          <Reveal><Clip sound src={`${M}/c2-biper-run-16845fe4.mp4`} poster={`${M}/c2-biper-run-poster-f86da099.jpg`} label="Split-screen recording of the Biper y sus Amigos dance with both robots"
            caption={<><b>The full run.</b> A new choreography, generated from the song and taught to both robots.</>} /></Reveal>
          <Reveal delay={120}><Clip sound src={`${M}/c2-biper-room-423e4e8a.mp4`} poster={`${M}/c2-biper-room-poster-da227036.jpg`} label="Room camera: me dancing Biper y sus Amigos between the two robots"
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
          Two directions at once: rehearsing the dance in 3D and in a headset, and a person in another room embodying
          Reachy live. The second is the riskiest idea of the week.
        </Head>
        <h3 className="bs-h3 bs-h3--first">Reachoreo&apos;s 3D / VR mode, step by step</h3>
        <p className="bs-p">
          The web app has a 3D rehearsal room built with WebXR. Here it is in the order you&apos;d use it, from watching
          the dance to dancing it in a headset. Everything below is the app itself, running in the browser. Tap a
          picture to see it full size.
        </p>
        <ol className="bs-stages">
          {VR_STAGES.map((st) => (
            <li key={st.n} className="bs-stage">
              <Reveal className="bs-stage__text">
                <span className="bs-stage__n">{st.n}</span>
                <h4>{st.t}</h4>
                <p>{st.d}</p>
                <ul>{st.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </Reveal>
              <Reveal className="bs-stage__media" delay={100}>
                {st.clip && <Clip src={st.clip.src} poster={st.clip.poster} label={st.clip.label} caption={st.clip.cap} />}
                {st.stills.length > 0 && (
                  <div className={`bs-stage__stills is-${st.stills.length}`}><PhotoGrid photos={st.stills} landscape /></div>
                )}
                {!st.clip && st.stills.length === 0 && (
                  <a className="bs-stage__cta" href="#tour-rehearse">See the AR and VR buttons in the app tour ↑</a>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="bs-cta">
          <a className="bs-btn bs-btn--solid" href="#tour-rehearse">Explore every control in the app tour ↑</a>
        </p>

        <h3 className="bs-h3">Beyond the browser: a Unity prototype and live teleoperation</h3>
        <div className="bs-vr">
          <Reveal className="bs-vr__main">
            <Clip src={`${M}/c2-vr-freestyle-e816ac1c.mp4`} poster={`${M}/c2-vr-freestyle-poster-671361a2.jpg`} sound label="A Unity VR prototype: freestyle with two virtual Reachys"
              caption={<><b>A Unity prototype.</b> Freestyle with two Reachys in a headset, judged on movement, variety, size and beat.</>} />
          </Reveal>
          <Reveal className="bs-vr__side" delay={120}>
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

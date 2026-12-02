import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, Section, SectionNav } from "@/components/CaseStudy";
import SoundtrackSwitcher, { type Track } from "./SoundtrackSwitcher";
import FilmPlayer, { type Chapter } from "./FilmPlayer";
import FootageExplorer, { type FootageItem } from "./FootageExplorer";

/* Following or Chasing? — Gita case study.
 * Footage: 7 phone clips recorded Oct 6 2026, 8:28–9:16 PM (VID_20261006_*), reviewed frame by frame,
 * plus 3 Zoom-recorded floor-camera takes (GMT20261007-*: A tables, B lounge, C hallway), cut by scratchpad/newgita/build-new*.sh.
 * The comparison uses one picture-locked shot (VID_20261006_211559, 1:50.0–2:07.5) with four soundtracks.
 * Music and sound design are original, synthesized for this page (scratchpad/gita/score.py); no samples.
 * The final film (3:56) was edited in DaVinci Resolve; showcase-*.mp4 is its 720p web encode, chapters from its edit plan. */

export const metadata: Metadata = {
  title: "Following or Chasing? — Mathias Becerra",
  description: "Gita, a robot that follows one person, filmed in the Stanford Robotics Center. A 4-minute film, a soundtrack switch that turns a companion into a pursuer, every clip from the shoot, and what I learned about why it stops.",
};

const M = "/case-studies/gita";
const GITA = "#D4E43A"; // Gita's chartreuse shell

const SECTIONS = [
  { id: "film", label: "The film" },
  { id: "try", label: "Try it" },
  { id: "context", label: "Context" },
  { id: "experiment", label: "Experiment" },
  { id: "footage", label: "All footage" },
  { id: "findings", label: "Why it stops" },
  { id: "bloopers", label: "Bloopers" },
  { id: "log", label: "Log" },
  { id: "reflection", label: "Reflection" },
];

/* Chapter starts in the final film (seconds), from its edit plan. */
const CHAPTERS: Chapter[] = [
  { t: 0, label: "Cold open" },
  { t: 14, label: "The robot and my questions" },
  { t: 36.9, label: "Filming it" },
  { t: 75.9, label: "The experiment" },
  { t: 89.8, label: "Live demo", note: "The soundtrack switch on this page" },
  { t: 113.5, label: "Same frame, different intent" },
  { t: 129.4, label: "Limits" },
  { t: 161.3, label: "Obstacles", note: "Tables, armchairs and stops" },
  { t: 189.2, label: "Short film and outtakes" },
  { t: 206.3, label: "Reflection and sound cues" },
  { t: 223.8, label: "Close" },
];

/* Sound captions for the locked clip (seconds into the 17.5 s clip). */
const TRACKS: Track[] = [
  {
    id: "original", label: "Original audio", mood: "The room as I recorded it", color: "var(--cream)",
    src: `${M}/cmp-original-fcd0dd2e.m4a`, cut: `${M}/cmp-cut-original-1b8de62a.mp4`,
    cues: [
      { start: 0, end: 6, text: "[Building hum. Distant footsteps]" },
      { start: 6, end: 13, text: "[Footsteps getting closer]" },
      { start: 13, end: 17.5, text: "[Loud footsteps right by the camera, then they stop]" },
    ],
  },
  {
    id: "companion", label: "Companion", mood: "Warm, patient, walking together", color: GITA,
    src: `${M}/cmp-companion-26fb6684.m4a`, cut: `${M}/cmp-cut-companion-0e017a6e.mp4`,
    cues: [
      { start: 0, end: 6.4, text: "[Soft F-major pad, low plucked notes]" },
      { start: 6.4, end: 16, text: "[The melody climbs an octave; a light shaker joins]" },
      { start: 16, end: 17.5, text: "[A bell chord as Gita arrives]" },
    ],
  },
  {
    id: "comedy", label: "Comedy", mood: "Persistent, a little clumsy, endearing", color: "#F472B6",
    src: `${M}/cmp-comedy-ed499b01.m4a`, cut: `${M}/cmp-cut-comedy-1d59ae35.mp4`,
    cues: [
      { start: 0.8, end: 8.6, text: "[Bouncy pizzicato bass, woodblock]" },
      { start: 8.6, end: 9, text: "[Boing! as Gita drifts]" },
      { start: 10.4, end: 10.8, text: "[Boing (down)]" },
      { start: 12.2, end: 12.6, text: "[Boing (up)]" },
      { start: 15.55, end: 16, text: "[Music stops]" },
      { start: 16, end: 16.9, text: "[Ta-da!]" },
      { start: 16.95, end: 17.5, text: "[Slide whistle]" },
    ],
  },
  {
    id: "horror", label: "Horror", mood: "Something that keeps closing in", color: "var(--bauhaus-red)",
    src: `${M}/cmp-horror-746bc4b3.m4a`, cut: `${M}/cmp-cut-horror-65043046.mp4`,
    cues: [
      { start: 0, end: 3.5, text: "[A low drone swells]" },
      { start: 3.5, end: 8, text: "[A slow heartbeat]" },
      { start: 8, end: 15.45, text: "[Heartbeat quickening; a high dissonant cluster rising]" },
      { start: 15.45, end: 16, text: "[Silence. Only footsteps]" },
      { start: 16, end: 17.5, text: "[A deep, low hit]" },
    ],
  },
];

const SOUND_CHOICES = [
  { k: "Register", o: "Low building hum", c: "Mid–high: pad around middle C, melody up to C6", f: "Mid: pizzicato bass with high answers", h: "Very low (D1 drone, sub hits) under a thin high cluster" },
  { k: "Rhythm", o: "My footsteps, uneven", c: "100 bpm, matched to my stride", f: "120 bpm oom-pah, a beat faster than me", h: "A heartbeat that speeds from 56 to 96 bpm" },
  { k: "Instruments", o: "None", c: "Soft pad, plucked string, shaker, bell", f: "Pizzicato, woodblock, slide whistle", h: "Drone, sub thumps, tremolo sine cluster" },
  { k: "Silence", o: "Mostly quiet", c: "None; it's continuous", f: "One beat of silence before the stop", h: "A held half-second before Gita stops" },
  { k: "Natural sound", o: "All of it", c: "Footsteps kept low under the music", f: "Footsteps kept low", h: "Footsteps boosted and reverberant" },
];

/* Every clip from the shoot. Phone takes are portrait; the Zoom floor-camera recordings (A, B, C) are landscape. */
const FOOTAGE: FootageItem[] = [
  // Following me
  { v: "e-pairing-a8e4bfc9", p: "e-pairing-poster-90947aa1", src: "211559 · 0:00–0:13", sound: true, cats: ["following"],
    title: "Setting off", cap: "I lift Gita and set it down; it turns and falls in behind me. Every take starts like this." },
  { v: "e-start-3c1f027f", p: "e-start-poster-19e18d24", src: "210925 · 0:00–0:09", sound: true, cats: ["following"],
    title: "Walking off together", cap: "Down a long corridor, Gita settles about a step behind me." },
  { v: "e-night-c6770c95", p: "e-night-poster-11936fd6", src: "202819 · 0:00–0:15", sound: true, wide: true, cats: ["following"],
    title: "Keeping its distance, until I stop", cap: "A steady gap down the night hallway; it closes to arm's length when I slow at 0:12." },
  { v: "n-hall-ea6f8d47", p: "n-hall-poster-fd447490", src: "Recording C · 0:38–0:56", sound: true, wide: true, cats: ["following"],
    title: "In the clear, a shadow", cap: "An empty hallway: Gita holds a step behind me all the way down." },
  { v: "b-lefttables-608fda5a", p: "b-lefttables-poster-b8af376d", src: "Recording A · 1:44–2:03", wide: true, cats: ["following", "obstacles"],
    title: "Behind the tables and back", cap: "It follows me behind the table row toward the back counter, out of frame, and catches up as I come back." },
  { v: "e-loop-05ca4bdb", p: "e-loop-poster-0161a829", src: "210645 · 0:02–0:48", sound: true, cats: ["following"],
    title: "Two laps, from Gita's side", cap: "A phone on top of Gita: the painted-sky panel passes overhead twice as it circles after me." },
  { v: "o-close-7125d0e9", p: "o-close-poster-c6e4ba3f", src: "203005 · 0:00–0:09", sound: true, cats: ["following", "bloopers"],
    title: "The world's most attentive suitcase", cap: "Nine seconds of Gita following close on the carpet. Nothing happens; it just keeps being there." },
  // Obstacles
  { v: "n-tables-c8b191e3", p: "n-tables-poster-a6bc9a6c", src: "Recording A · 0:37–0:53", sound: true, wide: true, cats: ["obstacles"],
    title: "Threading the table bases", cap: "It goes through the same gaps between the pedestal bases that I walked through, a step or two behind." },
  { v: "n-pivot-f965f5e3", p: "n-pivot-poster-422debaa", src: "Recording A · 0:57–1:06", sound: true, wide: true, cats: ["obstacles"],
    title: "Turning before it moves", cap: "When I double back around a table, it spins in place until it faces me, then rolls." },
  { v: "n-laps-5dd0628c", p: "n-laps-poster-23dc4426", src: "Recording B · 0:19–0:50", speed: "2×", wide: true, cats: ["obstacles"],
    title: "Laps around the coffee table", cap: "Lap after lap, through the gaps between the armchairs, without stopping." },
  { v: "e-kitchen-dc923050", p: "e-kitchen-poster-5ddde504", src: "203110 · 0:00–0:34", sound: true, cats: ["obstacles"],
    title: "The kitchen", cap: "Past a glass wall, cabinets and black stool legs, looking down at Gita. It keeps turning with me." },
  { v: "e-kitchen-slow-912b83a5", p: "e-kitchen-slow-poster-02f07d54", src: "203110 · 0:14–0:24", speed: "½×", sound: true, cats: ["obstacles"],
    title: "The kitchen legs, slowed down", cap: "Half speed through the stretch where table and stool legs come between us. No visible stop." },
  // Stops & mistakes
  { v: "n-holds-dbb22619", p: "n-holds-poster-838f3f8d", src: "Recording B · 0:52–1:32", speed: "4×", wide: true, cats: ["stops", "obstacles"],
    title: "Holding its ground", cap: "I go behind the armchairs and move two of them. Gita stays put for about half a minute, then follows when I pass it." },
  { v: "b-lostchairs-f6e9ecb2", p: "b-lostchairs-poster-37fe345e", src: "Recording B · 2:14–2:46", speed: "2×", wide: true, cats: ["stops", "obstacles"],
    title: "Where did it go?", cap: "I weave through the armchairs and Gita drops out of frame until 2:41, when it turns up by the coffee table. The camera can't tell me if it was stuck." },
  { v: "b-wontbudge-0652b5cc", p: "b-wontbudge-poster-848d9c8e", src: "Recording A · 2:06–2:21", wide: true, cats: ["stops", "bloopers"],
    title: "It won't budge", cap: "Gita has stopped at my feet. I bend over it again and again; it stays where it is." },
  { v: "n-repair-3387b95d", p: "n-repair-poster-93480ad1", src: "Recording B · 3:28–3:46", sound: true, wide: true, cats: ["stops"],
    title: "Starting it again", cap: "Stopped beside me, I press the top of its shell (green light) and it follows me around the table again." },
  { v: "e-alone-76160a21", p: "e-alone-poster-4b6a565f", src: "210925 · 0:40–0:59", sound: true, cats: ["stops"],
    title: "Coming back alone", cap: "Gita followed me out of frame. I walk back and it never reappears. Lost, waiting or done? The footage can't say." },
  // Bloopers
  { v: "b-bridge-060f9401", p: "b-bridge-poster-23c5ba47", src: "Recording A · 0:05–0:24", wide: true, cats: ["bloopers"],
    title: "Live from the Golden Gate Bridge", cap: "Zoom's virtual background was still on while I set up the floor camera. The real atrium arrives at the very end." },
  { v: "b-tailgate-ae623d89", p: "b-tailgate-poster-7766c9c4", src: "Recording B · 4:15–4:36", wide: true, cats: ["bloopers"],
    title: "Tailgating the camera", cap: "It follows me right up to the phone on the floor and parks inches from the lens." },
  { v: "o-peek-dd252ab4", p: "o-peek-poster-e9cfb6f1", src: "210645 · 0:00–0:07", sound: true, cats: ["bloopers"],
    title: "Checking on the passenger", cap: "I lean over Gita to see if the phone on top is recording. From Gita's side, I'm a face hovering over a ceiling." },
  { v: "o-grab-b53fd0b5", p: "o-grab-poster-88681e92", src: "203110 · 0:28–0:34", sound: true, cats: ["bloopers"],
    title: "Too close to film", cap: "Gita has caught up to my shoes, so the only way to stop recording is to reach down past it." },
  { v: "o-loom-ec6c5ffc", p: "o-loom-poster-1e24701a", src: "211559 · 2:04–2:10", sound: true, cats: ["bloopers"],
    title: "Retrieving the camera", cap: "Gita parks politely by my feet while I fold myself in half to pick up the floor camera." },
  { v: "b-thumbs-d689aca2", p: "b-thumbs-poster-a2a44f53", src: "Recording C · 2:01–2:13", wide: true, cats: ["bloopers"],
    title: "Thumbs up to nobody", cap: "End of the hallway run: a thumbs-up to a phone lying on the floor." },
  // Whole takes
  { v: "t-tables-0f87133f", p: "t-tables-poster-f017511f", src: "Recording A · 0:30–2:38", speed: "6×", wide: true, cats: ["full", "obstacles"],
    title: "The whole tables session", cap: "Pairing, weaving the pedestal tables, doubling back, and the stop at my feet." },
  { v: "t-lounge-f437d9c0", p: "t-lounge-poster-96c7030b", src: "Recording B · 0:10–4:42", speed: "8×", wide: true, cats: ["full", "obstacles", "stops"],
    title: "The whole lounge session", cap: "Laps, the half-minute hold behind the chairs, the restart, and the tailgate at the end." },
  { v: "t-hall-b32fad46", p: "t-hall-poster-cf2c3b74", src: "Recording C · 0:35–2:13", speed: "6×", wide: true, cats: ["full", "following"],
    title: "The whole hallway run", cap: "The control: out to the far end and back with nothing in the way." },
  { v: "e-roundtrip-6229df7f", p: "e-roundtrip-poster-7a296f3c", src: "211347 · 0:00–3:08", speed: "8×", sound: true, cats: ["full", "following"],
    title: "One round trip, uninterrupted", cap: "We vanish down the corridor for almost three minutes and come back, Gita a few steps behind." },
];

/* Footage log. Times are into each source file. "Heard" is from the files' audio; speech was auto-transcribed and is marked uncertain. */
const LOG = [
  { f: "VID_20261006_202819", t: "0:00–0:15", me: "Walk a carpeted corridor at night, phone pointed back at Gita.", gita: "Follows centered about 2–3 m behind, tracking the hallway's bends; closes to arm's length at 0:12–0:15 when I slow and reach back.", heard: "Room tone, a steady motor/footstep hum.", why: "The clearest pursuit POV. Used under the horror bed in the film." },
  { f: "VID_20261006_203005", t: "0:00–0:09", me: "Same corridor, phone angled down.", gita: "Follows close and steady.", heard: "Room tone.", why: "A tight, unremarkable follow. Outtake." },
  { f: "VID_20261006_203110", t: "0:00–0:34", me: "Walk through the domestic suite's kitchen: past a glass wall, cabinets, stools and table legs, phone pointing down at Gita.", gita: "Turns with me and stays within about a body length. Around 0:15–0:24 it passes black stool and table legs without a visible stop. At 0:30–0:34 I reach down.", heard: "Room tone, wheel noise; a short word at 0:00 (auto-transcribed as “That's it”, uncertain).", why: "The obstruction check: what happens when furniture comes between us." },
  { f: "VID_20261006_210645", t: "0:00–0:56", me: "Phone face-up on top of Gita; I lead it in loops through the atrium.", gita: "Its camera sees only the ceiling. The painted-sky panel passes overhead at ~0:07–0:12 and again at ~0:36–0:43: two laps. My face peers down at the start and end.", heard: "Wheels and a rumble that rises mid-take.", why: "The circular walk, seen from Gita's side. One uninterrupted take." },
  { f: "VID_20261006_210925", t: "0:00–0:59", me: "Floor camera in a long corridor. I walk away with Gita (0:00–0:08), disappear, and come back alone (0:44–0:56).", gita: "Follows me out of frame. It is not in frame when I return.", heard: "Me at 0:00–0:04 (auto-transcribed as “Here, I'm here”, uncertain); then near-silence; my footsteps on the way back.", why: "The limit: I came back and the follower didn't. The footage doesn't show why." },
  { f: "VID_20261006_211347", t: "0:00–3:08", me: "Same corridor. I set Gita off and walk the full length and back.", gita: "Follows me to the far end and back; on the return it trails a few steps behind me (~3:00–3:05).", heard: "Building hum, long near-silence.", why: "One uninterrupted round trip: the “infinite walking” take." },
  { f: "VID_20261006_211559", t: "0:00–0:13", me: "Bend over Gita, lift and set it down, then walk off.", gita: "Turns and starts following.", heard: "Handling thumps at ~0:03 and ~0:09.", why: "The everyday start of every take: pairing and setting off." },
  { f: "VID_20261006_211559", t: "1:50–2:07.5", me: "Walk back toward the floor camera.", gita: "Drifts left and right a step behind me (~1:58–2:03), falls back, catches up and stops beside the camera (~2:06).", heard: "Footsteps growing louder, then stopping.", why: "Both of us in frame and a readable change in distance: the locked clip for the comparison." },
  { f: "VID_20261006_211559", t: "2:04–2:10", me: "Bend down to pick up the floor camera.", gita: "Parked at my feet.", heard: "Footsteps, handling.", why: "Outtake: my face looming into the lens." },
];

const LOG_NEW = [
  { f: "Zoom recording A (033507)", t: "0:05–2:38", me: "Floor camera in a glass-walled atrium; a Zoom virtual background (the Golden Gate Bridge) covers the room until ~0:23. I pair Gita (0:30–0:37), weave between two rows of pedestal tables, double back around their ends, and go behind the tables to the back counter (1:44–2:03).", gita: "Threads the table bases a step or two behind me; pivots in place each time I reverse (0:57–1:06, 1:30–1:34); follows me behind the tables and back. From 2:06 it sits by my feet while I bend over it several times.", heard: "Near-silent (−70 LUFS); no usable speech.", why: "Tables: how it moves through a forest of legs." },
  { f: "Zoom recording B (040215)", t: "0:10–4:42", me: "Floor camera in a lounge of armchairs and low coffee tables. Laps around the table (0:19–0:50); behind the chairs, sliding two of them (0:53–1:28); weaving between chairs (2:14–2:46); walking up to the camera at the end (4:15–4:36).", gita: "Keeps up on the laps. Holds its place by the camera for about half a minute while I'm behind the chairs, then follows when I pass it (1:30). Out of frame among the chairs until 2:41. At 3:08 it has stopped beside me; I press its top (green light) at 3:18–3:35 and it follows again at 3:36. Parks inches from the lens at the end.", heard: "Very quiet (−52 LUFS). The transcriber returned fragments that don't match anything visible, so I'm not quoting any of it.", why: "The clearest stops of the night, and what it took to get it moving again." },
  { f: "Zoom recording C (041226)", t: "0:25–2:13", me: "Floor camera in a long, empty hallway. I set Gita off (0:35–0:40), walk to the far end and back, and give a thumbs-up at 2:05.", gita: "Follows a step behind the whole way out and back.", heard: "Quiet room tone (−34 LUFS).", why: "The control: following with nothing in the way." },
];

/* What the footage taught me about how it moves. Observed, not measured. */
const MOVES = [
  { v: "n-hall-ea6f8d47", p: "n-hall-poster-fd447490", src: "Recording C · 0:38–0:56", t: "In the clear, it's a shadow",
    d: "In an empty hallway Gita settles about a step behind me and holds that gap all the way down and back." },
  { v: "n-tables-c8b191e3", p: "n-tables-poster-a6bc9a6c", src: "Recording A · 0:37–0:53", t: "It takes my route, not a shortcut",
    d: "Among the pedestal tables it goes through the same gaps I walked through. It follows where I've been, not where I am." },
  { v: "n-pivot-f965f5e3", p: "n-pivot-poster-422debaa", src: "Recording A · 0:57–1:06", t: "It turns before it moves",
    d: "When I double back, it spins in place on its two wheels until it faces me, then rolls. Every sharp turn costs it a beat." },
  { v: "n-laps-5dd0628c", p: "n-laps-poster-23dc4426", src: "Recording B · 0:19–0:50 at 2×", t: "Furniture alone doesn't stop it",
    d: "Lap after lap around a coffee table, through the gaps between armchairs, it keeps up. So does the kitchen take, past stool and table legs." },
];

function Clip({ v, p, label, caption, sound = true, wide = false }: { v: string; p: string; label: string; caption: React.ReactNode; sound?: boolean; wide?: boolean }) {
  return (
    <Figure className={wide ? "gt-clip gt-clip--wide" : "gt-clip"} caption={caption}>
      <video className="cs-video" src={`${M}/${v}.mp4`} poster={`${M}/${p}.jpg`} controls playsInline preload="none" muted={!sound} aria-label={label} />
    </Figure>
  );
}

const pick = (ids: string[]) => ids.map((id) => FOOTAGE.find((f) => f.v.startsWith(id + "-"))!);

export default function GitaCaseStudy() {
  return (
    <main className="cs gt">
      <CaseStudyStyles />
      <style>{GT_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="cs-hero gt-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Following or Chasing?" },
          ]} />
          <div className="gt-hero__grid">
            <div>
              <p className="cs-hero__eyebrow">Case study · Human-robot interaction · October 2026</p>
              <h1>Following <em>or</em> Chasing?</h1>
              <p className="cs-lede">
                Gita only knows how to follow one person. I filmed it following me through hallways, tables and armchairs,
                then scored the same shot four ways to find out how much of its “intent” comes from sound.
              </p>
              <dl className="cs-meta">
                <div><dt>Role</dt><dd>Concept, script, performance, filming, edit and sound design</dd></div>
                <div><dt>Platform</dt><dd>Gita, a two-wheeled following robot by Piaggio Fast Forward, in follow mode</dd></div>
                <div><dt>Footage</dt><dd>7 phone takes and 3 floor-camera recordings, Oct 6 2026, Stanford Robotics Center</dd></div>
                <div><dt>Output</dt><dd>A 3:56 film edited in DaVinci Resolve, an interactive soundtrack switch, and {FOOTAGE.length} clips</dd></div>
              </dl>
              <div className="gt-ctas">
                <a className="cs-btn cs-btn--solid gt-jump" href="#film">▶ Watch the film (3:56)</a>
                <a className="cs-btn gt-ghost" href="#try">Try the soundtrack switch</a>
              </div>
            </div>
            <figure className="gt-hero__still">
              <img src={`${M}/hero-still-81daff9c.jpg`} alt="Gita, a round chartreuse robot on two wheels, rolling after the camera down a carpeted hallway at night" />
              <figcaption>VID_20261006_202819 · 0:06</figcaption>
            </figure>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 The film ───────────────────────────────────────────────── */}
      <Section id="film" n={1} label="The film" title="Following or Chasing? The film (3:56)" tone="ink">
        <p className="cs-p gt-intro">
          The final output: four minutes that walk through the whole project, from my first questions about Gita to the
          live soundtrack switch, the obstacle runs, the moments it lost me, and what I&apos;d want a following robot to sound
          like. I edited it in DaVinci Resolve from every take on this page. Pick a chapter to jump in; captions are under CC.
        </p>
        <FilmPlayer src={`${M}/showcase-1b3bfadc.mp4`} poster={`${M}/showcase-poster-372d49db.jpg`} captions={`${M}/showcase-captions.vtt`}
          chapters={CHAPTERS} title="Following or Chasing? Project film, 3 minutes 56 seconds" />
        <details className="gt-short">
          <summary>Also: the 1:58 short film, story only, no explanation</summary>
          <div className="gt-short__body">
            <Figure className="gt-film">
              <video className="cs-video" src={`${M}/film-2c9d5771.mp4`} poster={`${M}/film-poster-0be7897d.jpg`} controls playsInline preload="none"
                aria-label="Short film: Following or Chasing?, 1 minute 58 seconds">
                <track kind="captions" src={`${M}/film-captions.vtt`} srcLang="en" label="English (sound captions)" default />
              </video>
            </Figure>
            <ol className="gt-beats" aria-label="The short film's structure">
              <li><small>0:00</small><b>The routine</b><span>Pairing Gita and setting off. Original sound.</span></li>
              <li><small>0:14</small><b>A companion</b><span>The locked clip with the warm score.</span></li>
              <li><small>0:32</small><b>A pursuit</b><span>The night corridor under a low drone, then the same locked clip again, now scored as horror. The repeat is the point.</span></li>
              <li><small>1:05</small><b>The limits</b><span>Coming back alone; circling under the painted sky. The original sound returns.</span></li>
              <li><small>1:41</small><b>An outtake</b><span>Peering into Gita&apos;s camera; folding over the floor camera. Then one line from my script.</span></li>
            </ol>
          </div>
        </details>
      </Section>

      {/* ── 02 Try it ─────────────────────────────────────────────────── */}
      <Section id="try" n={2} label="Try it" title="Same 17.5 seconds, four soundtracks" tone="cream">
        <p className="cs-p">
          I&apos;m walking back toward a camera on the floor. Gita drifts behind me, falls back, catches up and stops at my
          feet. The picture, cuts and speed never change. Only the sound does. Switch while it plays; the clip keeps going
          from the same moment.
        </p>
        <SoundtrackSwitcher picture={`${M}/cmp-picture-fc22d218.mp4`} poster={`${M}/cmp-poster-08ca3af1.jpg`} duration={17.5} tracks={TRACKS} />
      </Section>

      {/* ── 03 Context ────────────────────────────────────────────────── */}
      <Section id="context" n={3} label="Context" title="A robot with one behavior">
        <div className="gt-split">
          <div>
            <p className="cs-p">
              Gita pairs with one person and follows them at walking pace. It has no face and no words, only movement,
              lights and tones. For a course vignette I had to combine a platform&apos;s real capabilities with creative
              expression, and Gita&apos;s single behavior looked, on camera, exactly like the opening of a horror film: a machine
              that never speeds up, never gives up, and stops when you stop.
            </p>
            <p className="cs-p">
              I wrote, performed and filmed it myself, holding the phone or leaving it on the floor, in the corridors, atrium,
              lounge and small domestic suite of the Stanford Robotics Center, with Gita paired to me and following.
            </p>
          </div>
          <ol className="gt-versions" aria-label="How the idea changed">
            <li><small>Draft 1 · before filming</small><b>“Following Distance”</b><span>A quiet screenplay where Gita learns to keep time with a student&apos;s salsa basic. It imagined things Gita doesn&apos;t do on cue: keeping the beat, spinning, changing its light to amber.</span></li>
            <li><small>Draft 2 · after filming</small><b>“Gita Is Chasing Me”</b><span>A horror-comedy rebuilt around what the robot actually did, including the moments it lost me. Its errors became the plot.</span></li>
            <li className="is-now"><small>This page</small><b>Following or Chasing?</b><span>Instead of writing the robot&apos;s intent, test where it comes from: hold the picture still and change the sound.</span></li>
          </ol>
        </div>
        <blockquote className="cs-quote">
          <p>“The key shift was from writing a robot character and asking the robot to play it, to watching the robot and writing the character it was already playing.”</p>
          <cite>From my project write-up</cite>
        </blockquote>
      </Section>

      {/* ── 04 Footage → experiment ───────────────────────────────────── */}
      <Section id="experiment" n={4} label="From footage to experiment" title="The footage was neutral. The sound wasn't." tone="ink">
        <p className="cs-p">
          Reviewing the takes, I noticed the original audio is almost empty: building hum, my footsteps, wheels. Yet in my head the same shots kept flipping between “it&apos;s walking with me” and
          “it&apos;s coming for me.” My reading wasn&apos;t coming from the robot; it was coming from what I imagined hearing. So I picked one
          shot where both readings are plausible and wrote the sound myself.
        </p>
        <div className="gt-table" role="table" aria-label="Sound design choices per soundtrack">
          <div className="gt-table__row gt-table__head" role="row">
            <span role="columnheader">Choice</span><span role="columnheader">Original</span><span role="columnheader">Companion</span><span role="columnheader">Comedy</span><span role="columnheader">Horror</span>
          </div>
          {SOUND_CHOICES.map((r) => (
            <div key={r.k} className="gt-table__row" role="row">
              <b role="rowheader">{r.k}</b><span role="cell">{r.o}</span><span role="cell">{r.c}</span><span role="cell">{r.f}</span><span role="cell">{r.h}</span>
            </div>
          ))}
        </div>
        <div className="gt-moment">
          <figure>
            <img src={`${M}/hero-still-tall-0be7897d.jpg`} alt="Close to the floor camera: my legs mid-stride and Gita right behind them" loading="lazy" decoding="async" />
            <figcaption>0:11 in the locked clip</figcaption>
          </figure>
          <div>
            <span className="cs-card__tag">One moment, three meanings</span>
            <h3 className="cs-h3">0:16, Gita stops beside the camera</h3>
            <ul className="cs-list">
              <li><b>Companion:</b> a bell chord resolves the melody. It reads as arriving: we got here together.</li>
              <li><b>Comedy:</b> the music stops a beat early, then “ta-da.” The stop becomes a punchline: it made it, barely.</li>
              <li><b>Horror:</b> half a second of silence, then a low hit. The same stop now means it has reached you.</li>
            </ul>
            <p className="cs-p">Gita does nothing different. The cue decides whether the stop is an arrival, a joke or a threat.</p>
          </div>
        </div>
      </Section>

      {/* ── 05 All footage ────────────────────────────────────────────── */}
      <Section id="footage" n={5} label="All footage" title="Every clip from the shoot">
        <p className="cs-p gt-intro">
          Everything I kept from ten source files: Gita following me down hallways, the runs through the tables and armchairs,
          the times it stopped, my own bloopers, and the whole sessions sped up. Filter by what you want to see. Phone takes
          are portrait; the floor-camera recordings (A tables, B lounge, C hallway) are landscape and silent.
        </p>
        <FootageExplorer items={FOOTAGE} base={M} />
      </Section>

      {/* ── 06 Findings ───────────────────────────────────────────────── */}
      <Section id="findings" n={6} label="Findings" title="How it moves, and why it stops" tone="cream">
        <p className="cs-p gt-intro">
          Underneath the soundtracks is a real robot doing one thing with varying success. These are my observations from
          watching the picture, with times into each recording. They aren&apos;t measurements.
        </p>

        <h3 className="cs-h3 gt-h3 gt-h3--first">How it moves</h3>
        <ol className="gt-obst">
          {MOVES.map((o, i) => (
            <li key={o.v} className="gt-obst__item">
              <Clip wide sound={false} v={o.v} p={o.p} label={o.t} caption={<>{o.src}</>} />
              <div className="gt-obst__text"><span className="gt-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h4>{o.t}</h4><p className="cs-p">{o.d}</p></div>
            </li>
          ))}
        </ol>

        <h3 className="cs-h3 gt-h3">Where it stopped</h3>
        <div className="gt-stop">
          <div className="gt-stop__row">
            <Clip wide sound={false} v="n-holds-dbb22619" p="n-holds-poster-838f3f8d" label="Gita holds its place beside an armchair while I walk behind the chairs and move them, then follows when I pass it"
              caption={<><b>Holding its ground</b> · Recording B, 0:52–1:32 at 4×</>} />
            <div>
              <span className="gt-num" aria-hidden="true">05</span>
              <h4>When I went behind the furniture, it waited</h4>
              <p className="cs-p">
                I walked past Gita into the armchairs and started sliding two of them around. For about half a minute it stayed
                beside the chair nearest the camera, shifting and turning a little but not following. When I walked back past it
                at 1:28, it fell in behind me as if nothing had happened.
              </p>
              <ol className="gt-strip gt-strip--wide" aria-label="Stills from 0:54 to 1:30">
                {[["54-2abfabad", "0:54", "I walk past it"], ["66-fd6129d2", "1:06", "I move a chair"], ["78-6f0df5b3", "1:18", "still waiting"], ["90-96213ebe", "1:30", "following again"]].map(([f, t, c]) => (
                  <li key={f}><img src={`${M}/n-holds-${f}.jpg`} alt={`Recording B at ${t}: ${c}`} loading="lazy" decoding="async" /><span>{t} · {c}</span></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="gt-stop__row">
            <Clip wide v="n-repair-3387b95d" p="n-repair-poster-93480ad1" label="Gita has stopped beside me; I press the top of its shell and it starts following again"
              caption={<><b>Starting it again</b> · Recording B, 3:28–3:46</>} />
            <div>
              <span className="gt-num" aria-hidden="true">06</span>
              <h4>Sometimes it stopped right beside me</h4>
              <p className="cs-p">
                In the lounge (3:08) it stopped next to me and stayed stopped. I bent down and pressed the top of its shell, its light
                glowing green, and at 3:36 it was following me around the table again. In the atrium (2:06–2:34) it sat by my feet
                while I bent over it several times. I read both as re-pairing it, but the recordings can&apos;t tell me what state it was in.
              </p>
            </div>
          </div>
          <div className="gt-stop__row gt-stop__row--tall">
            <Clip v="e-alone-76160a21" p="e-alone-poster-4b6a565f" label="I walk back toward the floor camera alone; Gita does not appear"
              caption={<><b>Coming back alone</b> · 210925, 0:40–0:59</>} />
            <div>
              <span className="gt-num" aria-hidden="true">07</span>
              <h4>And once, it didn&apos;t come back</h4>
              <p className="cs-p">
                In this corridor take Gita follows me out of frame and I come back alone. It never reappears before I pick up the
                camera. It may have lost track of me, or I may have walked back faster than it follows. An empty corridor reads the
                same whether the robot is waiting, lost, or simply done.
              </p>
            </div>
          </div>
        </div>

        <h3 className="cs-h3 gt-h3">Why it stops: my reading</h3>
        <div className="cs-three">
          {[
            ["Out of sight, not out of room", "Wherever I can see it in frame, Gita made it through the gaps I walked through, so the furniture itself didn't seem to block it. The longest stop began when the furniture hid me. My guess is that it follows what it can see, and an armchair back is enough to make me disappear. (The 3:08 stop happened with me right beside it, so this isn't the only reason it stops.)", GITA],
            ["It waits instead of searching", "When it lost me, it didn't go looking. It held its place and turned a little, and it resumed only when I walked back into a clear line in front of it. That's a sensible, safe default, but it means someone like me has to come back and get it.", "var(--bauhaus-blue)"],
            ["Every stop was silent", "Nothing told me it had stopped. From across the room, “lost you”, “waiting for you” and “finished” look identical: a still yellow shell. That's the clearest case for the sound cues in the reflection below.", "var(--bauhaus-red)"],
          ].map(([t, d, c]) => (
            <div key={t} className="cs-card" style={{ "--c": c, "--tc": c === GITA ? "var(--ink)" : "#fff" } as CSSProperties}><span className="cs-card__tag">{t}</span><p className="cs-p">{d}</p></div>
          ))}
        </div>
        <p className="cs-p gt-note">
          These come from seven phone takes and three floor-camera recordings, and I haven&apos;t checked them against Gita&apos;s
          documentation. I have one session in each room, so a stop I saw once may not happen every time.
        </p>
      </Section>

      {/* ── 07 Bloopers ───────────────────────────────────────────────── */}
      <Section id="bloopers" n={7} label="Bloopers" title="Bloopers and mistakes" tone="ink">
        <p className="cs-p gt-intro">
          Not everything went to plan, for Gita or for me. These stayed in because they show the robot honestly: it gets stuck,
          it loses me, it parks in the shot. And I started one recording in front of the Golden Gate Bridge without noticing.
        </p>
        <h3 className="cs-h3 gt-h3 gt-h3--light gt-h3--first">Gita&apos;s mistakes</h3>
        <div className="gt-grid gt-grid--3">
          {pick(["b-wontbudge", "b-lostchairs", "b-tailgate"]).map((o) => (
            <Clip key={o.v} wide sound={false} v={o.v} p={o.p} label={o.title} caption={<><b>{o.title}</b> · {o.cap} <span className="gt-src">{o.src}{o.speed ? ` · ${o.speed}` : ""}</span></>} />
          ))}
        </div>
        <h3 className="cs-h3 gt-h3 gt-h3--light">Mine</h3>
        <div className="gt-grid gt-grid--2">
          {pick(["b-bridge", "b-thumbs"]).map((o) => (
            <Clip key={o.v} wide sound={false} v={o.v} p={o.p} label={o.title} caption={<><b>{o.title}</b> · {o.cap} <span className="gt-src">{o.src}</span></>} />
          ))}
        </div>
        <div className="gt-grid gt-grid--4">
          {pick(["o-peek", "o-grab", "o-loom", "o-close"]).map((o) => (
            <Clip key={o.v} v={o.v} p={o.p} label={o.title} caption={<><b>{o.title}</b> · {o.cap}</>} />
          ))}
        </div>
      </Section>

      {/* ── 08 Footage log ────────────────────────────────────────────── */}
      <Section id="log" n={8} label="Footage log" title="Footage log">
        <p className="cs-p">
          Every take, reviewed frame by frame before choosing selects. Speech was auto-transcribed; almost nothing is said,
          and uncertain words are marked. The three Zoom recordings were reviewed at one frame every 1–2 seconds.
        </p>
        <details className="gt-log">
          <summary>Open the log: 12 logged moments from 10 source files</summary>
          <div className="gt-log__scroll">
            <table>
              <thead><tr><th>Source · time</th><th>What I did</th><th>What Gita did</th><th>Heard</th><th>Why it belongs</th></tr></thead>
              <tbody>
                {[...LOG, ...LOG_NEW].map((l) => (
                  <tr key={l.f + l.t}><td><code>{l.f}</code><br />{l.t}</td><td>{l.me}</td><td>{l.gita}</td><td>{l.heard}</td><td>{l.why}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Section>

      {/* ── 09 Reflection ─────────────────────────────────────────────── */}
      <Section id="reflection" n={9} label="Reflection" title="How we read a robot's intent" tone="ink">
        <ul className="cs-list" style={{ "--c": GITA } as CSSProperties}>
          <li><b>Movement gives the facts; sound gives the motive.</b> Distance, pace and stopping are all Gita has to say. In the locked clip those facts never change, yet I read it as a partner, a clumsy pet or a pursuer depending only on the cue.</li>
          <li><b>Silence is not neutral.</b> The original audio is nearly empty, and the horror version used that: one held half-second before the stop did more than any sting.</li>
          <li><b>Breakdowns are the least legible part.</b> When following worked, it was easy to read. When it failed, the robot went quiet and out of frame. Coming back to an empty corridor, I couldn&apos;t tell whether Gita was lost, waiting or finished. In the lounge it was in plain view and I still couldn&apos;t tell: a robot that has lost you and one that is waiting for you look exactly the same.</li>
          <li><b>My readings are mine.</b> I haven&apos;t tested this with viewers yet. The poll above stays in your browser; a real study would ask people to name Gita&apos;s intent after each soundtrack.</li>
        </ul>
        <h3 className="cs-h3 gt-h3 gt-h3--light">Questions for future robot sound</h3>
        <div className="cs-three">
          {[
            ["I see you", "How could a follower confirm it is tracking you without sounding like it's hunting you? A soft tick tied to your pace, like a companion's footsteps?", GITA],
            ["I lost you", "When tracking drops, could the robot say so, out loud and in a way you'd notice from down the hall? Today the failure is silent.", "var(--bauhaus-red)"],
            ["I'm waiting", "Waiting and being lost look identical. A distinct, calm idle sound could make “I'll stay here” different from “where did you go?”", "var(--bauhaus-blue)"],
          ].map(([t, d, c]) => (
            <div key={t} className="cs-card" style={{ "--c": c, "--tc": c === GITA ? "var(--ink)" : "#fff" } as CSSProperties}><span className="cs-card__tag">{t}</span><p className="cs-p">{d}</p></div>
          ))}
        </div>
        <blockquote className="cs-quote">
          <p>“Gita doesn&apos;t know my name. It only knows how to follow.”</p>
          <cite>Closing card from my script, “Gita Is Chasing Me”</cite>
        </blockquote>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Made by</h3><p>Mathias Becerra: script, performance, camera, edit (DaVinci Resolve), sound</p></div>
            <div><h3>Followed by</h3><p>Gita (Piaggio Fast Forward)</p></div>
            <div><h3>Music &amp; sound</h3><p>Original score synthesized for this page in code; no third-party music or samples. Original audio from the takes.</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/connection" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Next: Connection →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

const GT_CSS = `
  .gt { --gita: ${GITA}; }
  .gt-hero { background: #0E0F0A; }
  .gt-hero h1 em { font-style: normal; color: var(--gita); }
  .gt-hero__grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
  @media (max-width: 900px) { .gt-hero__grid { grid-template-columns: 1fr; } }
  .gt-hero__still { margin: 0; }
  .gt-hero__still img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; border: 2px solid var(--gita); }
  .gt-hero__still figcaption { margin-top: 8px; font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(240,237,230,0.55); }
  .gt-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
  .gt-jump { background: var(--gita) !important; border-color: var(--gita) !important; color: var(--ink) !important; }
  .gt-ghost { background: transparent !important; border-color: rgba(240,237,230,0.6) !important; color: var(--cream) !important; }
  .gt-ghost:hover { border-color: var(--gita) !important; color: var(--gita) !important; }
  .gt-intro { max-width: 72ch; margin-bottom: clamp(18px, 2.6vw, 28px); }
  .gt-h3 { margin-top: clamp(36px, 5vw, 56px); }
  .gt-h3--first { margin-top: 8px; }
  .gt-h3--light { color: var(--cream); }
  .gt-src { display: block; margin-top: 4px; font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.65; }
  .gt-num { display: block; font-family: var(--font-geist-mono), monospace; font-size: 12px; font-weight: 700; color: var(--bauhaus-red); margin-bottom: 4px; }
  .gt-obst h4, .gt-stop h4 { margin: 0 0 6px; font-family: var(--font-body); font-size: 18px; font-weight: 800; line-height: 1.3; }

  .gt-split { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(20px, 3.4vw, 48px); align-items: start; }
  @media (max-width: 860px) { .gt-split { grid-template-columns: 1fr; } }

  .gt-grid { display: grid; gap: clamp(12px, 1.6vw, 20px); margin-top: 16px; align-items: start; }
  .gt-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gt-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gt-grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  @media (max-width: 900px) { .gt-grid--3 { grid-template-columns: 1fr; } .gt-grid--4 { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .gt-grid--2, .gt-grid--4 { grid-template-columns: 1fr; } }
  .gt-clip .cs-video, .gt-film .cs-video { aspect-ratio: 9 / 16; object-fit: cover; background: #000; max-height: 80vh; }
  .gt-clip--wide .cs-video { aspect-ratio: 16 / 9 !important; max-height: none !important; }

  .gt-short { margin-top: clamp(28px, 4vw, 44px); border: 2px solid rgba(240,237,230,0.25); }
  .gt-short summary { cursor: pointer; padding: 14px 18px; font-family: var(--font-body); font-size: 15px; font-weight: 800; color: var(--cream); }
  .gt-short summary:hover { color: var(--gita); }
  .gt-short summary:focus-visible { outline: 3px solid var(--gita); outline-offset: 2px; }
  .gt-short__body { display: grid; grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr); gap: clamp(18px, 3vw, 40px); padding: 0 18px 18px; align-items: start; }
  @media (max-width: 760px) { .gt-short__body { grid-template-columns: 1fr; } }
  .gt-short .gt-film .cs-video { max-height: 70vh; }

  .gt-versions { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
  .gt-versions li { display: grid; gap: 4px; padding: 14px 16px; border: 2px solid var(--ink); background: #FFFDF7; }
  .gt-versions li.is-now { border-left: 8px solid var(--gita); }
  .gt-versions small { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); }
  .gt-versions b { font-family: var(--font-body); font-size: 17px; }
  .gt-versions span { font-family: var(--font-body); font-size: 14px; line-height: 1.55; color: rgba(31,41,55,0.8); }

  .gt-table { display: grid; margin: clamp(22px, 3vw, 32px) 0; border-top: 2px solid var(--gita); overflow-x: auto; }
  .gt-table__row { display: grid; grid-template-columns: 110px repeat(4, minmax(150px, 1fr)); gap: 14px; padding: 12px 0; border-bottom: 1px solid rgba(240,237,230,0.15); min-width: 720px; }
  .gt-table__head { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(240,237,230,0.6); }
  .gt-table__row b { font-family: var(--font-body); font-size: 14px; color: var(--gita); }
  .gt-table__row span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(240,237,230,0.85); }

  .gt-moment { display: grid; grid-template-columns: minmax(0, 0.45fr) minmax(0, 1.55fr); gap: clamp(18px, 3vw, 36px); align-items: start; margin-top: clamp(28px, 4vw, 44px); }
  @media (max-width: 700px) { .gt-moment { grid-template-columns: 1fr; } }
  .gt-moment figure { margin: 0; }
  .gt-moment img { width: 100%; aspect-ratio: 9 / 16; object-fit: cover; display: block; border: 2px solid var(--gita); }
  .gt-moment figcaption { margin-top: 6px; font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; }
  .gt-moment .cs-h3 { color: var(--cream); }

  .gt-obst { list-style: none; padding: 0; margin: 16px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(22px, 3vw, 36px); }
  @media (max-width: 760px) { .gt-obst { grid-template-columns: 1fr; } }
  .gt-obst__item { display: grid; gap: 10px; align-content: start; }
  .gt-stop { display: grid; gap: clamp(28px, 4vw, 44px); margin-top: 16px; }
  .gt-stop__row { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(20px, 3.4vw, 44px); align-items: start; }
  .gt-stop__row--tall { grid-template-columns: minmax(0, 0.42fr) minmax(0, 1fr); }
  .gt-stop__row--tall .cs-video { max-height: 64vh; }
  @media (max-width: 860px) { .gt-stop__row { grid-template-columns: 1fr; } .gt-stop__row--tall { grid-template-columns: minmax(0, 0.6fr); } }
  @media (max-width: 480px) { .gt-stop__row--tall { grid-template-columns: 1fr; } }
  .gt-strip { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  .gt-strip li { position: relative; }
  .gt-strip img { width: 100%; display: block; border: 1px solid var(--ink); }
  .gt-strip span { position: absolute; left: 4px; bottom: 4px; padding: 1px 5px; background: var(--ink); color: var(--gita); font-family: var(--font-geist-mono), monospace; font-size: 10px; }
  .gt-strip--wide { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 14px; }
  .gt-strip--wide img { aspect-ratio: 16 / 9; object-fit: cover; }
  .gt-strip--wide span { right: 4px; }
  .gt-note { margin-top: 18px; font-size: 14px; opacity: 0.75; }

  .gt-beats { list-style: none; padding: 0; margin: 0; display: grid; gap: 0; border-top: 2px solid var(--gita); }
  .gt-beats li { display: grid; grid-template-columns: 56px 1fr; column-gap: 12px; padding: 14px 0; border-bottom: 1px solid rgba(240,237,230,0.15); }
  .gt-beats small { grid-row: span 2; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--gita); padding-top: 2px; }
  .gt-beats b { font-family: var(--font-body); font-size: 16px; color: var(--cream); }
  .gt-beats span { font-family: var(--font-body); font-size: 14px; line-height: 1.55; color: rgba(240,237,230,0.8); }

  .gt-log { border: 2px solid var(--ink); background: #FFFDF7; }
  .gt-log summary { cursor: pointer; padding: 12px 16px; font-family: var(--font-body); font-size: 14px; font-weight: 800; }
  .gt-log summary:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 2px; }
  .gt-log__scroll { overflow-x: auto; }
  .gt-log table { width: 100%; min-width: 860px; border-collapse: collapse; font-family: var(--font-body); font-size: 13px; line-height: 1.5; }
  .gt-log th { text-align: left; padding: 10px 12px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(31,41,55,0.6); border-top: 1px solid rgba(31,41,55,0.2); }
  .gt-log td { vertical-align: top; padding: 10px 12px; border-top: 1px solid rgba(31,41,55,0.12); }
  .gt-log code { font-family: var(--font-geist-mono), monospace; font-size: 11px; }
`;

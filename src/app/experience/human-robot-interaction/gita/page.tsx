import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section, SectionNav } from "@/components/CaseStudy";
import HeroFilm from "./HeroFilm";
import ObsVideo from "./ObsVideo";
import GitaGame from "./GitaGame";
import RuleDemo from "./RuleDemo";
import HeroFollow from "./HeroFollow";
import Reveal from "./Reveal";
import ScrollRoute from "./ScrollRoute";
import { ExitScene, PeekScene } from "./MiniScenes";
import ClipLab, { type Moment, type Span } from "./ClipLab";
import Gallery, { type Clip } from "./Gallery";
import { RULES } from "./game/engine";
import type { DemoId } from "./game/demos";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Gitandem — Gita case study, organized around one research question.
 * Footage: 7 phone takes (VID_20261006_*) and 3 Zoom-recorded floor-camera takes (GMT20261007-*: A tables, B lounge, C hallway),
 * recorded Oct 6 2026 at the Stanford Robotics Center. Observation loops (q-*) are cut by scratchpad/cut/build-q.sh;
 * n-holds and n-pivot come from the earlier build-new.sh. The game lives in ./game (rules in engine.ts). */

export const metadata: Metadata = {
  title: "Gitandem — Mathias Becerra",
  description: "When does Gita, a robot that follows one person, lose track of them? Six clips of where it struggles, the game rules they became, and a six-room pixel-art maze game: Keep Up, Gita!",
};

const M = "/case-studies/gita";
const GITA = "#D4E43A"; // Gita's chartreuse shell

const SECTIONS = [
  { id: "following", label: "How it follows" },
  { id: "struggles", label: "Where it struggles" },
  { id: "mechanics", label: "Into mechanics" },
  { id: "play", label: "Play" },
  { id: "gallery", label: "Outtakes" },
];

/* Where following broke down. Each observation became one rule in the game. Observed, not measured.
 * Each clip is scrubbable (ClipLab). Moments and spans were read off the clips frame by frame at 2–4 fps; `clock` maps
 * clip time back to the source recording, so the stamps match the times quoted in the text. */
type Ob = {
  id: string; v: string; p: string; src: string; title: string; body: string; rule: string; ruleId: string; tall?: boolean;
  dur: number; clock?: { start: number; rate: number }; overlay?: "turn" | "route"; tryIt: string; moments: Moment[]; spans?: Span[];
};
const OBS: Ob[] = [
  { id: "sight", v: "n-holds-dbb22619", p: "n-holds-poster-838f3f8d", src: "Lounge · recording B · 0:52–1:32 · 4× speed",
    dur: 10, clock: { start: 52, rate: 4 }, tryIt: "Scrub the wait",
    moments: [
      { t: 0, label: "I walk past Gita toward the armchairs" },
      { t: 0.5, label: "It stays by the nearest chair while I'm out of frame", alert: true },
      { t: 3, label: "I'm back among the armchairs" },
      { t: 3.5, label: "I slide one armchair, then another" },
      { t: 7.5, label: "Out of frame again; Gita still hasn't moved", alert: true },
      { t: 9, label: "I walk back past it, and it falls in behind me" },
    ],
    spans: [{ from: 0.5, to: 9, label: "Not following" }],
    title: "Out-of-Sight Pause",
    body: "I walked past Gita into the armchairs and slid two of them around. For about half a minute it stayed by the nearest chair, turning a little but not following. When I walked back past it at 1:28, it fell in behind me again.",
    rule: "Stay in sight", ruleId: "rule-sight" },
  { id: "turns", v: "n-pivot-f965f5e3", p: "n-pivot-poster-422debaa", src: "Atrium · recording A · 0:57–1:06",
    dur: 9, clock: { start: 57, rate: 1 }, overlay: "turn", tryIt: "Scrub the turn",
    moments: [
      { t: 0, label: "Gita waits by the table" },
      { t: 2.0, label: "I walk toward the camera; it follows" },
      { t: 4.75, label: "I cut across in front of it" },
      { t: 5.5, label: "It stops and spins in place", alert: true },
      { t: 7.0, label: "Facing me again, it rolls" },
    ],
    spans: [{ from: 5.5, to: 6.9, label: "Spinning in place" }],
    title: "A Spin at Every Turn",
    body: "When I double back around a table, it spins in place on its two wheels until it faces me, and only then rolls. Every sharp turn puts it a beat further behind.",
    rule: "Corners cost time", ruleId: "rule-turns" },
  { id: "route", v: "q-route-5b59d779", p: "q-route-poster-15e3d7cd", src: "Atrium · recording A · 0:37–0:49",
    dur: 12, clock: { start: 37, rate: 1 }, overlay: "route", tryIt: "Toggle the routes",
    moments: [
      { t: 0, label: "Gita starts near the camera; I'm by the tables" },
      { t: 1, label: "I step back between two table bases" },
      { t: 2, label: "Gita rolls into the same gap, not straight at me" },
      { t: 3, label: "I come forward again, to its right" },
      { t: 5, label: "It holds in the gap, a step behind" },
      { t: 9, label: "I lean down beside it" },
    ],
    title: "Route Replay",
    body: "Among the pedestal tables it doesn't head straight for me. It takes the same gaps I took, a step or two later.",
    rule: "Your trail is its path", ruleId: "rule-route" },
  { id: "crash", v: "q-crash-5ac3179a", p: "q-crash-poster-8c9772c4", src: "Atrium · recording A · 2:01.5–2:13.5 · cropped in",
    dur: 12, clock: { start: 121.5, rate: 1 }, tryIt: "Scrub the run-in",
    moments: [
      { t: 0, label: "I walk around the tables; Gita follows" },
      { t: 2.5, label: "Its wheel rides into a pedestal base and the shell tips", alert: true },
      { t: 4, label: "It pulls free and rolls on a little" },
      { t: 6, label: "It stops following", alert: true },
      { t: 8, label: "I bend over it again and again" },
    ],
    spans: [{ from: 2.5, to: 4, label: "Run-in" }, { from: 6, to: 12.1, label: "Not following" }],
    title: "Run-In With the Table",
    body: "Coming around the tables after me, Gita's wheel rides into the foot of a pedestal at 2:04 and the shell tips. It pulls free and rolls on a little, then stops following. I bend over it again and again; it doesn't move until about 2:34.",
    rule: "Mind the traffic", ruleId: "rule-crash" },
  { id: "stop", v: "q-restart-44b37982", p: "q-restart-poster-5a499a2c", src: "Lounge · recording B · 3:22–3:44 · 2× speed",
    dur: 11, clock: { start: 202, rate: 2 }, tryIt: "Scrub the restart",
    moments: [
      { t: 0, label: "It's stopped beside me; I press the top of its shell", alert: true },
      { t: 5, label: "I straighten up; it stays put" },
      { t: 6, label: "I press it again" },
      { t: 7, label: "I walk off" },
      { t: 8.5, label: "It turns and follows me" },
      { t: 9.5, label: "Around the coffee table, behind me" },
    ],
    spans: [{ from: 0, to: 8.5, label: "Standing still" }],
    title: "Lasting Standstill",
    body: "Gita had stopped beside me and stayed stopped until I bent down and pressed the top of its shell, which glows green. Then it followed me around the table. I read that as re-pairing, but the footage can't show what state it was in.",
    rule: "Keep moving", ruleId: "rule-stop" },
  { id: "alone", v: "q-alone-e2cc3b1b", p: "q-alone-poster-df454e4e", src: "Corridor · VID_20261006_210925 · 0:01–0:07, then 0:45–0:55", tall: true,
    dur: 16, tryIt: "Scrub the corridor",
    moments: [
      { t: 0, label: "We set off together" },
      { t: 2, label: "I wave to the camera" },
      { t: 3.5, label: "Gita rolls ahead of me down the corridor" },
      { t: 6, label: "Cut: about forty seconds later", alert: true },
      { t: 6.5, label: "I walk back alone" },
      { t: 13, label: "Still no Gita" },
    ],
    spans: [{ from: 6, to: 16.1, label: "No Gita" }],
    title: "Exit With No Return",
    body: "We set off down the corridor together. About forty seconds later I come back alone, and Gita never reappears before I pick up the camera. It may have lost me, or I may have walked back faster than it follows. The empty corridor looks the same either way.",
    rule: "Don't outrun it", ruleId: "rule-gap" },
];

/* Clip → rule. Each card runs a tiny scene in the real game engine. */
const RULECARDS: { id: string; demo: DemoId; obs: string; title: string; rule: string; tag: string }[] = [
  { id: "rule-sight", demo: "sight", obs: "sight", tag: "#D4E43A", title: "Stay in sight", rule: `Walls and armchair backs hide you; glass and tables don't. Out of sight for ${RULES.sightLimit} s and Gita is lost.` },
  { id: "rule-turns", demo: "turns", obs: "turns", tag: "#36C2D9", title: "Corners cost time", rule: "Gita stops to spin before every turn, then hurries on the straights. Zig-zags leave it behind." },
  { id: "rule-route", demo: "route", obs: "route", tag: "#FFE14D", title: "Your trail is its path", rule: "Gita drives exactly where you walked, about a step and a half back. Plan a route for two." },
  { id: "rule-crash", demo: "crash", obs: "crash", tag: "#FF3D9A", title: "Mind the traffic", rule: "Carts and rolling chairs pass through you. Gita, a moment later on your trail, can't dodge them." },
  { id: "rule-stop", demo: "stop", obs: "stop", tag: "#FF7A30", title: "Keep moving", rule: "You can wait a moment, but stand still for more than a second or so and the pairing drops." },
  { id: "rule-gap", demo: "gap", obs: "alone", tag: "#A99BFF", title: "Don't outrun it", rule: `Get ${RULES.lostGap} tiles ahead along your trail and Gita gives up.` },
];

/* The outtakes. The first six are open; the rest unlock one per room cleared. */
const CLIPS: Clip[] = [
  { v: "n-hall-ea6f8d47", p: "n-hall-poster-fd447490", src: "Hallway · recording C · 0:38–0:56", title: "In the clear, a shadow", cap: "An empty hallway. Gita holds a step behind me the whole way down." },
  { v: "n-tables-c8b191e3", p: "n-tables-poster-a6bc9a6c", src: "Atrium · recording A · 0:37–0:53", title: "Threading the table bases", cap: "It goes through the same gaps between the pedestal bases that I walked through, a step or two behind." },
  { v: "n-laps-5dd0628c", p: "n-laps-poster-23dc4426", src: "Lounge · recording B · 0:19–0:50 · 2×", title: "Laps around the coffee table", cap: "Lap after lap through the gaps between the armchairs, without stopping." },
  { v: "e-kitchen-dc923050", p: "e-kitchen-poster-5ddde504", src: "Kitchen · VID_20261006_203110", title: "The kitchen", cap: "Past a glass wall, cabinets and black stool legs, looking down at Gita. It keeps turning with me.", tall: true },
  { v: "b-lostchairs-f6e9ecb2", p: "b-lostchairs-poster-37fe345e", src: "Lounge · recording B · 2:14–2:46 · 2×", title: "Where did it go?", cap: "I weave through the armchairs and Gita drops out of frame until 2:41, when it turns up by the coffee table. The camera can't tell me whether it was stuck." },
  { v: "n-repair-3387b95d", p: "n-repair-poster-93480ad1", src: "Lounge · recording B · 3:28–3:46", title: "Starting it again", cap: "Stopped beside me, I press the top of its shell. The light goes green and it follows me around the table again." },
  { v: "b-bridge-060f9401", p: "b-bridge-poster-23c5ba47", src: "Atrium · recording A · 0:05–0:24", room: 0, title: "Live from the Golden Gate Bridge", cap: "Zoom's virtual background was still on while I set up the floor camera. The real atrium shows up at the very end." },
  { v: "b-tailgate-ae623d89", p: "b-tailgate-poster-7766c9c4", src: "Lounge · recording B · 4:15–4:36", room: 1, title: "Tailgating the camera", cap: "It follows me right up to the phone on the floor and parks inches from the lens." },
  { v: "o-peek-dd252ab4", p: "o-peek-poster-e9cfb6f1", src: "Corridor · VID_20261006_210645", room: 2, title: "Checking on the passenger", cap: "I lean over Gita to see if the phone on top is recording. From Gita's side, I'm a face hovering over a ceiling.", tall: true },
  { v: "o-grab-b53fd0b5", p: "o-grab-poster-88681e92", src: "Kitchen · VID_20261006_203110", room: 3, title: "Too close to film", cap: "Gita has caught up to my shoes, so the only way to stop recording is to reach down past it.", tall: true },
  { v: "o-loom-ec6c5ffc", p: "o-loom-poster-1e24701a", src: "Corridor · VID_20261006_211559", room: 4, title: "Retrieving the camera", cap: "Gita parks by my feet while I fold in half to pick up the floor camera.", tall: true },
  { v: "b-thumbs-d689aca2", p: "b-thumbs-poster-a2a44f53", src: "Hallway · recording C · 2:01–2:13", room: 5, title: "Thumbs up to nobody", cap: "End of the hallway run: a thumbs-up to a phone lying on the floor." },
];

export default function GitaCaseStudy() {
  return (
    <main className="cs gt">
      <CaseStudyStyles />
      <style>{GT_CSS}</style>
      <Reveal />
      <SiteNav current="Projects" />

      {/* ── Hero: the question ─────────────────────────────────────────── */}
      <header className="cs-hero gt-hero">
        <HeroFollow />
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Gitandem" },
          ]} />
          <div className="gt-hero__top">
            <div>
              <p className="cs-hero__eyebrow">Case study · Human-robot interaction · October 2026</p>
              <h1>Gi<em>tandem</em></h1>
              <p className="gt-hint" aria-hidden="true">Move your cursor. It follows.</p>
            </div>
            <div className="gt-hero__side">
              <p className="gt-q"><span>Research question</span>When does Gita lose track of the person it follows, or run into something? And how can that person change the way they walk, or the route they take, to prevent it?</p>
              <a className="cs-btn cs-btn--solid gt-jump" href="#play">Play the game ↓</a>
            </div>
          </div>
          <div className="gt-hero__film">
            <HeroFilm src={`${M}/showcase-1b3bfadc.mp4`} poster={`${M}/showcase-poster-372d49db.jpg`} captions={`${M}/showcase-captions.vtt`}
              title="Gitandem: project film, 3 minutes 56 seconds" />
          </div>
          <ScrollRoute />
          <dl className="cs-meta gt-meta">
            <div><dt>Role</dt><dd>Research, filming, editing, game design and code</dd></div>
            <div><dt>Robot</dt><dd>Gita by Piaggio Fast Forward, in follow mode</dd></div>
            <div><dt>Footage</dt><dd>7 phone takes and 3 floor-camera recordings, Stanford Robotics Center</dd></div>
            <div><dt>Outputs</dt><dd>A 3:56 film, a six-room maze game and a footage gallery</dd></div>
          </dl>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 How it follows ─────────────────────────────────────────── */}
      <Section id="following" n={1} label="How it follows" title="How Gita follows" tone="cream">
        <div className="gt-f1">
          <p className="gt-lead" data-reveal>
            Gita pairs with one person and rolls after them at walking pace. It has no face and no voice, so everything it
            tells you comes from <mark>distance</mark>, <mark>speed</mark> and <mark>whether it moves at all</mark>.
          </p>
          <dl className="gt-where" data-reveal>
            <div><dt>Where</dt><dd>Corridor, glass atrium, armchair lounge, kitchen</dd></div>
            <div><dt>Footage</dt><dd>7 phone takes, 3 floor-camera recordings</dd></div>
          </dl>
        </div>
        <div className="gt-pair" data-reveal>
          <figure className="gt-fig">
            <ObsVideo tall src={`${M}/e-pairing-a8e4bfc9.mp4`} poster={`${M}/e-pairing-poster-90947aa1.jpg`} label="I lift Gita, set it down and walk off; it turns and follows" />
            <figcaption><b>Pairing</b> · VID_20261006_211559</figcaption>
          </figure>
          <figure className="gt-fig">
            <ObsVideo src={`${M}/q-follow-f795975b.mp4`} poster={`${M}/q-follow-poster-aee15e66.jpg`} label="In an empty hallway Gita follows a step behind me" />
            <figcaption><b>The control: an empty hallway</b> · recording C · 0:40–0:52</figcaption>
          </figure>
        </div>
        <ol className="gt-facts3">
          {[
            ["Pairs with one person", "I lift it, set it down and walk off. It turns and falls in behind me."],
            ["Rides a step behind", "In an empty hallway it holds that gap the whole way down and back."],
            ["Stops when you stop", "When I slow down, it closes the gap and waits at my feet."],
          ].map(([h, d], i) => (
            <li key={h} data-reveal><span>{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{d}</p></li>
          ))}
        </ol>
      </Section>

      {/* ── 02 Where it struggles ─────────────────────────────────────── */}
      <Section id="struggles" n={2} label="Where it struggles" title="Where following breaks down">
        <div className="gt-intro2">
        <p className="cs-p gt-intro" data-reveal>
          Then I made it harder, with furniture, sharp turns, stops and long walks. These six clips show where it struggled.
          They&apos;re observations from one session per room, not measurements. Every clip can be scrubbed: drag the bar
          or press a moment.
        </p>
        <PeekScene />
        </div>
        <div className="gt-obs">
          {OBS.map((o, i) => (
            <article key={o.id} id={`obs-${o.id}`} className={`gt-ob gt-ob--lab${o.tall ? " gt-ob--tall" : ""}`} data-reveal>
              <figure className="gt-fig">
                <ClipLab src={`${M}/${o.v}.mp4`} poster={`${M}/${o.p}.jpg`} label={o.title} dur={o.dur} moments={o.moments} spans={o.spans}
                  clock={o.clock} tall={o.tall} overlay={o.overlay} />
                <figcaption>{o.src}</figcaption>
              </figure>
              <div className="gt-ob__text">
                <span className="gt-ob__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <p className="gt-try"><span aria-hidden="true">↔</span> {o.tryIt}</p>
                <h3>{o.title}</h3>
                <p className="cs-p">{o.body}</p>
                <a className="gt-chip" href={`#${o.ruleId}`}><small>In the game</small>{o.rule} →</a>
              </div>
            </article>
          ))}
        </div>
        <p className="cs-p gt-note" data-reveal>
          One change in the game: only moving things, carts and rolling chairs, can hit Gita. Fixed furniture is safe, which
          makes the hazard something you can see coming and plan around.
        </p>
      </Section>

      {/* ── 03 Mechanics ──────────────────────────────────────────────── */}
      <Section id="mechanics" n={3} label="Into mechanics" title="Six clips, six rules" tone="ink">
        <p className="cs-p gt-intro" data-reveal>
          Each clip became one rule. You win when you and Gita both reach the dock. The numbers are tuned for play, not
          measured on the robot. Every scene below is the game itself, running a short script.
        </p>
        <ol className="gt-rules">
          {RULECARDS.map((r, i) => (
            <li key={r.id} id={r.id} className="gt-rule" style={{ "--tag": r.tag } as CSSProperties} data-reveal>
              <RuleDemo id={r.demo} label={`${r.title}: ${r.rule}`} />
              <div className="gt-rule__text">
                <span className="gt-rule__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.rule}</p>
                <a href={`#obs-${r.obs}`}>From clip {String(OBS.findIndex((o) => o.id === r.obs) + 1).padStart(2, "0")} ↑</a>
              </div>
            </li>
          ))}
        </ol>
        <div className="gt-cues" data-reveal>
          <div>
            <h3 className="cs-h3">Every stop was silent, so the game isn&apos;t</h3>
            <p className="cs-p">
              On camera, &ldquo;lost you&rdquo;, &ldquo;waiting&rdquo; and &ldquo;done&rdquo; looked identical: a still yellow
              shell. The game tries the cues I&apos;d want from a real follower.
            </p>
          </div>
          <ul className="cs-three gt-cuecards">
            {[
              ["I see you", "A soft tick on each of Gita's steps and a dotted green line between you.", GITA],
              ["I lost you", "A falling two-tone, a red line, a “?” over Gita and an amber light.", "var(--bauhaus-red)"],
              ["Keep moving", "A ring around you that empties while you stand still, with a low beep.", "var(--bauhaus-blue)"],
            ].map(([t, d, c]) => (
              <li key={t} className="cs-card" style={{ "--c": c, "--tc": c === GITA ? "var(--ink)" : "#fff" } as CSSProperties}><span className="cs-card__tag">{t}</span><p className="cs-p">{d}</p></li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── 04 Play ───────────────────────────────────────────────────── */}
      <Section id="play" n={4} label="Play" title="Keep Up, Gita!">
        <p className="cs-p gt-intro" data-reveal>
          Six rooms, three walkers. You keep walking until a wall stops you, like a classic maze game. Arrow keys or WASD
          steer and Space waits; on a phone, swipe or use the pad. Find a route Gita can follow and get you both to the dock.
        </p>
        <GitaGame />
        <p className="cs-p gt-after">Progress saves in this browser. Each room you clear opens a clip in the outtakes below.</p>
      </Section>

      {/* ── 05 Outtakes ───────────────────────────────────────────────── */}
      <Section id="gallery" n={5} label="Outtakes" title="More from the shoot" tone="cream">
        <p className="cs-p gt-intro" data-reveal>
          Twelve more clips. Six are open now. The other six, mostly bloopers, open as you clear rooms in the game.
        </p>
        <Gallery clips={CLIPS} base={M} />
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <ExitScene />
          <div className="cs-credits">
            <div><h3>Made by</h3><p>Mathias Becerra: research, filming, edit (DaVinci Resolve), game design, pixel art and code</p></div>
            <div><h3>Followed by</h3><p>Gita (Piaggio Fast Forward)</p></div>
            <div><h3>Walkers</h3><p>Pixel versions of Mathias, Yalcin and Catie</p></div>
            <div><h3>Sound</h3><p>Every sound and the music loop are synthesized in the browser. No third-party music, samples or sprites.</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/connection" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Next: Connection →</Link>
          </div>
        </div>
      </section>
      <RobotScrollCompanion robot="gita" accent="#D4E43A" sections={SECTIONS} />
    </main>
  );
}

const GT_CSS = `
  .gt { --gita: ${GITA}; }
  .gt-hero { background: #0E0F0A; }
  .gt-hero h1 em { font-style: normal; color: var(--gita); }
  .gt-hero h1 { margin: 0; line-height: 0.88; }
  .gt-hero__top { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(20px, 4vw, 64px); align-items: end; }
  @media (max-width: 900px) { .gt-hero__top { grid-template-columns: 1fr; } }
  .gt-hero__side { display: grid; gap: 18px; justify-items: start; }
  .gt-hero__side .gt-q { margin: 0; }
  .gt-hero__film { margin-top: clamp(24px, 3.4vw, 44px); }
  .gt-fig figcaption { margin-top: 8px; font-family: var(--font-geist-mono), monospace; font-size: 11px; line-height: 1.5; opacity: 0.6; }
  .gt-q { margin: 22px 0 0; padding: 16px 18px 18px; border-left: 6px solid var(--gita); background: rgba(212,228,58,0.08); color: var(--cream);
    font-family: var(--font-body); font-size: clamp(18px, 1.9vw, 22px); line-height: 1.45; font-weight: 600; max-width: 40ch; }
  .gt-q span { display: block; margin-bottom: 6px; font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gita); }
  .gt a:focus-visible, .gt button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .gt-hero a:focus-visible, .gt-hero button:focus-visible, .cs-sec--ink a:focus-visible { outline-color: var(--gita); }
  .gt-jump { transition: transform 0.15s, box-shadow 0.15s; }
  .gt-jump:hover, .gt-jump:focus-visible { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--bauhaus-red); }
  .gt-jump { background: var(--gita) !important; border-color: var(--gita) !important; color: var(--ink) !important; }
  .gt-meta { margin-top: clamp(28px, 4vw, 44px); }
  .gt-intro { max-width: 70ch; margin-bottom: clamp(24px, 3.4vw, 40px); }
  .gt-note { max-width: 70ch; margin-top: clamp(28px, 4vw, 44px); padding-left: 16px; border-left: 3px solid var(--bauhaus-red); font-size: 15px; }
  .gt-fig { margin: 0; }

  /* 01 */
  .gt-f1 { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 72px); align-items: end; margin-bottom: clamp(28px, 4vw, 48px); }
  @media (max-width: 860px) { .gt-f1 { grid-template-columns: 1fr; } }
  .gt-lead { margin: 0; font-family: var(--font-body); font-size: clamp(22px, 2.3vw, 30px); line-height: 1.4; font-weight: 600; letter-spacing: -0.01em; max-width: 34ch; color: var(--ink); }
  .gt-lead mark { background: linear-gradient(transparent 62%, var(--gita) 62%); color: inherit; padding: 0 2px; }
  .gt-where { margin: 0; display: grid; gap: 14px; border-left: 3px solid var(--ink); padding-left: 18px; }
  .gt-where dt { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.6; margin-bottom: 2px; }
  .gt-where dd { margin: 0; font-family: var(--font-body); font-size: 16px; line-height: 1.45; }
  .gt-pair { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3.16fr); gap: clamp(14px, 2vw, 24px); align-items: start; }
  .gt-pair .ov { border: 2px solid var(--ink); transition: box-shadow 0.2s, transform 0.2s; }
  .gt-pair figure:hover .ov { box-shadow: 8px 8px 0 var(--gita); transform: translate(-3px, -3px); }
  .gt-pair figcaption b { font-family: var(--font-body); font-weight: 700; opacity: 1; }
  @media (max-width: 600px) { .gt-pair { grid-template-columns: 1fr; } .gt-pair figure:first-child { max-width: 240px; } }
  .gt-facts3 { list-style: none; padding: 0; margin: clamp(32px, 4.5vw, 56px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2.4vw, 32px); }
  @media (max-width: 760px) { .gt-facts3 { grid-template-columns: 1fr; } }
  .gt-facts3 li { border-top: 3px solid var(--ink); padding-top: 16px; transition: border-color 0.2s; }
  .gt-facts3 li:hover { border-top-color: var(--gita); }
  .gt-facts3 span { font-family: var(--font-geist-mono), monospace; font-size: 12px; opacity: 0.55; }
  .gt-facts3 h3 { margin: 6px 0 8px; font-family: var(--font-body); font-size: 20px; font-weight: 800; line-height: 1.25; }
  .gt-facts3 p { margin: 0; font-family: var(--font-body); font-size: 16px; line-height: 1.55; opacity: 0.85; max-width: 36ch; }

  /* 02 */
  .gt-obs { display: grid; gap: clamp(36px, 5vw, 64px); }
  .gt-ob { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(20px, 3.4vw, 48px); align-items: center; }
  .gt-ob--flip .gt-fig { order: 2; }
  .gt-ob--tall { grid-template-columns: minmax(0, 0.5fr) minmax(0, 1fr); }
  .gt-ob--tall.gt-ob--flip { grid-template-columns: minmax(0, 1fr) minmax(0, 0.5fr); }
  .gt-ob--tall .gt-fig { max-width: 300px; justify-self: center; width: 100%; }
  .gt-ob .gt-fig .ov { border: 2px solid var(--ink); box-shadow: 8px 8px 0 transparent; transition: box-shadow 0.2s, transform 0.2s; }
  .gt-ob:hover .gt-fig .ov, .gt-ob:focus-within .gt-fig .ov { box-shadow: 8px 8px 0 var(--gita); transform: translate(-3px, -3px); }
  .gt-ob__n { display: block; font-family: var(--font-display, var(--font-bebas)), sans-serif; font-size: 54px; line-height: 1; color: transparent; -webkit-text-stroke: 2px var(--ink); transition: color 0.2s; }
  .gt-ob:hover .gt-ob__n, .gt-ob:focus-within .gt-ob__n { color: var(--gita); }
  .gt-ob h3 { margin: 6px 0 10px; font-family: var(--font-body); font-size: clamp(20px, 2.2vw, 26px); line-height: 1.25; font-weight: 800; }
  .gt-chip { display: inline-flex; align-items: center; gap: 10px; margin-top: 6px; padding: 8px 12px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink);
    font-family: var(--font-body); font-size: 14px; font-weight: 800; text-decoration: none; transition: background 0.15s, transform 0.15s, box-shadow 0.15s; }
  .gt-chip small { font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; }
  .gt-chip:hover { background: var(--gita); transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--ink); }
  .gt-chip:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 2px; background: var(--gita); }
  .gt-chip:active, .gg__all:active, .gt .cs-btn:active { transform: translate(1px, 1px); box-shadow: none; }
  @media (max-width: 760px) {
    .gt-ob, .gt-ob--tall, .gt-ob--tall.gt-ob--flip { grid-template-columns: 1fr; }
    .gt-ob--flip .gt-fig { order: 0; }
    .gt-ob--tall .gt-fig { max-width: 280px; }
  }
  @media (prefers-reduced-motion: reduce) { .gt-ob .gt-fig .ov, .gt-chip { transition: none; } }

  .gt-ob--lab { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); align-items: start; padding: clamp(18px, 2.4vw, 28px); margin-inline: calc(-1 * clamp(18px, 2.4vw, 28px));
    background: #FFFDF7; border: 2px solid var(--ink); box-shadow: 8px 8px 0 var(--gita), 8px 8px 0 2px var(--ink); }
  .gt-ob--lab .gt-fig .ov, .gt-ob--lab:hover .gt-fig .ov { box-shadow: none; transform: none; }
  .gt-ob--lab .gt-ob__text { padding-top: 4px; }
  .gt-ob--lab.gt-ob--tall { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); }
  .gt-ob--lab.gt-ob--tall .gt-fig { max-width: none; justify-self: stretch; }
  .gt-obs { gap: clamp(40px, 5.5vw, 72px); }
  .gt-try { display: inline-flex; align-items: center; gap: 8px; margin: 10px 0 0; padding: 4px 10px; background: var(--ink); color: var(--gita);
    font-family: var(--font-geist-mono), monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
  @media (max-width: 760px) { .gt-ob--lab, .gt-ob--lab.gt-ob--tall { grid-template-columns: 1fr; margin-inline: 0; padding: 14px; } }
  .gt-intro2 { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: clamp(20px, 4vw, 64px); align-items: end; margin-bottom: clamp(24px, 3.4vw, 40px); }
  .gt-intro2 .gt-intro { margin-bottom: 0; }
  @media (max-width: 700px) { .gt-intro2 { grid-template-columns: 1fr; } .gt-intro2 .ms--peek { width: 200px; } }

  /* 03 */
  .gt-rules { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 980px) { .gt-rules { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .gt-rules { grid-template-columns: 1fr; } }
  .gt-rule { --tag: var(--gita); display: flex; flex-direction: column; background: #15163A; border: 3px solid #0B0B1A; box-shadow: 0 0 0 2px rgba(240,237,230,0.12);
    transition: transform 0.18s, box-shadow 0.18s; scroll-margin-top: 120px; }
  .gt-rule:hover, .gt-rule:target, .gt-rule:focus-within { transform: translate(-3px, -3px); box-shadow: 0 0 0 2px var(--tag), 7px 7px 0 2px var(--tag); }
  .gt-demo { display: block; width: 100%; height: auto; aspect-ratio: 9 / 5; image-rendering: pixelated; background: #0B0B1A; border-bottom: 3px solid var(--tag); }
  .gt-rule__text { padding: 16px 18px 18px; display: grid; gap: 6px; }
  .gt-rule__n { font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--tag); }
  .gt-rule h3 { margin: 0; font-family: var(--font-body); font-size: 19px; font-weight: 800; color: var(--cream); }
  .gt-rule p { margin: 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; color: rgba(240,237,230,0.85); }
  .gt-rule a { justify-self: start; margin-top: 4px; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--tag); text-decoration: none; border-bottom: 1px dashed currentColor; }
  .gt-rule a:hover { border-bottom-style: solid; }
  .gt-cues { margin-top: clamp(40px, 5vw, 64px); }
  .gt-cues .cs-h3 { color: var(--cream); }
  .gt-cues > div { max-width: 70ch; margin-bottom: 22px; }
  .gt-cuecards { list-style: none; padding: 0; margin: 0; }
  .gt-cuecards .cs-card { transition: transform 0.15s; } .gt-cuecards .cs-card:hover { transform: translateY(-4px); }

  /* 04 */
  .gt-after { margin-top: 28px; font-size: 14px; opacity: 0.7; text-align: center; }

  /* hero follower */
  .gt-hero { position: relative; overflow: hidden; }
  .gt-hero > .cs-hero__inner { position: relative; z-index: 1; }
  .gt-follower { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2; image-rendering: pixelated; }
  .gt-hint { margin: 14px 0 0; font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.08em; color: var(--gita); opacity: 0.7; }
  @media (pointer: coarse), (prefers-reduced-motion: reduce) { .gt-hint, .gt-follower { display: none; } }

  /* scroll reveal (only once JS has run) */
  html.gt-reveal [data-reveal] { opacity: 0; transform: translateY(26px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(.2,.7,.2,1); }
  html.gt-reveal [data-reveal].is-in { opacity: 1; transform: none; }
  html.gt-reveal .gg__grid li[data-reveal]:nth-child(3n+2) { transition-delay: 0.08s; }
  html.gt-reveal .gg__grid li[data-reveal]:nth-child(3n) { transition-delay: 0.16s; }

  /* 05 gallery */
  .gg__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 20px; font-family: var(--font-body); font-size: 15px; }
  .gg__bar p { margin: 0; }
  .gg__all { font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; padding: 8px 14px; background: transparent; border: 2px solid var(--ink); color: var(--ink); transition: background 0.15s, transform 0.15s, box-shadow 0.15s; }
  .gg__all:hover { background: var(--gita); transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--ink); }
  .gg__grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: clamp(14px, 2vw, 22px); }
  .gg__card { width: 100%; padding: 0; text-align: left; font: inherit; cursor: pointer; background: #FFFDF7; border: 2px solid var(--ink); color: var(--ink);
    display: grid; transition: transform 0.18s, box-shadow 0.18s; }
  .gg__card:hover:not(:disabled), .gg__card:focus-visible { transform: translate(-3px, -3px); box-shadow: 6px 6px 0 var(--gita), 6px 6px 0 2px var(--ink); outline: none; }
  .gg__thumb { position: relative; display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #0B0B1A; border-bottom: 2px solid var(--ink); }
  .gg__thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease; }
  .gg__card:hover:not(:disabled) .gg__thumb img { transform: scale(1.06); }
  .gg__play { position: absolute; left: 12px; bottom: 12px; width: 40px; height: 40px; display: grid; place-items: center; background: var(--gita); color: var(--ink); font-size: 14px;
    border: 2px solid var(--ink); transition: transform 0.18s; }
  .gg__card:hover .gg__play { transform: scale(1.15); }
  .gg__card b { padding: 12px 14px 2px; font-family: var(--font-body); font-size: 16px; }
  .gg__card small { padding: 0 14px 14px; font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; }
  .gg__card.is-locked { cursor: not-allowed; background: #ECE8DC; }
  .gg__card.is-locked img { filter: blur(10px) grayscale(1) brightness(0.6); transform: scale(1.15); }
  .gg__lock { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 8px; color: #fff; font-family: var(--font-geist-mono), monospace; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; }
  .gg__lock i { width: 22px; height: 18px; background: var(--gita); border: 2px solid var(--ink); position: relative; margin-top: 10px; }
  .gg__lock i::before { content: ""; position: absolute; left: 3px; right: 3px; top: -12px; height: 12px; border: 3px solid var(--gita); border-bottom: 0; border-radius: 8px 8px 0 0; }
  .gg__dlg { margin: auto; position: fixed; inset: 0; height: fit-content; padding: 0; border: 3px solid var(--ink); background: #0E0F0A; color: var(--cream); max-width: min(1100px, 94vw); width: 100%; box-shadow: 10px 10px 0 var(--gita); }
  .gg__dlg:has(.gg__box--tall) { width: auto; }
  .gg__dlg::backdrop { background: rgba(8,8,6,0.82); }
  .gg__dlg[open] { animation: gg-in 0.22s ease both; }
  @keyframes gg-in { from { opacity: 0; transform: translateY(14px) scale(0.98); } to { opacity: 1; transform: none; } }
  .gg__box { display: grid; grid-template-columns: minmax(0, 1fr); }
  .gg__box video { width: 100%; max-height: 72vh; background: #000; display: block; }
  .gg__box--tall { grid-template-columns: minmax(0, auto) minmax(240px, 1fr); }
  .gg__box--tall video { width: auto; max-width: 52vw; height: 72vh; }
  .gg__meta { padding: 18px 20px 20px; display: grid; gap: 8px; align-content: start; }
  .gg__meta h3 { margin: 0; font-family: var(--font-body); font-size: 20px; }
  .gg__meta p { margin: 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; opacity: 0.88; max-width: 60ch; }
  .gg__meta small { font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; }
  .gg__nav { display: flex; gap: 8px; margin-top: 6px; }
  .gg__nav button { font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; padding: 8px 14px; background: transparent; color: var(--cream); border: 2px solid rgba(240,237,230,0.5); transition: border-color 0.15s, color 0.15s; }
  .gg__nav button:hover, .gg__nav button:focus-visible { border-color: var(--gita); color: var(--gita); outline: none; }
  @media (max-width: 700px) { .gg__box--tall { grid-template-columns: 1fr; } .gg__box--tall video { width: 100%; max-width: none; height: auto; max-height: 64vh; } }
  @media (prefers-reduced-motion: reduce) { .gt-rule, .gg__card, .gg__thumb img, .gg__dlg[open] { transition: none; animation: none; } }
`;

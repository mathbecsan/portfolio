import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section, SectionNav } from "@/components/CaseStudy";
import type { Chapter } from "./FilmPlayer";
import FilmDialog from "./FilmDialog";
import ObsVideo from "./ObsVideo";
import GitaGame from "./GitaGame";
import { RULES } from "./game/engine";

/* Following or Chasing? — Gita case study, organized around one research question.
 * Footage: 7 phone takes (VID_20261006_*) and 3 Zoom-recorded floor-camera takes (GMT20261007-*: A tables, B lounge, C hallway),
 * recorded Oct 6 2026 at the Stanford Robotics Center. Observation loops (q-*) are cut by scratchpad/cut/build-q.sh;
 * n-holds and n-pivot come from the earlier build-new.sh. The game lives in ./game (rules in engine.ts). */

export const metadata: Metadata = {
  title: "Following or Chasing? — Mathias Becerra",
  description: "When does Gita, a robot that follows one person, lose track of them? Short clips of where it struggles, the game mechanics they became, and a playable pixel-art maze game: Keep Up, Gita!",
};

const M = "/case-studies/gita";
const GITA = "#D4E43A"; // Gita's chartreuse shell

const SECTIONS = [
  { id: "following", label: "How it follows" },
  { id: "struggles", label: "Where it struggles" },
  { id: "mechanics", label: "Into mechanics" },
  { id: "play", label: "Play" },
];

/* Chapter starts in the project film (seconds), from its edit plan. */
const CHAPTERS: Chapter[] = [
  { t: 0, label: "Cold open" }, { t: 14, label: "The robot and my questions" }, { t: 36.9, label: "Filming it" },
  { t: 75.9, label: "The experiment" }, { t: 89.8, label: "Live demo" }, { t: 113.5, label: "Same frame, different intent" },
  { t: 129.4, label: "Limits" }, { t: 161.3, label: "Obstacles", note: "Tables, armchairs and stops" },
  { t: 189.2, label: "Short film and outtakes" }, { t: 206.3, label: "Reflection and sound cues" }, { t: 223.8, label: "Close" },
];

/* Where following broke down. Each observation became one rule in the game. Observed, not measured. */
const OBS = [
  { id: "sight", v: "n-holds-dbb22619", p: "n-holds-poster-838f3f8d", src: "Lounge · recording B · 0:52–1:32 · 4× speed",
    title: "When furniture hides me, it waits",
    body: "I walked past Gita into the armchairs and slid two of them around. For about half a minute it stayed by the chair nearest the camera, turning a little but not following. When I walked back past it at 1:28, it fell in behind me again.",
    rule: "Sight meter", ruleId: "rule-sight" },
  { id: "turns", v: "n-pivot-f965f5e3", p: "n-pivot-poster-422debaa", src: "Atrium · recording A · 0:57–1:06",
    title: "Every turn costs it a spin",
    body: "When I double back around a table, it spins in place on its two wheels until it faces me, then rolls. Each sharp change of direction puts it a beat further behind.",
    rule: "Turn pauses", ruleId: "rule-turns" },
  { id: "route", v: "q-route-5b59d779", p: "q-route-poster-15e3d7cd", src: "Atrium · recording A · 0:37–0:49",
    title: "It drives my route, right past the furniture",
    body: "Among the pedestal tables it goes through the same gaps I walked through, a step or two behind, rather than heading straight for me. It passes the table bases where I passed them, a moment later.",
    rule: "Your trail is its path", ruleId: "rule-route" },
  { id: "stop", v: "q-restart-44b37982", p: "q-restart-poster-5a499a2c", src: "Lounge · recording B · 3:22–3:44 · 2× speed",
    title: "Once it stopped, it stayed stopped",
    body: "Here Gita had stopped beside me and didn't move again until I bent down and pressed the top of its shell (its light glows green). Then it followed me around the table. I read that as re-pairing it; the footage can't show what state it was in.",
    rule: "Keep moving", ruleId: "rule-stop" },
  { id: "alone", v: "q-alone-e2cc3b1b", p: "q-alone-poster-df454e4e", src: "Corridor · VID_20261006_210925 · 0:01–0:07, then 0:45–0:55", tall: true,
    title: "Out of frame, and it didn't come back",
    body: "We walk off down the corridor together. About forty seconds later I come back alone, and Gita never reappears before I pick up the camera. It may have lost me, or I walked back faster than it follows. An empty corridor looks the same either way.",
    rule: "Too far behind", ruleId: "rule-gap" },
];

/* Observation → rule → what the player has to learn. */
const MECH = [
  { id: "rule-sight", obs: "When furniture hides me, it waits", rule: `Walls and armchair backs block its view; glass and tables don't. Out of sight for ${RULES.sightLimit} s and it's lost.`, learn: "Keep a clear line between you, especially around corners." },
  { id: "rule-turns", obs: "Every turn costs a spin", rule: `It pauses ${RULES.pivot90} s to turn a corner and ${RULES.pivot180} s to turn around, then hurries to catch up on straights.`, learn: "Tight zig-zags leave it behind; long straight runs let it close the gap." },
  { id: "rule-route", obs: "It drives my route", rule: "Gita replays your exact trail, tile by tile, about a step and a half behind.", learn: "Your path is its path, so plan one that works for both of you." },
  { id: "rule-stop", obs: "Once it stopped, it stayed stopped", rule: `You walk on your own until a wall stops you. Standing still for ${RULES.stopLimit} s drops the pairing.`, learn: "Read the corridor ahead: dead ends are where you get stuck." },
  { id: "rule-gap", obs: "Out of frame, it didn't come back", rule: `If Gita falls ${RULES.lostGap} tiles behind along your trail, it gives up.`, learn: "Don't outrun it. Watch the gap after every turn." },
  { id: "rule-crash", obs: "The room changed after I passed", rule: "Carts and rolling chairs cross the rooms. You can slip past them; Gita, a moment later on your trail, can't swerve.", learn: "Time a crossing for when Gita gets there, not just for you." },
];

const ROOMS = [
  { n: 1, name: "The Hallway", from: "Floor-camera recording C and the night corridor", d: "Narrow corridors and blind corners. It teaches turns and sight." },
  { n: 2, name: "The Atrium", from: "Recording A, the pedestal tables", d: "Glass walls and tables you can see across, and a cart that crosses the main aisle." },
  { n: 3, name: "The Lounge", from: "Recording B, the armchairs", d: "Armchair backs hide you completely, and two rolling chairs drift between them." },
];

export default function GitaCaseStudy() {
  return (
    <main className="cs gt">
      <CaseStudyStyles />
      <style>{GT_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero: the question ─────────────────────────────────────────── */}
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
              <p className="gt-q"><span>Research question</span>When does Gita lose track of the person it follows, or run into something, and how can that person move, or pick a route, to stop it from happening?</p>
              <div className="gt-ctas">
                <a className="cs-btn cs-btn--solid gt-jump" href="#play">Play the game</a>
                <FilmDialog className="cs-btn gt-ghost" label="▶ Watch the film (3:56)" src={`${M}/showcase-1b3bfadc.mp4`} poster={`${M}/showcase-poster-372d49db.jpg`}
                  captions={`${M}/showcase-captions.vtt`} chapters={CHAPTERS} />
              </div>
            </div>
            <figure className="gt-hero__still">
              <img src={`${M}/hero-still-81daff9c.jpg`} alt="Gita, a round chartreuse robot on two wheels, rolling after the camera down a carpeted hallway at night" />
              <figcaption>Gita following me down a corridor · VID_20261006_202819</figcaption>
            </figure>
          </div>
          <dl className="cs-meta gt-meta">
            <div><dt>Role</dt><dd>Research, filming, editing, game design and code</dd></div>
            <div><dt>Robot</dt><dd>Gita by Piaggio Fast Forward, in follow mode</dd></div>
            <div><dt>Footage</dt><dd>7 phone takes and 3 floor-camera recordings, Stanford Robotics Center</dd></div>
            <div><dt>Outputs</dt><dd>A 3:56 film and a playable maze game</dd></div>
          </dl>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 How it follows ─────────────────────────────────────────── */}
      <Section id="following" n={1} label="How it follows" title="First, what following looks like" tone="cream">
        <div className="gt-follow">
          <div className="gt-follow__text">
            <p className="cs-p">
              Gita pairs with one person and rolls after them at walking pace, using its sensors to keep them in view. It has
              no face and no words. Everything it tells you comes from distance, pace and whether it moves at all.
            </p>
            <ul className="gt-facts">
              <li><b>Pairs with one person.</b> I lift it, set it down and walk off; it turns and falls in behind me.</li>
              <li><b>Rides about a step behind.</b> In a clear hallway it holds that gap all the way down and back.</li>
              <li><b>Stops when you stop.</b> When I slow down, it closes the gap and waits at my feet.</li>
            </ul>
            <p className="cs-p gt-small">
              I filmed it following me through a corridor, a glass-walled atrium of tables, a lounge of armchairs and a small
              kitchen: seven phone takes, then three recordings from a camera on the floor.
            </p>
          </div>
          <figure className="gt-fig gt-fig--tall">
            <ObsVideo tall src={`${M}/e-pairing-a8e4bfc9.mp4`} poster={`${M}/e-pairing-poster-90947aa1.jpg`} label="I lift Gita, set it down and walk off; it turns and follows" />
            <figcaption>Pairing and setting off · VID_20261006_211559</figcaption>
          </figure>
          <figure className="gt-fig">
            <ObsVideo src={`${M}/q-follow-f795975b.mp4`} poster={`${M}/q-follow-poster-aee15e66.jpg`} label="In an empty hallway Gita follows a step behind me" />
            <figcaption>The control: an empty hallway · recording C · 0:40–0:52</figcaption>
          </figure>
        </div>
      </Section>

      {/* ── 02 Where it struggles ─────────────────────────────────────── */}
      <Section id="struggles" n={2} label="Where it struggles" title="Where following breaks down">
        <p className="cs-p gt-intro">
          Then I made it harder: furniture, sharp turns, stops and long walks. Five moments show where it struggled, each next
          to the clip it comes from. They&apos;re what I saw on camera, not measurements, and I have one session in each room.
        </p>
        <div className="gt-obs">
          {OBS.map((o, i) => (
            <article key={o.id} id={`obs-${o.id}`} className={`gt-ob${o.tall ? " gt-ob--tall" : ""}${i % 2 ? " gt-ob--flip" : ""}`}>
              <figure className="gt-fig">
                <ObsVideo tall={o.tall} src={`${M}/${o.v}.mp4`} poster={`${M}/${o.p}.jpg`} label={o.title} />
                <figcaption>{o.src}</figcaption>
              </figure>
              <div className="gt-ob__text">
                <span className="gt-ob__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{o.title}</h3>
                <p className="cs-p">{o.body}</p>
                <a className="gt-chip" href={`#${o.ruleId}`}><small>In the game</small>{o.rule} →</a>
              </div>
            </article>
          ))}
        </div>
        <p className="cs-p gt-note">
          I never saw Gita hit anything. What I did see is that it drives where I&apos;ve already been, a moment later. If
          something moves into that path after I pass, like the chairs I slid around in the lounge, Gita gets there next.
          That&apos;s the risk the game turns into a rule.
        </p>
      </Section>

      {/* ── 03 Mechanics ──────────────────────────────────────────────── */}
      <Section id="mechanics" n={3} label="Into mechanics" title="From what I saw to how the game plays" tone="ink">
        <p className="cs-p gt-intro">
          Each observation became one rule. To win a room, you and Gita both reach the dock. You lose if you stop, if Gita
          loses sight of you, if it falls too far behind, or if it hits something moving. The numbers are tuned for play, not
          measured from the robot.
        </p>
        <ol className="gt-mech">
          {MECH.map((m, i) => (
            <li key={m.id} id={m.id} className="gt-mech__row">
              <span className="gt-mech__n">{String(i + 1).padStart(2, "0")}</span>
              <div><small>I saw</small><b>{m.obs}</b></div>
              <div><small>Game rule</small><p>{m.rule}</p></div>
              <div><small>You learn</small><p>{m.learn}</p></div>
            </li>
          ))}
        </ol>
        <div className="gt-cues">
          <div>
            <h3 className="cs-h3">Every stop was silent, so the game isn&apos;t</h3>
            <p className="cs-p">
              On camera, &ldquo;lost you&rdquo;, &ldquo;waiting for you&rdquo; and &ldquo;finished&rdquo; all looked the
              same: a still yellow shell. The game tries out the cues I&apos;d want from a real follower:
            </p>
          </div>
          <ul className="cs-three gt-cuecards">
            {[
              ["I see you", "A soft tick on each of Gita's steps, and a dotted green line between you.", GITA],
              ["I lost you", "A falling two-tone, a red line, a “?” over Gita and its light flashing amber.", "var(--bauhaus-red)"],
              ["Keep moving", "A ring around you that empties while you stand still, with a low warning beep.", "var(--bauhaus-blue)"],
            ].map(([t, d, c]) => (
              <li key={t} className="cs-card" style={{ "--c": c, "--tc": c === GITA ? "var(--ink)" : "#fff" } as CSSProperties}><span className="cs-card__tag">{t}</span><p className="cs-p">{d}</p></li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── 04 Play ───────────────────────────────────────────────────── */}
      <Section id="play" n={4} label="Play" title="Keep Up, Gita!">
        <p className="cs-p gt-intro">
          Walk Gita through three rooms from the shoot. You keep walking on your own, like in a classic maze game; steer with
          the arrow keys or WASD (swipe or use the pad on a phone). Find a route Gita can follow, and get you both to the dock.
        </p>
        <GitaGame />
        <ol className="gt-rooms">
          {ROOMS.map((r) => (
            <li key={r.n}><span>{r.n}</span><b>{r.name}</b><small>{r.from}</small><p>{r.d}</p></li>
          ))}
        </ol>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Made by</h3><p>Mathias Becerra: research, filming, edit (DaVinci Resolve), game design, pixel art and code</p></div>
            <div><h3>Followed by</h3><p>Gita (Piaggio Fast Forward)</p></div>
            <div><h3>Sound</h3><p>Game sounds are synthesized in the browser; no third-party music, samples or sprites.</p></div>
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
  .gt-hero__grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
  @media (max-width: 900px) { .gt-hero__grid { grid-template-columns: 1fr; } }
  .gt-hero__still { margin: 0; }
  .gt-hero__still img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; border: 2px solid var(--gita); }
  .gt-hero__still figcaption, .gt-fig figcaption { margin-top: 8px; font-family: var(--font-geist-mono), monospace; font-size: 11px; line-height: 1.5; opacity: 0.6; }
  .gt-q { margin: 22px 0 0; padding: 16px 18px 18px; border-left: 6px solid var(--gita); background: rgba(212,228,58,0.08); color: var(--cream);
    font-family: var(--font-body); font-size: clamp(18px, 1.9vw, 22px); line-height: 1.45; font-weight: 600; max-width: 40ch; }
  .gt-q span { display: block; margin-bottom: 6px; font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gita); }
  .gt-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
  .gt-jump { background: var(--gita) !important; border-color: var(--gita) !important; color: var(--ink) !important; }
  .gt-ghost { cursor: pointer; font: inherit; background: transparent !important; border-color: rgba(240,237,230,0.6) !important; color: var(--cream) !important; }
  .gt-ghost:hover { border-color: var(--gita) !important; color: var(--gita) !important; }
  .gt-meta { margin-top: clamp(28px, 4vw, 44px); }
  .gt-intro { max-width: 70ch; margin-bottom: clamp(24px, 3.4vw, 40px); }
  .gt-small { font-size: 15px; opacity: 0.78; }
  .gt-note { max-width: 70ch; margin-top: clamp(28px, 4vw, 44px); padding-left: 16px; border-left: 3px solid var(--bauhaus-red); font-size: 15px; }
  .gt-fig { margin: 0; }

  /* 01 */
  .gt-follow { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.42fr) minmax(0, 1fr); gap: clamp(18px, 2.6vw, 36px); align-items: start; }
  @media (max-width: 1000px) { .gt-follow { grid-template-columns: minmax(0, 0.5fr) minmax(0, 1fr); } .gt-follow__text { grid-column: 1 / -1; } }
  @media (max-width: 560px) { .gt-follow { grid-template-columns: 1fr; } .gt-fig--tall { max-width: 260px; } }
  .gt-facts { list-style: none; padding: 0; margin: 18px 0; display: grid; gap: 10px; }
  .gt-facts li { padding: 12px 14px; border: 2px solid var(--ink); background: #FFFDF7; font-family: var(--font-body); font-size: 15px; line-height: 1.5;
    transition: transform 0.15s, box-shadow 0.15s; }
  .gt-facts li:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--gita); }
  .gt-facts b { display: block; }

  /* 02 */
  .gt-obs { display: grid; gap: clamp(36px, 5vw, 64px); }
  .gt-ob { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(20px, 3.4vw, 48px); align-items: center; }
  .gt-ob--flip .gt-fig { order: 2; }
  .gt-ob--tall { grid-template-columns: minmax(0, 0.5fr) minmax(0, 1fr); }
  .gt-ob--tall.gt-ob--flip { grid-template-columns: minmax(0, 1fr) minmax(0, 0.5fr); }
  .gt-ob--tall .gt-fig { max-width: 300px; justify-self: center; width: 100%; }
  .gt-ob .gt-fig .ov { border: 2px solid var(--ink); box-shadow: 8px 8px 0 transparent; transition: box-shadow 0.2s, transform 0.2s; }
  .gt-ob:hover .gt-fig .ov { box-shadow: 8px 8px 0 var(--gita); transform: translate(-3px, -3px); }
  .gt-ob__n { display: block; font-family: var(--font-display, var(--font-bebas)), sans-serif; font-size: 54px; line-height: 1; color: transparent; -webkit-text-stroke: 2px var(--ink); transition: color 0.2s; }
  .gt-ob:hover .gt-ob__n { color: var(--gita); }
  .gt-ob h3 { margin: 6px 0 10px; font-family: var(--font-body); font-size: clamp(20px, 2.2vw, 26px); line-height: 1.25; font-weight: 800; }
  .gt-chip { display: inline-flex; align-items: center; gap: 10px; margin-top: 6px; padding: 8px 12px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink);
    font-family: var(--font-body); font-size: 14px; font-weight: 800; text-decoration: none; transition: background 0.15s, transform 0.15s, box-shadow 0.15s; }
  .gt-chip small { font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; }
  .gt-chip:hover { background: var(--gita); transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--ink); }
  .gt-chip:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 2px; }
  @media (max-width: 760px) {
    .gt-ob, .gt-ob--tall, .gt-ob--tall.gt-ob--flip { grid-template-columns: 1fr; }
    .gt-ob--flip .gt-fig { order: 0; }
    .gt-ob--tall .gt-fig { max-width: 280px; }
  }
  @media (prefers-reduced-motion: reduce) { .gt-ob .gt-fig .ov, .gt-chip, .gt-facts li { transition: none; } }

  /* 03 */
  .gt-mech { list-style: none; padding: 0; margin: 0; border-top: 2px solid var(--gita); }
  .gt-mech__row { display: grid; grid-template-columns: 48px minmax(0, 0.8fr) minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(12px, 2vw, 28px); padding: 18px 8px;
    border-bottom: 1px solid rgba(240,237,230,0.16); transition: background 0.15s; scroll-margin-top: 120px; }
  .gt-mech__row:hover, .gt-mech__row:target { background: rgba(212,228,58,0.08); }
  .gt-mech__row:target { box-shadow: inset 4px 0 0 var(--gita); }
  .gt-mech__n { font-family: var(--font-geist-mono), monospace; font-size: 13px; color: var(--gita); padding-top: 2px; }
  .gt-mech small { display: block; margin-bottom: 4px; font-family: var(--font-body); font-size: 10px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(240,237,230,0.55); }
  .gt-mech b { font-family: var(--font-body); font-size: 17px; color: var(--cream); }
  .gt-mech p { margin: 0; font-family: var(--font-body); font-size: 15px; line-height: 1.55; color: rgba(240,237,230,0.85); }
  @media (max-width: 860px) { .gt-mech__row { grid-template-columns: 36px 1fr; } .gt-mech__row > div:not(:first-of-type) { grid-column: 2; } }
  .gt-cues { margin-top: clamp(40px, 5vw, 64px); }
  .gt-cues .cs-h3 { color: var(--cream); }
  .gt-cues > div { max-width: 70ch; margin-bottom: 22px; }
  .gt-cuecards { list-style: none; padding: 0; margin: 0; }

  /* 04 */
  .gt-rooms { list-style: none; padding: 0; margin: clamp(36px, 4.5vw, 52px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.8vw, 22px); }
  @media (max-width: 860px) { .gt-rooms { grid-template-columns: 1fr; } }
  .gt-rooms li { display: grid; grid-template-columns: 34px 1fr; column-gap: 12px; padding: 16px; border: 2px solid var(--ink); background: #FFFDF7; transition: transform 0.15s, box-shadow 0.15s; }
  .gt-rooms li:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--bauhaus-red); }
  .gt-rooms span { grid-row: span 3; display: grid; place-items: center; width: 34px; height: 34px; background: var(--ink); color: var(--gita); font-family: var(--font-geist-mono), monospace; font-weight: 700; }
  .gt-rooms b { font-family: var(--font-body); font-size: 17px; }
  .gt-rooms small { font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; margin: 2px 0 6px; }
  .gt-rooms p { margin: 0; font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.82); }
`;

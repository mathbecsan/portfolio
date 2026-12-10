import Link from "next/link";
import { Section, Figure } from "@/components/CaseStudy";
import { Count, Deck } from "./Interactive";
import { Q, m } from "./lib";

/* 9. Appendix — slides, repositories, photos and videos, other materials. */

const SLIDES = [
  ["01", "Reachoreo: dancing with robots in VR, beat by beat"], ["02", "Motivation"], ["03", "What is Reachoreo?"], ["04", "Where it started: human dance"],
  ["06", "HRI in VR"], ["07", "Robots with personality"], ["08", "Prototype 1: Encendido"], ["09", "Dancing with real robots"], ["10", "Encendido, the full run"],
  ["11", "The concept: Reachoreo VR"], ["12", "Designing the space"], ["13", "The coach’s dance moves"], ["14", "Dance at Stanford"], ["15", "Menus and modes"],
  ["16", "The song library"], ["20", "More ways to play"], ["21", "Reachy moods and sounds"], ["22", "User testing in the headset"], ["23", "User testing in the headset, continued"],
  ["24", "What’s next"], ["25", "Thank you"],
].map(([n, title]) => ({ src: m(`deck-${n}`), title }));

const REPOS = [
  ["https://github.com/mathbecsan/vrdancegamereachoreo", "Reachoreo VR", "The Unity game: README, architecture and contributor docs, demo media."],
  ["https://github.com/mathbecsan/Reachoreo", "Reachoreo web app", "The first prototype: two real Reachy Minis dancing on the beat beside you."],
  ["https://github.com/mathbecsan/Emotional-Reachy", "Emotional Reachy", "The control room for the Beat in Sync user sessions."],
  ["https://github.com/mathbecsan/beating-in-sync", "Beating in Sync", "The shared Beat in Sync code from earlier in the quarter."],
];

const MEDIA = [
  ["#work", "The work", "Every level, mode, place and companion robot, with full songs to play with sound."],
  ["#visit", "The showcase", "A visit to the gallery on Dec 2, step by step."],
  ["#playtests", "Playtests", "All twelve playtest clips from the suite, each with its full recording."],
  ["#process", "Process", "Building the Reachys, the web app, motion capture, the sessions and Encendido."],
  ["#technical", "Technical & artistic", "Tools, the move library, the dorm plan and the room as it was built."],
];

const OTHER = [
  ["/experience/human-robot-interaction/beat-in-sync#week-1", "Beat in Sync · Check-in 1", "Mid-point: the first experiments with Reachy."],
  ["/experience/human-robot-interaction/beat-in-sync#week-2", "Beat in Sync · Check-in 2", "Reachoreo starts as a web app."],
  ["/experience/human-robot-interaction/beat-in-sync#week-3", "Beat in Sync · Check-in 3", "Emotional Reachy and the user sessions."],
  ["/experience/human-robot-interaction/connection", "Connection", "The motion-capture duet behind the coach."],
  ["/experience/human-robot-interaction/aruco-markers", "ArUco markers", "A small game from the same quarter."],
];

export function Appendix() {
  return (
    <Section id="appendix" n={9} label="Appendix" title="Everything behind the page" tone="paper">
      <Count label="Appendix" tone="light" />

      <Q n="9.1" q="Final presentation slides" />
      <Deck slides={SLIDES} />
      <p className="rc-note">Slides showing third-party game footage or people who haven’t agreed to appear online are left out of this web version.</p>

      <Q n="9.2" q="Code repositories" />
      <ul className="rc-links">
        {REPOS.map(([href, t, d]) => (
          <li key={href}><a href={href} target="_blank" rel="noreferrer"><small>GitHub</small><b>{t} ↗</b><span>{d}</span></a></li>
        ))}
      </ul>

      <Q n="9.3" q="Photos and videos" />
      <p className="cs-p">The quarter’s photos and videos sit in the sections above, next to what they explain. Here is where to find them.</p>
      <ul className="rc-links">
        {MEDIA.map(([href, t, d]) => (
          <li key={href}><a href={href}><small>On this page</small><b>{t} ↑</b><span>{d}</span></a></li>
        ))}
      </ul>
      <p className="rc-note">Only people who agreed to be recorded appear. Children and families at the showcase were not recorded. Playtest clips are labeled neutrally, without names.</p>

      <Q n="9.4" q="Other materials" />
      <ul className="rc-links">
        {OTHER.map(([href, t, d]) => (
          <li key={href}><Link href={href}><small>Process</small><b>{t} →</b><span>{d}</span></Link></li>
        ))}
      </ul>
      <div className="rc-split" style={{ marginTop: 32 }}>
        <Figure caption="The game design sketch: a dancer at the mirror wall with Reachys on plinths and companion robots.">
          <img src={m("d-game-design")} alt="Pencil sketch of a dancer and mannequins at a mirror wall, with Reachys on plinths and companion robots" loading="lazy" decoding="async" />
        </Figure>
        <div>
          <h3 className="rc-h3">Credits</h3>
          <p className="cs-p" style={{ fontSize: 15 }}>Music by Kevin MacLeod (incompetech.com), CC BY 4.0: Notanico Merengue, Lagoa, Vicious, Disco con Tutti and Zazie. Reachy Mini model by Clément Plays for Pollen Robotics; emotions and dances libraries by Pollen Robotics. Stretch 3 from Hello Robot’s URDF. Coach animations from Adobe Mixamo. Follow me builds on HRI-EU’s reachy-vr-quest by Chao Wang (Honda Research Institute), whose research videos appear in 2.3. Thanks to Victoria Virgen, Yalcin Tur, Zen Yaskawa, Stephanie Zao, Dr. Catie Cuan and everyone who danced.</p>
        </div>
      </div>

      <div className="cs-next">
        <Link href="/experience/human-robot-interaction" className="rc-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
        <Link href="/experience/human-robot-interaction/beat-in-sync" className="rc-btn rc-btn--solid" transitionTypes={["nav-forward"]}>Beat in Sync →</Link>
      </div>
    </Section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, SectionNav } from "@/components/CaseStudy";
import { Loop } from "./Players";
import { RC_CSS } from "./styles";
import { RC_CSS2 } from "./styles2";
import { m } from "./lib";
import { Identity } from "./s-identity";
import { Work } from "./s-work";
import { Process } from "./s-process";
import { Technical } from "./s-technical";
import { Context } from "./s-context";
import { Collaboration } from "./s-collab";
import { Reflection } from "./s-reflect";
import { Growth } from "./s-growth";
import { Appendix } from "./s-appendix";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Reachoreo — final project for CS334 Robots and Arts (Stanford, Fall 2026). A VR dance game for Meta Quest 3 and
 * the installation built around it. The page follows the nine sections of the course's final-report spec, in
 * order, with each spec question as a subtitle (1.1, 1.2 …). Sections 2–4 carry most of the media.
 * Media: /public/case-studies/reachoreo (names in media.ts). The three licensed-song levels appear as silent clips;
 * footage of visitors who weren't asked to be filmed is left out on purpose. Process media from the
 * Beat in Sync and Connection pages is reused from their folders. */

export const metadata: Metadata = {
  title: "Reachoreo — Mathias Becerra",
  description: "Reachoreo is a VR dance game for Meta Quest 3 where you dance with Reachy Mini robots in real places at Stanford, and lead a real one with your body. Arms-only scoring makes seated play the full game. Final project, CS334 Robots and Arts.",
};

const NAV = [
  { id: "identity", label: "Identity" },
  { id: "work", label: "The work" },
  { id: "process", label: "Process" },
  { id: "technical", label: "Technical & artistic" },
  { id: "context", label: "Context" },
  { id: "collaboration", label: "Collaboration" },
  { id: "reflection", label: "Reflection" },
  { id: "growth", label: "Growth" },
  { id: "appendix", label: "Appendix" },
];

export default function ReachoreoCaseStudy() {
  return (
    <main className="cs rc">
      <CaseStudyStyles />
      <style>{RC_CSS}</style>
      <style>{RC_CSS2}</style>
      <SiteNav current="Projects" />

      <header className="rc-hero">
        <div className="rc-shapes" aria-hidden="true"><i /><i /></div>
        <div className="rc-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Reachoreo" },
          ]} />
          <div className="rc-hero__grid">
            <div>
              <div className="rc-logo" aria-hidden="true"><i /><i /><i /></div>
              <p className="rc-k">Final project · CS334 Robots and Arts · Stanford, Fall 2026</p>
              <h1 className="rc-h1">Reach<em>oreo</em>:<span className="rc-h1__sub">The Art of Gamified “Choreobotics”</span></h1>
              <p className="rc-hero__say">Improving dexterity for people with mobility disabilities and encouraging physical activity in older adults through gamified VR teleoperation of Reachy Mini.</p>
              <p className="rc-hero__lede">
                A VR dance game for Meta Quest 3. A coach dances in front of you, a <b>Reachy Mini</b> on each side, in real
                places at Stanford, and a real Reachy on the table follows your lead. It scores only your arms, so people
                with limited mobility and older adults can play the whole game.
              </p>
              <div className="rc-hero__ctas">
                <a className="rc-btn rc-btn--solid" href="#work">See it played <span aria-hidden="true">↓</span></a>
                <a className="rc-btn" href="#process">How it evolved</a>
              </div>
            </div>
            <figure className="rc-hero__media" style={{ margin: 0 }}>
              <span className="rc-hero__badge">Headset view</span>
              <Loop src={m("g18-crew")} poster={m("g18-crew-poster")} label="Headset view: the coach dances hip-hop between two Reachy Minis while Mirokai, Stretch 3, Sprout and gitamini dance along in the SRC studio" />
              <figcaption>What the player sees: the coach, two Reachys and four companion robots in the SRC dance studio, each moving only as its real body can.</figcaption>
            </figure>
          </div>

          <ol className="rc-start" aria-label="Start here">
            <li><a href="#work"><b>1</b><span>Watch the game</span><small>Modes, levels, places and a full song · 2.1</small></a></li>
            <li><a href="#visit"><b>2</b><span>Follow a visit</span><small>From the glass wall to the results screen · 2.2</small></a></li>
            <li><a href="#playtests"><b>3</b><span>See people play</span><small>Three playtest sessions on a real Quest 3 · 2.2</small></a></li>
            <li><a href="#process"><b>4</b><span>From heartbeat to dance</span><small>How the project evolved · 3</small></a></li>
          </ol>

          <div className="rc-stats">
            <div><b style={{ color: "var(--bauhaus-red)" }}>8</b><span>levels in eight dance styles</span></div>
            <div><b style={{ color: "var(--bauhaus-yellow)" }}>4</b><span>ways to play</span></div>
            <div><b style={{ color: "#38BDF8" }}>4</b><span>places at Stanford</span></div>
            <div><b style={{ color: "var(--bauhaus-red)" }}>5</b><span>kinds of robot, each within its real limits</span></div>
            <div><b style={{ color: "var(--bauhaus-yellow)" }}>4</b><span>days to build the game before the Dec 2 showcase</span></div>
          </div>

          <dl className="rc-meta">
            <div><dt>Made by</dt><dd>Mathias Becerra Sanchez: design, code, choreography, research, set and hosting</dd></div>
            <div><dt>Grew out of</dt><dd><Link href="/experience/human-robot-interaction/beat-in-sync">Beat in Sync</Link>, with Victoria Virgen</dd></div>
            <div><dt>Mentor</dt><dd>Yalcin Tur</dd></div>
            <div><dt>Built with</dt><dd>Unity 6, Meta Quest 3, Movement SDK, Reachy Mini SDK, Mixamo, Blender</dd></div>
          </dl>
        </div>
      </header>

      <SectionNav items={NAV} />
      <Identity />
      <Work />
      <Process />
      <Technical />
      <Context />
      <Collaboration />
      <Reflection />
      <Growth />
      <Appendix />
      <RobotScrollCompanion robot="reachy" accent="#38BDF8" sections={NAV} />
    </main>
  );
}

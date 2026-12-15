import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, LoopVideo } from "@/components/CaseStudy";
import WeekTabs, { type Week } from "./WeekTabs";
import { PulseHero, PulseRule, Reveal } from "./Motion";
import { WEEK_1, SECTIONS_1 } from "./week1";
import { WEEK_2, SECTIONS_2 } from "./week2";
import { WEEK_3, SECTIONS_3 } from "./week3";
import { BS_CSS } from "./styles";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Beat in Sync (Prototype) — CS334 final project with Victoria Virgen, one tab per weekly check-in.
 * Check-in content lives in week1.tsx, week2.tsx and week3.tsx; styles in styles.ts; motion (the pulse motif, scroll reveals,
 * the assembly meter, the step rail) in Motion.tsx. Web media lives in /public/case-studies/beat-in-sync. */

export const metadata: Metadata = {
  title: "Beat in Sync (Prototype) — Mathias Becerra",
  description: "A room that moves with your heartbeat: people talk, play music and dance with Reachy Mini while a pulse sensor turns their heartbeat into light. Built in the open, one weekly check-in at a time.",
};

const M = "/case-studies/beat-in-sync";

const WEEKS: Week[] = [
  {
    id: "week-1", label: "Check-in 1", title: "Mid-point", content: WEEK_1, links: SECTIONS_1,
    teaser: "Building the Reachys, their first reactions, other robots and a safe heart circuit.",
  },
  {
    id: "week-2", label: "Check-in 2", title: "Reachoreo", content: WEEK_2, links: SECTIONS_2,
    teaser: "Two pulses, a room sketch, and a web app where Reachy dances with you, then VR.",
  },
  {
    id: "week-3", label: "Check-in 3", title: "Emotional Reachy", content: WEEK_3, links: SECTIONS_3, isNew: true,
    teaser: "Designing the room, recruiting people and languages, and our first user tests with Reachy.",
  },
];

const HOW = [
  { n: "01", t: "Meet Reachy", d: "Talk, play music or dance with a Reachy Mini robot.", c: "var(--violet)" },
  { n: "02", t: "Your pulse is read", d: "A fingertip sensor sends your heartbeat to the laptop.", c: "var(--pulse)" },
  { n: "03", t: "The room answers", d: "Waves of light move across fabric, in time with you.", c: "var(--cyan)" },
];

export default function BeatInSyncCaseStudy() {
  const posted = WEEKS.filter((w) => w.content).length;
  const latest = [...WEEKS].reverse().find((w) => w.content)!;
  return (
    <main className="cs bs">
      <CaseStudyStyles />
      <style>{BS_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Opening screen ─────────────────────────────────────────────── */}
      <header className="bs-hero">
        <div className="bs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Beat in Sync" },
          ]} />
          <div className="bs-hero__grid">
            <div className="bs-hero__copy">
              <p className="bs-k bs-k--hero">Prototype · CS334 Robots and Arts · Stanford 2026</p>
              <h1 className="bs-h1">Beat <span>in</span> Sync</h1>
              <p className="bs-hero__lede">
                A room that moves with your heartbeat. You talk, play music and dance with <b>Reachy</b>; a pulse sensor
                turns your heartbeat into waves of light.
              </p>
              <div className="bs-hero__ctas">
                <a className="bs-btn bs-btn--solid" href={`#${latest.id}`}>See the latest: {latest.label} <span aria-hidden="true">↓</span></a>
                <a className="bs-btn" href="#week-1">Start from the beginning</a>
              </div>
              <p className="bs-hero__progress">
                <i aria-hidden="true">{WEEKS.map((w) => <b key={w.id} className={w.content ? "on" : ""} />)}</i>
                {posted} of {WEEKS.length} weekly check-ins posted
              </p>
            </div>
            <Reveal className="bs-hero__art">
              <figure>
                <img src={`${M}/c-concept-e8148d4b.jpg`} alt="Concept image: a guest kneels at the heart sensor in a dark room of hanging fabric lit in rainbow waves, with Reachy on a pedestal" />
                <figcaption>The concept render from our mid-point slide.</figcaption>
              </figure>
              <div className="bs-hero__clip">
                <LoopVideo src={`${M}/thumb-976401c1.mp4`} poster={`${M}/thumb-poster-97ca0eb0.jpg`} label="Four Reachy Mini robots turning their heads after assembly" />
                <span>Our Reachys, just assembled</span>
              </div>
            </Reveal>
          </div>

          <PulseHero />

          <ol className="bs-how" aria-label="How the piece works">
            {HOW.map((h, i) => (
              <Reveal as="li" key={h.n} delay={i * 110}>
                <span style={{ color: h.c }}>{h.n}</span><b>{h.t}</b><p>{h.d}</p>
              </Reveal>
            ))}
          </ol>

          <dl className="bs-meta">
            <div><dt>Team</dt><dd>Mathias Becerra · Victoria Virgen</dd></div>
            <div><dt>Mentor</dt><dd>Yalcin Tur</dd></div>
            <div><dt>My role</dt><dd>Robot assembly, Reachoreo app, language and music interaction, VR</dd></div>
            <div><dt>Tools</dt><dd>Reachy Mini SDK, MediaPipe, Arduino Nano, pulse sensors, WebXR, Unity</dd></div>
          </dl>
        </div>
      </header>

      <WeekTabs weeks={WEEKS} />

      <section className="bs-sec bs-sec--ink bs-credits" aria-label="Credits">
        <div className="bs-sec__inner">
          <PulseRule beats={1} color="var(--pulse)" />
          <div className="cs-credits">
            <div><h3>Project</h3><p>Beat in Sync, CS334 Robots and Arts, Stanford, Fall 2026</p></div>
            <div><h3>With</h3><p>Victoria Virgen (electronics, room design)<br />Yalcin Tur (mentor)<br />Ben and our mid-point guests<br />Santiago and Dylan, our first testers</p></div>
            <div><h3>Code and inspiration</h3><p><a href="https://github.com/mathbecsan/Reachoreo" target="_blank" rel="noreferrer">Reachoreo on GitHub ↗</a><br />
              <a href="https://github.com/mathbecsan/Emotional-Reachy" target="_blank" rel="noreferrer">Emotional Reachy on GitHub ↗</a><br />
              VR teleop: <a href="https://github.com/HRI-EU/reachy-vr-quest" target="_blank" rel="noreferrer">Honda Research Institute, Chao Wang ↗</a></p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="bs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/reachy-polyglot-science" className="bs-btn bs-btn--solid" transitionTypes={["nav-forward"]}>Reachy × Polyglot Science →</Link>
          </div>
        </div>
      </section>
      <RobotScrollCompanion robot="reachy" accent="#F472B6" />
    </main>
  );
}

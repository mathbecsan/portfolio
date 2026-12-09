import type { Metadata } from "next";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles } from "@/components/CaseStudy";

/* Reachoreo — final project. A placeholder page for now: the hero and one still from the game.
 * The full case study (sections, clips, user testing) replaces this. */

export const metadata: Metadata = {
  title: "Reachoreo — Mathias Becerra",
  description: "Reachoreo, a VR dance game for Meta Quest 3: follow a dance coach with Reachy Mini robots dancing beside you, in real places at Stanford. Case study coming soon.",
};

const M = "/case-studies/reachoreo";

export default function ReachoreoCaseStudy() {
  return (
    <main className="cs">
      <CaseStudyStyles />
      <SiteNav current="Projects" />

      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Reachoreo" },
          ]} />
          <p className="cs-hero__eyebrow">Case study · 2026 · Final project · Coming soon</p>
          <h1>Reachoreo</h1>
          <p className="cs-lede">
            A VR dance game for Meta Quest 3. You follow a dance coach while Reachy Mini robots dance beside you, in
            virtual and real life, in places around Stanford. The full case study is on its way.
          </p>
          <div className="cs-hero__media">
            <img src={`${M}/thumb-placeholder-7ee13e6b.jpg`} alt="Reachoreo in VR: the player's avatar dances with a coach in a mirrored studio, between two Reachy Mini robots" />
          </div>
        </div>
      </header>
    </main>
  );
}

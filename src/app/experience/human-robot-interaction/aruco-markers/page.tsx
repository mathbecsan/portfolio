import type { Metadata } from "next";
import type { CSSProperties } from "react";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section, SectionNav } from "@/components/CaseStudy";
import MarkerGame from "./MarkerGame";
import PhotoHunt from "./PhotoHunt";
import { Anatomy, HeroRoom } from "./Extras";
import { PHOTOS } from "./data";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Bit by Bit — a mini game about designing ArUco markers, from office hours with Yalcin and a photo walk round the
 * Stanford Robotics Center (SRC). Look and feel after Charcuterie (charcuterie.elastiq.ch): electric blue, thin
 * white lines, a perspective room, the URL hash as the place you're in. Marker data in data.ts comes from OpenCV. */

export const metadata: Metadata = {
  title: "Bit by Bit — Mathias Becerra",
  description: "A 12-level puzzle game that teaches children to design ArUco markers: their parts, their data, how robots read them and where to put them. Inspired by markers around the Stanford Robotics Center.",
};

const SECTIONS = [
  { id: "origin", label: "Where it started" },
  { id: "play", label: "Play" },
  { id: "hunt", label: "Inspiration" },
  { id: "student-robotics", label: "Student Robotics" },
];

const FOUND = PHOTOS.reduce((n, p) => n + p.markers.length, 0);
const FAMILIES = new Set(PHOTOS.flatMap((p) => p.markers.map((m) => m.fam))).size;

const SR = "https://studentrobotics.org/docs/programming/vision/markers";

export default function BitByBit() {
  return (
    <main className="cs">
      <CaseStudyStyles />
      <SiteNav current="Projects" />

      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Bit by Bit" },
          ]} />
          <p className="cs-hero__eyebrow">Mini game · 2026 · Robot vision for kids</p>
          <h1>Bit <em>by</em> Bit</h1>
          <p className="cs-lede">
            Robots find their way around a room by reading little black and white squares called ArUco markers. After
            office hours with Yalcin, I went round the Stanford Robotics Center photographing every marker I could find.
            Inspired by them, I made a puzzle game that teaches children to design their own, step by step.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Game design, code, photos</dd></div>
            <div><dt>Inspired by</dt><dd>Office hours with Yalcin</dd></div>
            <div><dt>For</dt><dd>Children starting robotics</dd></div>
            <div><dt>Built with</dt><dd>Next.js, OpenCV for the photo detections</dd></div>
          </dl>
          <HeroRoom />
          <div className="cs-stats">
            <div className="cs-stat" style={{ "--c": "#8C92FF" } as CSSProperties}><b>{PHOTOS.length}</b><span>photos from around the SRC</span></div>
            <div className="cs-stat" style={{ "--c": "#3DF29B" } as CSSProperties}><b>{FOUND}</b><span>markers a camera found in them</span></div>
            <div className="cs-stat" style={{ "--c": "#F0EDE6" } as CSSProperties}><b>12</b><span>levels: anatomy, data, algorithm, places</span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      <Section id="origin" n={1} label="Where it started" title="A square a robot can read">
        <p className="cs-p">
          In office hours, Yalcin showed me how a robot camera finds a marker: first a dark square on a light
          background, then its four corners, then the pattern inside. Those corners tell the robot how far away the
          marker is and how it&apos;s tilted. The pattern tells it which marker it is. Once you know that, you start
          seeing markers everywhere in a robotics lab.
        </p>
        <p className="cs-p">
          So I went looking. I walked around the SRC with my phone and photographed markers on lab benches, robot arms,
          mobile bases and a bookshelf. Every marker has the same three layers, and each layer has a job:
        </p>
        <Anatomy />
      </Section>

      <Section id="play" n={2} label="Play" title="Bit by Bit: design a marker" tone="ink">
        <p className="cs-p">
          Twelve short levels in four chapters cover everything you need to design a marker yourself. <b>Anatomy</b>:
          the white border, the black frame and the bits. <b>Data</b>: IDs, turning, look-alikes and dictionaries.
          <b> Algorithm</b>: how a robot finds the square, straightens it and fixes a smudged bit. <b>Places</b>: size,
          where to stick it and how to print it. Yellow hints show what to change, and you can skip or come back to
          any level from the menu.
        </p>
        <MarkerGame />
      </Section>

      <Section id="hunt" n={3} label="Inspiration" title="Markers all round the SRC">
        <p className="cs-p">
          These photos aren&apos;t in the game. They&apos;re where the idea came from. Pick one and a robot camera scans it. The green outlines are real: I ran OpenCV&apos;s marker detector over
          every photo, trying every dictionary it knows. It found {`${FOUND} markers from ${FAMILIES} families`}: ArUco 6×6 on
          the arms, shelf and test sheet; AprilTag 36h11 on the mobile bases; and AprilTag 25h9 on the lab bench. The
          red dot is each marker&apos;s top-left corner, which is how the robot knows which way it&apos;s turned.
        </p>
        <PhotoHunt />
      </Section>

      <Section id="student-robotics" n={4} label="Student Robotics" title="From the game to a real robot" tone="cream">
        <p className="cs-p">
          <a href={SR} target="_blank" rel="noreferrer">Student Robotics</a> gives teams a robot kit whose camera reads
          markers placed around the arena. Their kit uses AprilTag 36h11, the same family as the SRC&apos;s mobile
          bases. These markers have 36 bits instead of 16, and any two differ in at least 11 of them, the same
          &ldquo;don&apos;t be a twin&rdquo; rule as level 5, only stricter. When their robot sees a marker, it reports its ID, its
          distance, its angles and its four corners, all worked out from the frame you closed in level 2.
        </p>
        <p className="cs-p">Their tips for markers that read well match the game&apos;s Places chapter:</p>
        <div className="cs-two">
          <div>
            <h3 className="cs-h3">Print at 100%</h3>
            <p className="cs-p">The robot works out distance from the marker&apos;s real size, so a page shrunk to fit gives wrong answers. Measure it after printing.</p>
            <h3 className="cs-h3">Keep it flat</h3>
            <p className="cs-p">Stick it on something rigid. A bent marker has bent edges, and the corners land in the wrong place.</p>
          </div>
          <div>
            <h3 className="cs-h3">Keep it clean</h3>
            <p className="cs-p">Torn or scuffed markers flip bits and break the frame. Reprint them.</p>
            <h3 className="cs-h3">Hold still</h3>
            <p className="cs-p">A photo taken while the robot moves is blurry, and blurry markers aren&apos;t found. Pause, then look.</p>
          </div>
        </div>
        <p className="cs-p" style={{ marginTop: 18 }}>
          Thanks to Yalcin for the office hours that started this. Look and feel after David Aerne&apos;s{" "}
          <a href="https://charcuterie.elastiq.ch/" target="_blank" rel="noreferrer">Charcuterie</a>.
        </p>
      </Section>
      <RobotScrollCompanion robot="reachy" accent="#6B73FF" sections={SECTIONS} />
    </main>
  );
}

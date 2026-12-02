import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, FullVideo, LoopVideo, Section, SectionNav, YouTubeFacade } from "@/components/CaseStudy";

/* Connection — case study.
 * Sources: CS344 group-project reflection, the behind-the-scenes script, the film
 * "The Circle" and the capture-day footage (Downloads/dance-robots&art-data sets).
 * Media (web versions) live in /public/case-studies/connection. */

export const metadata: Metadata = {
  title: "Connection — Mathias Becerra",
  description: "A motion-captured duet about two strangers finding a shared rhythm, turned into the short film The Circle and an explorable 3D world.",
};

const M = "/case-studies/connection";
const YOUTUBE_ID = "ZT0ZMpkVznA"; // short film demo

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "inspiration", label: "Inspiration" },
  { id: "story", label: "Story" },
  { id: "capture", label: "Capture" },
  { id: "prototypes", label: "Prototypes" },
  { id: "behind-the-scenes", label: "Behind the scenes" },
  { id: "reflection", label: "Reflection" },
];

const ARC = [
  { t: "Distance",         d: "A person sits at the edge of the space, unsure whether to join in.", c: "var(--charcoal)" },
  { t: "First contact",    d: "Another person reaches out.", c: "var(--bauhaus-red)" },
  { t: "Imitation",        d: "Hesitant, small movements — a search for a shared rhythm.", c: "var(--bauhaus-yellow)" },
  { t: "Belonging",        d: "As they grow comfortable, movements open up and reflect their styles, cultures and traditions.", c: "var(--bauhaus-blue)" },
  { t: "Ambivalence",      d: "Sometimes the one who reached out needs to be reached.", c: "var(--bauhaus-red)" },
  { t: "Sustained contact", d: "Somewhere in between, they stop being strangers.", c: "var(--bauhaus-yellow)" },
];

export default function ConnectionCaseStudy() {
  return (
    <main className="cs">
      <CaseStudyStyles />
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Connection" },
          ]} />
          <p className="cs-hero__eyebrow">Case study · 2026</p>
          <h1>Connection</h1>
          <p className="cs-lede">
            A motion-captured duet about two strangers finding a shared rhythm — turned into a short film,
            <em> The Circle</em>, and the start of an explorable 3D world.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Co-creator &amp; performer: concept, choreography, motion capture, film &amp; 3D prototypes</dd></div>
            <div><dt>Team</dt><dd>Mathias Becerra, Stephanie Zhao — with mocap support from Cayden (Movement Lab)</dd></div>
            <div><dt>Timeline</dt><dd>October 2026 · Stanford course group project</dd></div>
            <div><dt>Tools</dt><dd>Motion capture, TinyPilot, Blender, Claude (via MCP)</dd></div>
          </dl>
          <div className="cs-hero__media">
            <LoopVideo src={`${M}/hero-dance-dafb9352.mp4`} poster={`${M}/hero-dance-poster-56b7bd40.jpg`}
              label="Two glowing particle figures dance together in a circle of light" />
          </div>
          <div className="cs-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>5</b><span>motion-capture takes recorded on capture night</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>3</b><span>dance styles woven together: salsa, waltz and improvised rhythm</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}><b>2:44</b><span>short film, <em>The Circle — how strangers become us</em></span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview ───────────────────────────────────────────────── */}
      <Section id="overview" n={1} label="Overview" title={<>From a slightly ridiculous ambition to a story about belonging</>}>
        <p className="cs-p">
          I came into this project wanting to teach a humanoid robot a few Latin American dance steps. Underneath that
          ambition was something more personal: reconnecting with my culture — and with movement — through dance.
        </p>
        <p className="cs-p">
          With Stephanie Zhao, I performed an improvised duet in a motion-capture studio, then turned the recorded
          movement into several prototypes: screen-recorded explorations of the raw capture, a short film called
          <em> The Circle</em>, and an early 3D environment we built with Blender and Claude.
        </p>
      </Section>

      {/* ── 02 Inspiration ────────────────────────────────────────────── */}
      <Section id="inspiration" n={2} label="Inspiration" title="Two reasons to dance" tone="cream">
        <div className="cs-two">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <span className="cs-card__tag">Mathias</span>
            <p className="cs-p">
              I come from a family of artists in Peru — ceramists, origami folders and dancers. After a medical leave in which
              paralysis left me unable to move, coming back to Stanford I wanted to reconnect with movement through the dances
              and music my family practiced. Choosing dance meant bringing something I had lost back into the classroom.
            </p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
            <span className="cs-card__tag">Stephanie</span>
            <p className="cs-p">
              Salsa reminded Stephanie of Haruki Murakami&apos;s <em>Dance Dance Dance</em>, where the Sheep Man tells the narrator
              to keep dancing: even when it feels aimless, dancing is how you stay connected to the world. Together, those
              two ideas became a story about entering a new environment.
            </p>
          </div>
        </div>
        <p className="cs-p" style={{ marginTop: "clamp(28px, 4vw, 44px)" }}>
          There was also a question underneath: how much Latin American dance actually appears in the data used to train
          humanoid robots? Examples of robots dancing rumba or salsa are rare.
        </p>
        <div className="cs-hmw">
          <small>How might we</small>
          <p>…translate the rhythms I grew up with into movement data — and into a story people can feel about finding belonging?</p>
        </div>
      </Section>

      {/* ── 03 Story ──────────────────────────────────────────────────── */}
      <Section id="story" n={3} label="Story" title="The unfolding of a connection">
        <p className="cs-p">
          The piece explores how human connection develops despite uncertainty and isolation — what it means to find
          belonging through dance and spontaneity. It grew from a small play script into six beats:
        </p>
        <ol className="cs-arc">
          {ARC.map((a, i) => (
            <li key={a.t} style={{ "--c": a.c } as CSSProperties}>
              <b>{String(i + 1).padStart(2, "0")}</b><strong>{a.t}</strong><span>{a.d}</span>
            </li>
          ))}
        </ol>
        <div className="cs-captions" aria-label="Captions from the film">
          <p>“At first, they borrow each other’s words.”</p>
          <p>“Her step, then his. His, then hers.”</p>
          <p>“Somewhere in between, they stopped being strangers.”</p>
        </div>
      </Section>

      {/* ── 04 Capture ────────────────────────────────────────────────── */}
      <Section id="capture" n={4} label="Capture" title="Teaching a computer that I have limbs" tone="ink">
        <p className="cs-p">
          It was our first time using a motion-capture system. We spent a long time adjusting the markers on our suits so the
          system could build our skeletons — with the help of Cayden, a student in the Movement Lab. Capturing movement took
          patience before we could begin experimenting creatively.
        </p>
        <div className="cs-four">
          <Figure className="cs-portrait" caption="Adjusting markers on the suits before a take.">
            <LoopVideo src={`${M}/suit-up-8d347f34.mp4`} poster={`${M}/suit-up-poster-8459a521.jpg`} label="A marker being adjusted on a motion-capture suit" />
          </Figure>
          <Figure className="cs-landscape" caption="Calibrating a skeleton in a T-pose.">
            <LoopVideo src={`${M}/tpose-56921f0a.mp4`} poster={`${M}/tpose-poster-0d3326f5.jpg`} label="Mathias in a motion-capture suit holding a T-pose" />
          </Figure>
          <Figure className="cs-portrait" caption="Our skeletons appearing in TinyPilot.">
            <LoopVideo src={`${M}/skeleton-40a4bbb4.mp4`} poster={`${M}/skeleton-poster-eece5080.jpg`} label="Capture software showing a tracked skeleton on a monitor" />
          </Figure>
          <Figure className="cs-landscape" caption="Dancing in the capture space.">
            <LoopVideo src={`${M}/lab-dance-a4851084.mp4`} poster={`${M}/lab-dance-poster-efb7da43.jpg`} label="Two dancers in motion-capture suits dancing in the lab" />
          </Figure>
        </div>
        <blockquote className="cs-quote">
          <p>“There was something funny about needing so much preparation just to have a computer recognize that, yes, I possess limbs — and that I can dance.”</p>
          <cite>Mathias</cite>
        </blockquote>
        <p className="cs-p">
          Seeing our figures move on TinyPilot for the first time felt magical — like having our own avatars in a digital
          world. For a moment, my body felt free of the mobility challenges I had been living with.
        </p>
      </Section>

      {/* ── 05 Prototypes ─────────────────────────────────────────────── */}
      <Section id="prototypes" n={5} label="Prototypes" title="From data to film to world">
        <p className="cs-p">
          Capturing the movement was only the first step. I pushed us to try several prototypes — each one asking a different
          question of the same dance.
        </p>

        <div className="cs-proto" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
          <div>
            <span className="cs-proto__label">PROTOTYPE 01</span>
            <h3 className="cs-h3">Raw capture &amp; camera perspective</h3>
            <p className="cs-p">We screen-recorded the playback, shifted the camera to see the dance from new angles, and compared the real performance with its render side by side.</p>
            <ul className="cs-list">
              <li><b>What I learned:</b> recording a dance gives you material, but you still have to decide what someone should notice and feel while watching it.</li>
            </ul>
          </div>
          <Figure className="cs-landscape" caption="Side by side: the duet in the capture space and the same movement as light.">
            <LoopVideo src={`${M}/side-by-side-69288332.mp4`} poster={`${M}/side-by-side-poster-1d504fa4.jpg`} label="Real footage of the duet next to its particle render" />
          </Figure>
        </div>

        <div className="cs-proto" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
          <div>
            <span className="cs-proto__label">PROTOTYPE 02</span>
            <h3 className="cs-h3"><em>The Circle</em> — how strangers become us</h3>
            <p className="cs-p">
              A short film inspired by a scrapped concept for Disney&apos;s <em>Wish</em>, drawn to how relationships can help us find
              belonging and community when we lose hope. Two figures of light trade steps until they stop being strangers.
            </p>
            <ul className="cs-list">
              <li><b>Why film:</b> a story arc gave the improvised capture a shape someone else could follow.</li>
            </ul>
          </div>
          <YouTubeFacade id={YOUTUBE_ID} title="The Circle — short film" poster={`${M}/film-poster-3004d5f5.jpg`} />
        </div>

        <div className="cs-proto" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}>
          <div>
            <span className="cs-proto__label">PROTOTYPE 03 <span className="cs-status">Exploration</span></span>
            <h3 className="cs-h3">An explorable 3D world</h3>
            <p className="cs-p">
              We began imagining something more interactive than a film: a 3D animation of our movements that you could explore
              almost like a game. Using Claude connected to Blender through MCP, we experimented with customizing our avatars and
              moving between environments — a ball pit, a concert, a dance studio — along with lighting, camera angles and music.
            </p>
            <ul className="cs-list">
              <li><b>Why it appealed:</b> it made shaping light, camera and movement more visual and intuitive.</li>
              <li><b>Honest note:</b> apparently, once I get attached to an idea, I start adding entire locations.</li>
            </ul>
          </div>
          <Figure caption="A Blender render of the captured duet on two mannequins.">
            <img src={`${M}/render-mannequins-0efcf7dd.webp`} alt="Two mannequin figures dancing under starlight in a Blender render" loading="lazy" decoding="async" />
          </Figure>
        </div>
      </Section>

      {/* ── 06 Behind the scenes ──────────────────────────────────────── */}
      <Section id="behind-the-scenes" n={6} label="Behind the scenes" title="How it came together" tone="ink">
        <p className="cs-p">
          From the first discussion and suiting up, through capture night and the move between rooms, to the renders.
        </p>
        <FullVideo src={`${M}/behind-the-scenes-9a4871ac.mp4`} poster={`${M}/behind-the-scenes-poster-54a8f3e9.jpg`}
          label="Behind the scenes of Connection, narrated by Mathias and Stephanie" />
      </Section>

      {/* ── 07 Reflection ─────────────────────────────────────────────── */}
      <Section id="reflection" n={7} label="Reflection" title="Finding a shared rhythm" tone="cream">
        <ul className="cs-list" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
          <li><b>A script gives you something to return to.</b> Our performance was largely improvised — salsa, waltz and whatever rhythm we found together. That spontaneity felt good, but it also showed where we needed a clearer storyline.</li>
          <li><b>An idea can stay trapped in your own head.</b> I could feel the connection we wanted to portray; communicating it through coordinated movement, with a partner, was much harder.</li>
          <li><b>A feeling is only a beginning.</b> We still had to make choices together so someone else could understand it.</li>
          <li><b>Technical work can hold something personal.</b> I was learning to capture movement while deciding how much of my own relationship with movement to share.</li>
        </ul>
        <blockquote className="cs-quote">
          <p>“We were trying to show two people finding a shared rhythm while we were still learning how to find one ourselves.”</p>
          <cite>Mathias</cite>
        </blockquote>
        <p className="cs-p">
          I&apos;m proud of what we made — and attached to its awkwardness. The question that started it is still open: could the
          rhythms I grew up with become movement a humanoid robot can learn?
        </p>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Created &amp; performed by</h3><p>Mathias Becerra<br />Stephanie Zhao</p></div>
            <div><h3>Motion-capture support</h3><p>Cayden, Movement Lab</p></div>
            <div><h3>Music</h3><p>“Latin Salsa Caliente” — Alex Morgan<br />“Classic Waltz” (instrumental) — Lyrium</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/projects" className="cs-btn cs-btn--solid" transitionTypes={["nav-back"]}>All projects →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

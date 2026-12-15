import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, FullVideo, LoopVideo, Section, SectionNav, YouTubeFacade } from "@/components/CaseStudy";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Connection — case study, told in the order the work happened:
 * dance → motion-capture data → TinyPilot → Claude animation → Blender via MCP → final video.
 * Sources: capture-night phone footage (IMG_19xx), TinyPilot screen recordings, the Claude particle
 * film, Blender renders, the five-act play script, and the CS344 reflection.
 * Every clip is re-cut at 1280×720 (16:9) by scratchpad/cut_connection.sh, so all figures share one frame. */

export const metadata: Metadata = {
  title: "Connection — Mathias Becerra",
  description: "From a motion-captured duet to TinyPilot, a Claude-made particle film and Blender animation via MCP: how two strangers finding a shared rhythm became movement data, and then a story.",
};

const M = "/case-studies/connection";
const YOUTUBE_ID = "ZT0ZMpkVznA"; // "Final Video – CS344" (4:47)

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "inspiration", label: "Inspiration" },
  { id: "dance", label: "1 · Dance" },
  { id: "data", label: "2 · Mocap data" },
  { id: "tinypilot", label: "3 · TinyPilot" },
  { id: "claude", label: "4 · Claude" },
  { id: "blender", label: "5 · Blender" },
  { id: "final", label: "Final video" },
  { id: "reflection", label: "Reflection" },
];

const STAGES = [
  { n: 1, id: "dance", t: "Dance", c: "var(--bauhaus-red)" },
  { n: 2, id: "data", t: "Mocap data", c: "var(--bauhaus-yellow)" },
  { n: 3, id: "tinypilot", t: "TinyPilot", c: "var(--bauhaus-blue)" },
  { n: 4, id: "claude", t: "Claude", c: "#F472B6" },
  { n: 5, id: "blender", t: "Blender + MCP", c: "var(--cream)" },
];

const ARC = [
  { t: "Distance",          d: "One person sits at the edge of the space, unsure whether to join in.", c: "var(--charcoal)" },
  { t: "First contact",     d: "The other reaches out.", c: "var(--bauhaus-red)" },
  { t: "Imitation",         d: "Small, hesitant moves while they look for a shared rhythm.", c: "var(--bauhaus-yellow)" },
  { t: "Belonging",         d: "As they relax, the moves open up and show their own styles and traditions.", c: "var(--bauhaus-blue)" },
  { t: "Ambivalence",       d: "Sometimes the one who reached out needs to be reached.", c: "var(--bauhaus-red)" },
  { t: "Sustained contact", d: "Somewhere in between, they stop being strangers.", c: "var(--bauhaus-yellow)" },
];

const ACTS = [
  { n: "I", t: "Reaching", s: "The party", d: "Closed rings of light: other people's circles, already full." },
  { n: "II", t: "Echo", s: "The classroom", d: "He copies her a beat behind, like copying from the board." },
  { n: "III", t: "Voice", s: "The court", d: "The center circle becomes theirs; he adds a move of his own." },
  { n: "IV", t: "Absence", s: "The sidelines", d: "Roles reverse: she rests, he reaches." },
  { n: "V", t: "Us", s: "No setting", d: "Everything drifts away until only the circle is left." },
];

type Clip = { v: string; p: string; cap: string; alt: string };
const clip = (name: string, v: string, p: string, cap: string, alt: string): Clip =>
  ({ v: `${M}/${name}-${v}.mp4`, p: `${M}/${name}-poster-${p}.jpg`, cap, alt });

function Clips({ items, cols = 3 }: { items: Clip[]; cols?: 2 | 3 }) {
  return (
    <div className={`cn-grid cn-grid--${cols}`}>
      {items.map((c) => (
        <Figure key={c.v} className="cs-landscape" caption={c.cap}>
          <LoopVideo src={c.v} poster={c.p} label={c.alt} />
        </Figure>
      ))}
    </div>
  );
}

/* The band between stages: what this step taught us, and why it led to the next one. */
function Bridge({ learned, next, to }: { learned: ReactNode; next: ReactNode; to: string }) {
  return (
    <aside className="cn-bridge" aria-label={`What we learned, leading to ${to}`}>
      <div><small>What we learned</small><p>{learned}</p></div>
      <span className="cn-bridge__arrow" aria-hidden="true">→</span>
      <div><small>So next: {to}</small><p>{next}</p></div>
    </aside>
  );
}

function StageTag({ n }: { n: number }) {
  return (
    <ol className="cn-track" aria-label={`Stage ${n} of ${STAGES.length}`}>
      {STAGES.map((s) => (
        <li key={s.n} className={s.n === n ? "is-on" : s.n < n ? "is-done" : ""} style={{ "--c": s.c } as CSSProperties}>
          <a href={`#${s.id}`}><b>{s.n}</b>{s.t}</a>
        </li>
      ))}
    </ol>
  );
}

export default function ConnectionCaseStudy() {
  return (
    <main className="cs cn">
      <CaseStudyStyles />
      <style>{CN_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Connection" },
          ]} />
          <p className="cs-hero__eyebrow">Case study · 2026 · Chapter 1 of the robot work</p>
          <h1>Connection</h1>
          <p className="cs-lede">
            Two strangers finding a shared rhythm. We danced a short scene in a motion-capture studio, then followed the
            data through TinyPilot, a particle film made with Claude, and Blender animation driven through MCP.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Co-creator &amp; performer: concept, choreography, motion capture, film &amp; 3D prototypes</dd></div>
            <div><dt>Team</dt><dd>Mathias Becerra, Stephanie Zhao, with mocap support from Cayden (Movement Lab)</dd></div>
            <div><dt>Timeline</dt><dd>October 2026 · Stanford course group project</dd></div>
            <div><dt>Tools</dt><dd>Optical motion capture, BVH, TinyPilot, Claude, Blender + MCP, Filmora</dd></div>
          </dl>
          <div className="cs-hero__media">
            <LoopVideo src={`${M}/hero-dance-dafb9352.mp4`} poster={`${M}/hero-dance-poster-56b7bd40.jpg`}
              label="Two glowing particle figures dance together in a circle of light" />
          </div>
          <div className="cs-stats cn-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>5</b><span>motion-capture takes on capture night</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>10</b><span>BVH skeleton files: 5 takes × 2 dancers</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}><b>2:44</b><span><em>The Circle</em>, the particle film made with Claude</span></div>
            <div className="cs-stat" style={{ "--c": "var(--cream)" } as CSSProperties}><b>5</b><span>stages, from dancing to Blender</span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview ───────────────────────────────────────────────── */}
      <Section id="overview" n={1} label="Overview" title="From a slightly ridiculous ambition to a story about belonging">
        <p className="cs-p">
          I came into this project wanting to teach a humanoid robot a few Latin American dance steps. Underneath that
          ambition was something more personal: reconnecting with my culture, and with movement, through dance.
        </p>
        <p className="cs-p">
          Robots learn to move from data, so the first job was to make some. With Stephanie Zhao, I danced a short scene
          in a motion-capture studio. Then we kept asking what the same movement could become. Each stage below
          answered one question and raised the next.
        </p>
        <ol className="cn-path" aria-label="The five stages">
          {STAGES.map((s) => (
            <li key={s.n} style={{ "--c": s.c } as CSSProperties}>
              <a href={`#${s.id}`}><b>{String(s.n).padStart(2, "0")}</b><span>{s.t}</span></a>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── 02 Inspiration ────────────────────────────────────────────── */}
      <Section id="inspiration" n={2} label="Inspiration" title="Two reasons to dance" tone="cream">
        <div className="cs-two">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <span className="cs-card__tag">Mathias</span>
            <p className="cs-p">
              I come from a family of artists in Peru: ceramists, origami folders and dancers. After a medical leave in which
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
          <p>…translate the rhythms I grew up with into movement data, and into a story people can feel about finding belonging?</p>
        </div>
      </Section>

      {/* ── Stage 1 · Dance ───────────────────────────────────────────── */}
      <Section id="dance" n={3} label="Stage 1 · Dance" title="Dancing a scene to make the data">
        <StageTag n={1} />
        <p className="cs-p">
          It was our first time with a motion-capture system. Before anyone could dance, we spent a long time placing
          markers on the suits and holding T-poses so the system could build our skeletons, with help from Cayden in the
          Movement Lab.
        </p>
        <Clips items={[
          clip("s1-markers", "8a7417aa", "d4162370", "Placing markers on the suits.", "Cayden adjusts a marker on Stephanie's motion-capture suit"),
          clip("s1-tpose", "7f35b5d0", "82f938e4", "Stephanie's calibration T-pose.", "Stephanie in a motion-capture suit holding a T-pose"),
          clip("s1-wide", "aea0d526", "13a91b41", "Mathias, ready to be tracked.", "Mathias in a motion-capture suit in the empty capture space"),
        ]} />
        <blockquote className="cs-quote">
          <p>“There was something funny about needing so much preparation just to have a computer recognize that, yes, I possess limbs, and that I can dance.”</p>
          <cite>Mathias</cite>
        </blockquote>
        <p className="cs-p">
          Then we danced. Instead of loose steps, we improvised a short scene (salsa, waltz and whatever rhythm we found
          together) around six beats:
        </p>
        <ol className="cs-arc">
          {ARC.map((a, i) => (
            <li key={a.t} style={{ "--c": a.c } as CSSProperties}>
              <b>{String(i + 1).padStart(2, "0")}</b><strong>{a.t}</strong><span>{a.d}</span>
            </li>
          ))}
        </ol>
        <Clips items={[
          clip("s1-duet", "a34102d3", "58fa0c80", "Distance: one of us waits on the floor.", "Mathias sits on the floor while Stephanie stands nearby"),
          clip("s1-reach", "6285a865", "a8a47a40", "First contact: she reaches out.", "Stephanie dances toward Mathias, who is still sitting"),
          clip("s1-together", "523a2c2e", "eeedefa3", "Belonging: dancing together.", "Mathias and Stephanie dance facing each other"),
        ]} />
        <h3 className="cs-h3 cn-h3">The full take, with sound</h3>
        <FullVideo src={`${M}/s1-full-take-a9bb74d8.mp4`} poster={`${M}/s1-full-take-poster-3839c3fa.jpg`}
          label="The full three-minute take of the duet in the capture space" />
        <Bridge to="the data"
          learned="Improvising felt good, but a story is what made the take worth keeping. Without the six beats it would have been three minutes of steps."
          next="Every move in that take was also being recorded as numbers. We had to find out what the system had actually captured." />
      </Section>

      {/* ── Stage 2 · Mocap data ──────────────────────────────────────── */}
      <Section id="data" n={4} label="Stage 2 · Mocap data" title="What the cameras actually recorded" tone="ink">
        <StageTag n={2} />
        <p className="cs-p">
          Cameras around the room track the reflective markers; the software turns them into a skeleton for each of us,
          frame by frame. On the monitor you can see the rays from each camera to each marker, and the bodies they
          solve for.
        </p>
        <Clips items={[
          clip("s1-floor", "e4ab1f17", "836fc322", "Both skeletons, solved live.", "Capture software showing two tracked skeletons on a grid"),
          clip("s2-rays", "83710acf", "e44baa19", "Camera rays locking onto markers.", "Green camera rays converge on a tracked skeleton"),
          clip("s2-calibrate", "97934ae2", "bf084054", "Checking the skeleton before a take.", "A monitor showing the capture software's skeleton setup"),
        ]} />
        <div className="cn-split">
          <Figure className="cs-landscape" caption="The capture monitor during a take.">
            <LoopVideo src={`${M}/s2-monitor-3d770352.mp4`} poster={`${M}/s2-monitor-poster-0514569e.jpg`} label="A large monitor showing camera rays on a tracked body" />
          </Figure>
          <div className="cn-data">
            <span className="cs-card__tag">What we took home</span>
            <dl>
              <div><dt>Takes</dt><dd>5</dd></div>
              <div><dt>Performers</dt><dd>2</dd></div>
              <div><dt>Files</dt><dd>10 BVH skeletons</dd></div>
              <div><dt>Size</dt><dd>≈ 276 MB</dd></div>
            </dl>
            <p>
              A BVH file is a skeleton (joint names and bone lengths) followed by one line of joint rotations per frame.
              No video, no faces: only how the bodies moved. That is the kind of data a robot could learn from.
            </p>
          </div>
        </div>
        <Bridge to="TinyPilot"
          learned="The data is just rotations. Nothing in it looks like dancing until you play it back on a body."
          next="We loaded the takes into TinyPilot to watch our skeletons move, and to compare them with the real footage." />
      </Section>

      {/* ── Stage 3 · TinyPilot ───────────────────────────────────────── */}
      <Section id="tinypilot" n={5} label="Stage 3 · TinyPilot" title="Watching our skeletons dance">
        <StageTag n={3} />
        <p className="cs-p">
          Seeing our figures move in TinyPilot for the first time felt magical, like having our own avatars in a digital
          world. For a moment, my body felt free of the mobility challenges I had been living with. We screen-recorded the
          playback, moved the camera around the dance, and put the real performance next to its skeleton.
        </p>
        <Clips cols={2} items={[
          clip("s3-side-a", "893c24ae", "be28bf7f", "Real vs. data: Stephanie on the left, her skeleton on the right.", "Split screen of Stephanie dancing and her tracked skeleton"),
          clip("s3-side-b", "e9263ddf", "5cddce50", "The same moment from both sides of the screen.", "Split screen of the room and the two skeletons in TinyPilot"),
          clip("s3-tinypilot", "ccb1ddab", "a7acedb9", "Playback in TinyPilot: one figure waits, one moves.", "Two skeletons in TinyPilot, one sitting and one standing"),
          clip("s3-angles", "c49b2db8", "731e67fb", "Scrubbing a take and changing the camera angle.", "TinyPilot window with a skeleton and the take timeline"),
        ]} />
        <Bridge to="Claude"
          learned="A recording gives you material, but you still have to decide what someone should notice and feel. Grey skeletons on a grid don't tell a story."
          next="We needed a visual language for the scene: light, color and setting. We wrote it as a five-act play and asked Claude to animate it." />
      </Section>

      {/* ── Stage 4 · Claude ──────────────────────────────────────────── */}
      <Section id="claude" n={6} label="Stage 4 · Claude" title="From a five-act play to a particle film" tone="cream">
        <StageTag n={4} />
        <p className="cs-p">
          We turned the take into a script, <em>The Circle: how strangers become us</em>. Each act places the same two bodies
          in a different place where strangers meet. With the play and our BVH files, we worked with Claude to write the code
          that rebuilds each dancer as a cloud of particles, with one color per person and one setting per act.
        </p>
        <ol className="cn-acts" aria-label="The five acts">
          {ACTS.map((a) => (
            <li key={a.n}><small>Act {a.n} · {a.s}</small><b>{a.t}</b><span>{a.d}</span></li>
          ))}
        </ol>
        <Clips items={[
          clip("s4-particles", "372b7e54", "94d9100f", "Our motion rebuilt as particles by Claude.", "Two particle figures, blue and gold, dancing"),
          clip("s4-strangers", "f920fa6e", "b9e0e604", "Act I: “Two strangers. One circle of light.”", "A gold figure in a ring of light and a small seated figure"),
          clip("s4-noleader", "71626e3d", "05fd37b4", "Act V: “No one leads now.”", "Blue and gold particle figures dancing in a circle"),
        ]} />
        <h3 className="cs-h3 cn-h3"><em>The Circle</em>, the full particle film</h3>
        <FullVideo src={`${M}/s4-the-circle-42521a37.mp4`} poster={`${M}/s4-the-circle-poster-3d4f63fb.jpg`}
          label="The Circle: a 2 minute 44 second particle film of the duet, made with Claude" />
        <div className="cs-captions" aria-label="Captions from the film">
          <p>“At first, they borrow each other’s words.”</p>
          <p>“Her step, then his. His, then hers.”</p>
          <p>“Somewhere in between, they stopped being strangers.”</p>
        </div>
        <Bridge to="Blender"
          learned="A story arc gave the improvised capture a shape someone else could follow. But a film is fixed: you watch it, you can't step into it."
          next="We wanted bodies with weight, and a scene you could explore almost like a game. So we connected Claude to Blender." />
      </Section>

      {/* ── Stage 5 · Blender via MCP ─────────────────────────────────── */}
      <Section id="blender" n={7} label="Stage 5 · Blender + MCP" title="Modeling our movement in Blender, through MCP" tone="ink">
        <StageTag n={5} />
        <p className="cs-p">
          With the Model Context Protocol (MCP), Claude can operate Blender directly: import a BVH file, rig it to a
          mannequin, place lights and cameras, and render, all from a conversation. Instead of clicking through menus,
          we described the scene and changed it in plain language.
        </p>
        <Clips cols={2} items={[
          clip("s5-blender-mcp", "3005df60", "6a516c09", "3D animation with Blender, driven through MCP.", "Two mannequins dancing in a Blender scene with warm and cool lights"),
          clip("s5-mannequins", "bfb2860a", "d149e843", "Our capture on two mannequins.", "Two mannequin figures dancing under starlight"),
        ]} />
        <div className="cn-keys">
          {[
            ["s5-key-f-00025-095be02e", "Distance: one waits on the floor."],
            ["s5-key-s-1023-fe69b536", "Reaching across the light."],
            ["s5-key-p-01710-38e8b17e", "Particles join the bodies."],
            ["s5-key-p-03105-391a8ce0", "Close enough to touch."],
          ].map(([f, c]) => (
            <Figure key={f} caption={c}><img src={`${M}/${f}.jpg`} alt={`Blender key frame: ${c}`} loading="lazy" decoding="async" /></Figure>
          ))}
        </div>
        <Clips cols={2} items={[
          clip("s5-embrace", "90e00985", "b87f3ae6", "The two figures close in.", "Two mannequins dancing close together among particles"),
          clip("s4-particles", "372b7e54", "94d9100f", "The same beat as particles, for comparison.", "Two particle figures dancing"),
        ]} />
        <ul className="cs-list" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}>
          <li><b>Why it worked:</b> shaping light, camera and movement in words was faster and more intuitive than the timeline.</li>
          <li><b>What we tried:</b> switching settings (a ball pit, a concert, a dance studio) along with lighting, camera angles and music.</li>
          <li><b>Honest note:</b> once I get attached to an idea, I start adding entire locations.</li>
        </ul>
        <Bridge to="the final video"
          learned="The same 276 MB of data became a skeleton, a particle film and a lit 3D scene. The movement was the constant; the medium was a choice."
          next="We edited every stage into one video for the course, from capture night to the Blender renders." />
      </Section>

      {/* ── Final video ───────────────────────────────────────────────── */}
      <Section id="final" n={8} label="Final video" title="Everything in one edit">
        <div className="cn-split cn-split--wide">
          <YouTubeFacade id={YOUTUBE_ID} title="Final Video – CS344" poster={`${M}/film-poster-3004d5f5.jpg`} />
          <div>
            <p className="cs-p">
              The final video (4:47) walks through the whole process: the idea, suiting up, capture night, TinyPilot,
              the particle film and the Blender animation.
            </p>
            <p className="cs-p">
              Below is our behind-the-scenes cut, narrated by Stephanie and me, from the first discussion and suiting up
              to the move between rooms and the renders.
            </p>
          </div>
        </div>
        <h3 className="cs-h3 cn-h3">Behind the scenes</h3>
        <FullVideo src={`${M}/behind-the-scenes-9a4871ac.mp4`} poster={`${M}/behind-the-scenes-poster-54a8f3e9.jpg`}
          label="Behind the scenes of Connection, narrated by Mathias and Stephanie" />
      </Section>

      {/* ── Reflection ────────────────────────────────────────────────── */}
      <Section id="reflection" n={9} label="Reflection" title="Finding a shared rhythm" tone="cream">
        <ul className="cs-list" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
          <li><b>A script gives you something to return to.</b> Our performance was largely improvised. That spontaneity felt good, but it also showed where we needed a clearer storyline.</li>
          <li><b>An idea can stay trapped in your own head.</b> I could feel the connection we wanted to portray; showing it through coordinated movement, with a partner, was much harder.</li>
          <li><b>A feeling is only a beginning.</b> We still had to make choices together so someone else could understand it.</li>
          <li><b>Technical work can hold something personal.</b> I was learning to capture movement while deciding how much of my own relationship with movement to share.</li>
        </ul>
        <blockquote className="cs-quote">
          <p>“We were trying to show two people finding a shared rhythm while we were still learning how to find one ourselves.”</p>
          <cite>Mathias</cite>
        </blockquote>
        <div className="cn-next">
          <div>
            <small>Where this led</small>
            <h3 className="cs-h3">From animated bodies to a robot in the room</h3>
            <p className="cs-p">
              Connection kept the movement on screen. The question that started it is still open: could the rhythms I
              grew up with become movement a robot can use? Next, I put a real robot, Reachy Mini, in front of people:
              it talks in their language, moves its head and antennas as it answers, reacts to a heartbeat and even talks
              to a second robot. That work is in the next case study, ending with what we explored and what we&apos;ll build next.
            </p>
            <Link href="/experience/human-robot-interaction/reachy-polyglot-science#explorations" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>
              Continue: Reachy × Polyglot Science →
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Created &amp; performed by</h3><p>Mathias Becerra<br />Stephanie Zhao</p></div>
            <div><h3>Motion-capture support</h3><p>Cayden, Movement Lab</p></div>
            <div><h3>Music</h3><p>“Latin Salsa Caliente”, Alex Morgan<br />“Classic Waltz” (instrumental), Lyrium</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/reachy-polyglot-science" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Next: Reachy × Polyglot Science →</Link>
          </div>
        </div>
      </section>
      <RobotScrollCompanion robot="reachy" accent="#E63329" sections={SECTIONS} />
    </main>
  );
}

const CN_CSS = `
  .cn-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  @media (max-width: 860px) { .cn-stats { grid-template-columns: 1fr 1fr; row-gap: 22px; } .cn-stats .cs-stat:nth-child(3) { padding-left: 0; border-left: 0; } }
  .cn-h3 { margin-top: clamp(36px, 5vw, 56px); }

  .cn-grid { display: grid; gap: clamp(12px, 1.6vw, 20px); margin: clamp(22px, 3vw, 32px) 0; }
  .cn-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .cn-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 900px) { .cn-grid--3 { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .cn-grid--3, .cn-grid--2 { grid-template-columns: 1fr; } }
  .cn .cs-fig__media video, .cn .cs-fig__media img { aspect-ratio: 16 / 9; object-fit: cover; width: 100%; display: block; }

  .cn-path { list-style: none; padding: 0; margin: clamp(26px, 4vw, 40px) 0 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
  @media (max-width: 760px) { .cn-path { grid-template-columns: 1fr 1fr; } }
  .cn-path a { display: grid; gap: 6px; padding: 14px 16px; border: 2px solid var(--ink); border-top: 6px solid var(--c); background: #FFFDF7; color: var(--charcoal); text-decoration: none; transition: transform 0.15s, box-shadow 0.15s; }
  .cn-path a:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--ink); }
  .cn-path b { font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(31,41,55,0.55); }
  .cn-path span { font-family: var(--font-body); font-size: 16px; font-weight: 800; }

  .cn-track { list-style: none; padding: 0; margin: 0 0 clamp(20px, 3vw, 28px); display: flex; flex-wrap: wrap; gap: 6px; }
  .cn-track a { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid currentColor; color: inherit; opacity: 0.45; text-decoration: none;
    font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
  .cn-track b { font-family: var(--font-geist-mono), monospace; }
  .cn-track .is-done a { opacity: 0.7; }
  .cn-track .is-on a { opacity: 1; background: var(--c); border-color: var(--c); color: var(--ink); }

  .cn-bridge { margin-top: clamp(36px, 5vw, 56px); display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: clamp(14px, 2.4vw, 32px); align-items: center;
    padding: clamp(18px, 2.6vw, 28px); border: 2px solid currentColor; border-left: 8px solid var(--bauhaus-red); }
  .cn-bridge small { display: block; font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.6; margin-bottom: 6px; }
  .cn-bridge p { margin: 0; font-family: var(--font-body); font-size: 16px; line-height: 1.55; }
  .cn-bridge__arrow { font-size: 28px; font-weight: 800; color: var(--bauhaus-red); }
  @media (max-width: 760px) { .cn-bridge { grid-template-columns: 1fr; } .cn-bridge__arrow { transform: rotate(90deg); justify-self: start; } }

  .cn-split { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: clamp(18px, 3vw, 36px); align-items: start; margin: clamp(22px, 3vw, 32px) 0; }
  .cn-split--wide { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); }
  @media (max-width: 900px) { .cn-split, .cn-split--wide { grid-template-columns: 1fr; } }
  .cn-data { padding: 20px 22px; border: 1px solid rgba(240,237,230,0.25); border-top: 6px solid var(--bauhaus-yellow); }
  .cn-data dl { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 14px 0; }
  .cn-data dt { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.6; }
  .cn-data dd { margin: 2px 0 0; font-family: var(--font-display); font-size: clamp(26px, 3vw, 36px); line-height: 1; color: var(--bauhaus-yellow); }
  .cn-data p { margin: 0; font-family: var(--font-body); font-size: 15px; line-height: 1.6; color: rgba(240,237,230,0.82); }

  .cn-acts { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
  .cn-acts li { padding: 16px 14px 0 0; display: grid; gap: 4px; align-content: start; }
  .cn-acts small { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); }
  .cn-acts b { font-family: var(--font-body); font-size: 17px; }
  .cn-acts span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.78); }
  @media (max-width: 900px) { .cn-acts { grid-template-columns: 1fr 1fr; row-gap: 18px; } }

  .cn-keys { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 16px); margin: clamp(22px, 3vw, 32px) 0; }
  @media (max-width: 900px) { .cn-keys { grid-template-columns: 1fr 1fr; } }

  .cn-next { margin-top: clamp(36px, 5vw, 56px); padding: clamp(22px, 3vw, 34px); border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 8px 8px 0 var(--bauhaus-red); }
  .cn-next small { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--bauhaus-red); }
  .cn-next .cs-h3 { margin-top: 6px; }
`;

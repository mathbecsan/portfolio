import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, LoopVideo, Section, SectionNav, YouTubeFacade } from "@/components/CaseStudy";
import { CameraRoll, SphereScore, VoiceIndex } from "./ParolaParts";
import { LANGS } from "./voices";

/* Pʰår̃ølâ p̚ar̃ádøxá — final project for MUSIC 19AX (Immersive Music Production and Performance),
 * Stanford Arts Intensive 2025. Sources: the YouTube video and its description (language and voice
 * credits), the MUSIC media folder (class, field trip, REAPER sessions, showcase; capture times
 * read from the files), the course page, and the source of the credited 3D Audio Visualiser. */

export const metadata: Metadata = {
  title: "Pʰår̃ølâ p̚ar̃ádøxá — Mathias Becerra",
  description: "An original soundtrack made of voices in 13 languages, mixed for headphones in REAPER during Stanford’s Arts Intensive (MUSIC 19AX), and shown through a 3D audio visualization.",
};

const M = "/case-studies/parola-paradoxa";
const TITLE = "Pʰår̃ølâ p̚ar̃ádøxá";
const VISUALIZER = "https://wrainf.github.io/3d-audio/";

const SECTIONS = [
  { id: "context", label: "Arts Intensive" },
  { id: "listen", label: "Listen" },
  { id: "voices", label: "Voices" },
  { id: "weeks", label: "Three weeks" },
  { id: "session", label: "The mix" },
  { id: "visual", label: "Visualization" },
  { id: "showcase", label: "Showcase" },
  { id: "reflection", label: "Reflection" },
];

const COURSE = [
  { t: "Produce", c: "var(--bauhaus-red)", d: "Recording, editing and mixing in a DAW, in CCRMA’s studios." },
  { t: "Spatialize", c: "var(--bauhaus-blue)", d: "Immersive, spatial mixing: placing sound around a listener instead of between two speakers." },
  { t: "Perform", c: "var(--bauhaus-yellow)", d: "Live and audiovisual performance, building toward a public final showcase." },
  { t: "Visit", c: "var(--ink)", d: "Trips off campus, including a working recording studio in San Francisco." },
];

const FLOW = [
  { t: "Voices", d: "Clips from speakers, Stanford students and recordings found online, one mono track each.", c: "var(--bauhaus-red)" },
  { t: "Encoders", d: "Tracks feed two spatial encoder buses (Mono-A, Mono-B) that place each voice around the listener.", c: "var(--bauhaus-blue)" },
  { t: "Binaural sum", d: "Everything folds down to one binaural stereo mix: 3D sound for two ears.", c: "var(--bauhaus-yellow)" },
  { t: "Headphones", d: "Which is why the video asks for headphones. On speakers, the placement collapses.", c: "var(--cream)" },
];

const HOW = [
  { n: "1", t: "Listen", d: "A Web Audio analyser takes the last 512 samples on every frame and splits them into 256 frequency bands." },
  { n: "2", t: "Split", d: "Bands 0–126 (roughly 0 to 12 kHz) give the swell: the loudest of them, eased by a power curve and scaled up. Bands 127–254 (12 to 24 kHz) give the ripple: their average, scaled." },
  { n: "3", t: "Warp", d: "A wireframe icosahedron of radius 20. Each vertex moves out by the swell, then up to ten times the ripple further, steered by simplex noise." },
];

/* The title, mark by mark: where each diacritic or letter is used. */
const GLYPHS = [
  { g: "Pʰ", n: "Modifier h", d: "Aspiration in the phonetic alphabet (IPA): a puff of air, as in Hindi’s aspirated consonants." },
  { g: "å", n: "Ring above", d: "A letter of its own in Danish, Norwegian and Swedish." },
  { g: "r̃", n: "Tilde", d: "A nasal sound in IPA; also Portuguese ã and one of Vietnamese’s tones." },
  { g: "ø", n: "Slashed o", d: "A Danish and Norwegian vowel; in IPA, a rounded front vowel." },
  { g: "â", n: "Circumflex", d: "French and Portuguese, and a separate letter in Vietnamese." },
  { g: "p̚", n: "No release", d: "IPA for a stop you don’t release, like the final p in Korean and Vietnamese." },
  { g: "á", n: "Acute", d: "Stress in Spanish and Portuguese; the rising tone in Vietnamese." },
];

function TitleGlyphs() {
  return (
    <div className="pp-glyphs">
      <p className="pp-glyphs__head">Reading the title</p>
      <ul>
        {GLYPHS.map((x) => (
          <li key={x.n}><span className="pp-glyphs__g" lang="und">{x.g}</span><b>{x.n}</b><p>{x.d}</p></li>
        ))}
      </ul>
      <p className="pp-glyphs__foot">Every mark is borrowed from a real writing system or from the phonetic alphabet.</p>
    </div>
  );
}

export default function ParolaParadoxaPage() {
  return (
    <main className="cs pp">
      <CaseStudyStyles />
      <style>{PP_CSS}</style>
      <SiteNav current="Projects" />

      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Music Production", href: "/experience/music-production" },
            { label: TITLE },
          ]} />
          <p className="cs-hero__eyebrow">Case study · Arts Intensive 2025 · Music production × Data visualization</p>
          <h1 className="pp-title" lang="und">{TITLE}</h1>
          <p className="cs-lede">
            More than a song, a listening experience. An original soundtrack made from language: extracts found on the
            internet, recordings from native speakers and Stanford students, thirteen languages in all. I cut and mixed it
            for headphones in REAPER and presented it through a 3D audio visualization.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Composition, editing and spatial mix; English and Japanese voice</dd></div>
            <div><dt>When</dt><dd>September 2025 · just over two weeks</dd></div>
            <div><dt>Course</dt><dd>MUSIC 19AX, Immersive Music Production and Performance · Stanford Arts Intensive</dd></div>
            <div><dt>Tools</dt><dd>REAPER, spatial encoders, binaural mix, 3D Audio Visualiser (credited below)</dd></div>
          </dl>
          <Figure caption="The video: the visualizer’s wireframe sphere, moving with the mix. Headphones on.">
            <YouTubeFacade id="XSzbCE3biy0" title={`MUSIC 19AX: ${TITLE}`} poster={`${M}/sphere-poster.webp`} cta="Listen with headphones" />
          </Figure>
          <div className="cs-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>13</b><span>languages, from Igbo and Quechua to Sinhala and Japanese</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>8</b><span>language families and six writing systems</span></div>
            <div className="cs-stat" style={{ "--c": "#7FB2E5" } as CSSProperties}><b>256</b><span>frequency bands that move the sphere, every frame</span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      <Section id="context" n={1} label="Arts Intensive" title="Three weeks of art school, before fall quarter">
        <p className="cs-p">
          Stanford’s Arts Intensive runs in the weeks before fall quarter. You take a single, project-based arts class
          in a small group, with campus faculty and visiting artists, and every level of experience is welcome. The program calls it “the closest you’ll get to being in an art college at Stanford.”
        </p>
        <p className="cs-p">
          I took MUSIC 19AX, <em>Immersive Music Production and Performance</em>. It puts music production,
          performance, audiovisual media and technology in one room: DAWs and Max, the studios at CCRMA (Stanford’s
          Center for Computer Research in Music and Acoustics), small projects along the way, and a public showcase at
          the end. <span className="pp-final">{TITLE}</span> was my final project.
        </p>
        <div className="pp-course">
          {COURSE.map((c) => (
            <div key={c.t} className="cs-card" style={{ "--c": c.c } as CSSProperties}>
              <h3 className="cs-h3">{c.t}</h3>
              <p className="cs-p">{c.d}</p>
            </div>
          ))}
        </div>
        <p className="pp-source">
          Program and course details: <a href="https://september.stanford.edu/artsintensive-2026/immersive-music-production-and-performance" target="_blank" rel="noopener noreferrer">Stanford Arts Intensive, Immersive Music Production and Performance <span aria-hidden="true">↗</span></a>
        </p>
      </Section>

      <Section id="listen" n={2} label="Listen" title="A song made of voices" tone="ink">
        <div className="pp-listen">
          <div>
            <p className="cs-p">
              The piece is built from speech. Voices are placed around your head and layered, so that thirteen
              languages become one piece of music. This is the first draft, the one I presented at the final showcase.
            </p>
            <ol className="pp-notes">
              <li><b>Headphones, full volume.</b> Loud enough to hear the space, without hurting your ears.</li>
              <li><b>Spanish subtitles.</b> Turn on the Spanish captions for full transcriptions of what is said.</li>
              <li><b>A first draft.</b> Made in two weeks and some days, while I was still learning.</li>
            </ol>
            <p className="cs-p">
              <a className="pp-link" href="https://www.youtube.com/watch?v=XSzbCE3biy0" target="_blank" rel="noopener noreferrer">Open on YouTube <span aria-hidden="true">↗</span></a>
            </p>
          </div>
          <TitleGlyphs />
        </div>
      </Section>

      <Section id="voices" n={3} label="Voices" title="Thirteen languages, and who gave them">
        <p className="cs-p">
          The voices came from three places: extracts found online, native speakers, and Stanford students, myself
          included. Group them by family or by writing system to see how far apart they sit.
        </p>
        <VoiceIndex />
        <div className="pp-credits">
          <h3 className="cs-h3">Language credits</h3>
          <p className="cs-p">As listed with the video. Thank you to every collaborator, and credit to each speaker.</p>
          <ul>
            {LANGS.map((l) => <li key={l.en}><b>{l.en}</b><span>{l.voice}</span></li>)}
          </ul>
          <p className="pp-source">Among others. I wanted more languages and recordings than the deadline allowed.</p>
        </div>
      </Section>

      <Section id="weeks" n={4} label="Three weeks" title="What the camera roll remembers" tone="cream">
        <p className="cs-p">
          The class moved fast. These are the moments I filmed, placed by when the phone recorded them.
        </p>
        <CameraRoll />
        <h3 className="cs-h3 pp-sub">1 · Field trip: Hyde Street Studios</h3>
        <p className="cs-p">
          A morning at Hyde Street Studios in San Francisco. An engineer walked us through the mic locker, played in the
          live room and sat us behind a large-format analog console.
        </p>
        <div className="pp-grid pp-grid--studio">
          <Figure caption="The album-cover mural outside the studio." className="pp-fig--tall">
            <img src={`${M}/studio-mural.webp`} width={1100} height={1467} alt="A wall covered in album covers beside a painted Hyde Street Studios sign" loading="lazy" decoding="async" />
          </Figure>
          <Figure caption="The mic locker." className="cs-portrait">
            <LoopVideo src={`${M}/studio-mics.mp4`} poster={`${M}/studio-mics-poster.jpg`} label="An engineer takes a microphone out of its case in a small room lined with cables" />
          </Figure>
          <Figure caption="A demo in the live room." className="cs-portrait">
            <LoopVideo src={`${M}/studio-liveroom.mp4`} poster={`${M}/studio-liveroom-poster.jpg`} label="An engineer plays electric guitar in a wood-panelled live room" />
          </Figure>
          <Figure caption="Behind the console in the control room." className="cs-landscape pp-fig--wide">
            <LoopVideo src={`${M}/studio-console.mp4`} poster={`${M}/studio-console-poster.jpg`} label="An engineer at a large analog mixing console with studio monitors and a screen" />
          </Figure>
        </div>
        <h3 className="cs-h3 pp-sub">2 · By the bay</h3>
        <div className="pp-grid pp-grid--bay">
          <Figure caption="San Francisco Bay, Sep 11." className="cs-landscape">
            <LoopVideo src={`${M}/bay.mp4`} poster={`${M}/bay-poster.jpg`} label="Waves roll in below a rocky point, with the San Francisco skyline across the water" />
          </Figure>
          <Figure caption="The Golden Gate from the hills, the same afternoon." className="pp-fig--tall">
            <img src={`${M}/golden-gate.webp`} width={1100} height={1467} alt="Looking over brush and the bay toward the Golden Gate Bridge under clouds" loading="lazy" decoding="async" />
          </Figure>
        </div>
        <h3 className="cs-h3 pp-sub">3 · Class</h3>
        <div className="pp-grid pp-grid--class">
          <Figure caption="Practising with an Omnichord in class, Sep 12." className="cs-portrait">
            <LoopVideo src={`${M}/class-omnichord.mp4`} poster={`${M}/class-omnichord-poster.jpg`} label="Students sit on carpeted steps in a dark studio while one plays an Omnichord" />
          </Figure>
          <div className="pp-aside">
            <p className="cs-p">
              Between trips, class was hands-on: listening together, trying instruments like the Omnichord, and learning
              how to move a sound around a room instead of just left and right.
            </p>
          </div>
        </div>
      </Section>

      <Section id="session" n={5} label="The mix" title="Inside the REAPER session">
        <p className="cs-p">
          I built the piece in REAPER. Each voice clip sits on its own mono track; the tracks feed spatial encoders,
          and the whole session folds down to a binaural mix in 48 kHz, 24-bit WAV. Most of the work was cutting:
          finding the one phrase in a long recording, then deciding where around the listener it should land.
        </p>
        <ol className="pp-flow" aria-label="Signal flow of the session">
          {FLOW.map((f, i) => (
            <li key={f.t} style={{ "--c": f.c } as CSSProperties}>
              <span className="pp-flow__n">{String(i + 1).padStart(2, "0")}</span>
              <b>{f.t}</b>
              <p>{f.d}</p>
            </li>
          ))}
        </ol>
        <div className="pp-grid pp-grid--session">
          <Figure caption="A late session, Sep 16: one phrase at a time." className="cs-portrait">
            <LoopVideo src={`${M}/editing.mp4`} poster={`${M}/editing-poster.jpg`} label="A laptop running REAPER, with blue audio clips on several tracks, in a dim hall at night" />
          </Figure>
          <div className="pp-aside">
            <p className="cs-p">
              Two nights before the showcase I filmed my laptop for more than twenty minutes: trimming clips, nudging
              them along the timeline, soloing one voice, then the next.
            </p>
            <p className="cs-p">
              Short clips sit on the top track and long beds of speech run underneath, so a single voice can step
              forward while the others keep talking.
            </p>
          </div>
        </div>
      </Section>

      <Section id="visual" n={6} label="Visualization" title="How the sphere listens" tone="ink">
        <p className="cs-p">
          The audio visualizer is not mine. The video uses the <a className="pp-link" href={VISUALIZER} target="_blank" rel="noopener noreferrer">3D Audio Visualiser <span aria-hidden="true">↗</span></a> by
          wrainf, an open-source Three.js page: load a file, click the ball, and a wireframe sphere moves with the
          sound. I read its code to understand what the sphere is actually showing.
        </p>
        <ol className="pp-how">
          {HOW.map((h) => (
            <li key={h.n}><span>{h.n}</span><b>{h.t}</b><p>{h.d}</p></li>
          ))}
        </ol>
        <p className="cs-p">
          So the sphere draws only two numbers. To see them, I ran the visualiser’s math on the opening of the piece,
          using the audio from my REAPER screen recording. Press play and the chart follows the music.
        </p>
        <SphereScore src={`${M}/session.mp4`} poster={`${M}/session-poster.jpg`} />
        <div className="pp-insight">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <h3 className="cs-h3">It breathes with the voices</h3>
            <p className="cs-p">The swell reacts to the loudest band under 12 kHz, where speech lives, so the sphere grows and settles with every entrance.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}>
            <h3 className="cs-h3">It rarely shakes</h3>
            <p className="cs-p">The ripple averages everything above 12 kHz, where voices carry little energy. For most of the opening the surface stays smooth, and only bright moments make it shiver.</p>
          </div>
        </div>
        <p className="pp-source pp-source--ink">
          Visualizer: 3D Audio Visualiser by wrainf (<a href="https://github.com/wrainf/3d-audio" target="_blank" rel="noopener noreferrer">github.com/wrainf/3d-audio</a>). Chart: the
          visualiser’s analysis re-run offline at 48 kHz on the session recording’s audio (25 s, averaged to 10 readings a second).
        </p>
      </Section>

      <Section id="showcase" n={7} label="Showcase" title="Played for an audience" tone="cream">
        <p className="cs-p">
          On September 18, Arts Intensive classes showed their work. For ours, the lights went down and the audience
          sat on the floor while the pieces played.
        </p>
        <div className="pp-grid pp-grid--show">
          <Figure caption="The final showcase, Sep 18." className="cs-portrait">
            <LoopVideo src={`${M}/showcase.mp4`} poster={`${M}/showcase-poster.jpg`} label="An audience sits on the floor of a dark room washed in blue light" />
          </Figure>
          <Figure caption="The listening room, set up for a concert the night before." className="pp-fig--tall">
            <img src={`${M}/listening-room.webp`} width={1100} height={1467} alt="A bright studio with a wooden floor, red chairs, hanging speakers and a whiteboard" loading="lazy" decoding="async" />
          </Figure>
          <Figure caption="Final presentation day across the program." className="cs-portrait">
            <LoopVideo src={`${M}/final-day.mp4`} poster={`${M}/final-day-poster.jpg`} label="A group in white shirts performs in a courtyard under stone arches" />
          </Figure>
        </div>
      </Section>

      <Section id="reflection" n={8} label="Reflection" title="A first draft, on purpose">
        <p className="cs-p">
          It was a lot for two weeks and some days. I wanted to add more languages and more recordings, and time ran out,
          so this is the draft I presented, and one I plan to come back to.
        </p>
        <p className="cs-p">
          Making music out of other people’s voices means asking for something personal. The credits matter as much as
          the mix, which is why every language on this page names who gave it. It is the same thread as my language
          work in <Link href="/experience/ai-governance-research/unicode-silicon">Unicode × SILICON</Link> and the
          multilingual robot in <Link href="/experience/human-robot-interaction/reachy-polyglot-science">Human-Centered Robotics</Link>:
          start with the people who speak the language.
        </p>
        <div className="pp-final-credits">
          <div><h3>Music &amp; mix</h3><p>Mathias Becerra: composition, editing and spatial mix in REAPER; English and Japanese voice.</p></div>
          <div><h3>Voices</h3><p>{LANGS.map((l) => `${l.en}: ${l.voice}`).join(" · ")} · and others.</p></div>
          <div><h3>Visualizer</h3><p>3D Audio Visualiser by wrainf. Not my work; used with credit.</p></div>
          <div><h3>Course</h3><p>MUSIC 19AX, Immersive Music Production and Performance. Stanford Arts Intensive, September 2025.</p></div>
        </div>
      </Section>
    </main>
  );
}

const PP_CSS = `
  .pp-title { font-family: "Times New Roman", Times, "Noto Serif", serif !important; font-weight: 400 !important; letter-spacing: 0 !important; text-transform: none !important; line-height: 1.15 !important; }
  .pp-final { font-family: "Times New Roman", Times, "Noto Serif", serif; font-size: 1.08em; }
  .pp .cs-hero .cs-fig { margin: 0 0 clamp(20px, 3vw, 32px); }
  .pp .cs-hero .cs-fig__media { border-color: rgba(240,237,230,0.15); }
  .pp-source { font-family: var(--font-geist-mono); font-size: 12px; line-height: 1.6; letter-spacing: 0.02em; color: rgba(13,13,13,0.62); margin: 18px 0 0; max-width: 760px; }
  .pp-source a { color: inherit; }
  .pp-source--ink { color: rgba(240,237,230,0.62); }
  .pp-link { color: inherit; font-weight: 700; text-underline-offset: 3px; }
  .pp-sub { margin-top: clamp(36px, 5vw, 56px); }

  .pp-course { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: clamp(24px, 3vw, 36px); }
  @media (max-width: 900px) { .pp-course { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .pp-course { grid-template-columns: 1fr; } }

  .pp-listen { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 48px); align-items: start; }
  @media (max-width: 900px) { .pp-listen { grid-template-columns: 1fr; } }
  .pp-notes { list-style: none; counter-reset: n; padding: 0; margin: 20px 0; display: grid; gap: 12px; }
  .pp-notes li { counter-increment: n; position: relative; padding-left: 40px; font-family: var(--font-body); font-size: 16px; line-height: 1.6; }
  .pp-notes li::before { content: counter(n); position: absolute; left: 0; top: 1px; width: 26px; height: 26px; display: grid; place-items: center; background: var(--bauhaus-yellow); color: var(--ink); font-weight: 800; font-size: 13px; }

  .pp-glyphs { border: 2px solid rgba(240,237,230,0.25); padding: 18px 18px 14px; }
  .pp-glyphs__head { margin: 0 0 10px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--bauhaus-yellow); }
  .pp-glyphs ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 0; }
  .pp-glyphs li { display: grid; grid-template-columns: 56px 110px minmax(0, 1fr); gap: 12px; align-items: baseline; padding: 9px 0; border-top: 1px solid rgba(240,237,230,0.14); }
  @media (max-width: 520px) { .pp-glyphs li { grid-template-columns: 48px minmax(0, 1fr); } .pp-glyphs li p { grid-column: 2; } }
  .pp-glyphs__g { font-family: "Times New Roman", Times, "Noto Serif", serif; font-size: 30px; line-height: 1; color: var(--cream); }
  .pp-glyphs li b { font-family: var(--font-body); font-size: 13px; letter-spacing: 0.04em; }
  .pp-glyphs li p { margin: 0; font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(240,237,230,0.78); }
  .pp-glyphs__foot { margin: 10px 0 0; font-family: var(--font-geist-mono); font-size: 11px; line-height: 1.5; color: rgba(240,237,230,0.6); }

  .pp-voices { margin-top: clamp(20px, 3vw, 28px); }
  .pp-voices__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 18px; }
  .pp-voices__bar span { font-family: var(--font-geist-mono); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; margin-right: 6px; }
  .pp-voices__bar button { font: 800 12px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; padding: 11px 14px; border: 2px solid var(--ink); background: transparent; color: var(--ink); cursor: pointer; }
  .pp-voices__bar button[aria-pressed="true"] { background: var(--ink); color: var(--cream); }
  .pp-voices__bar button:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 2px; }
  .pp-voices__rows { display: flex; flex-wrap: wrap; gap: 22px 12px; align-items: flex-start; }
  .pp-voices__row { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .pp-voices__label { margin: 0; display: flex; justify-content: space-between; align-items: baseline; gap: 14px; padding: 8px 0 0; border-top: 2px solid var(--ink); font-family: var(--font-body); font-size: 14px; }
  .pp-voices__label span { font-family: var(--font-geist-mono); font-size: 13px; }
  .pp-voices__tiles { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 2px; }
  .pp-tile { width: 156px; display: grid; align-content: start; gap: 2px; padding: 12px 14px; background: var(--ink); color: var(--cream); }
  @media (max-width: 520px) { .pp-tile { width: calc(50vw - 24px); } }
  .pp-tile__native { font-size: 22px; line-height: 1.25; font-family: var(--font-body); }
  .pp-tile__en { font-family: var(--font-geist-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--bauhaus-yellow); }
  .pp-tile__voice { font-family: var(--font-body); font-size: 13px; color: rgba(240,237,230,0.78); }
  .pp-credits { margin-top: clamp(32px, 4vw, 48px); padding-top: 24px; border-top: 2px solid var(--ink); }
  .pp-credits ul { list-style: none; padding: 0; margin: 12px 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 28px; }
  @media (max-width: 900px) { .pp-credits ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .pp-credits ul { grid-template-columns: 1fr; } }
  .pp-credits li { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(13,13,13,0.15); font-family: var(--font-body); font-size: 15px; }
  .pp-credits li span { text-align: right; color: rgba(13,13,13,0.75); }

  .pp-roll { margin: clamp(20px, 3vw, 32px) 0 8px; }
  .pp-roll__axis { position: relative; height: 64px; margin: 0 14px 18px; border-bottom: 2px solid var(--ink); }
  .pp-roll__tick { position: absolute; bottom: -22px; transform: translateX(-50%); font-family: var(--font-geist-mono); font-size: 11px; color: rgba(13,13,13,0.6); }
  .pp-roll__tick::before { content: ""; position: absolute; left: 50%; top: -8px; width: 1px; height: 6px; background: rgba(13,13,13,0.4); }
  .pp-roll__dot { position: absolute; bottom: -14px; transform: translateX(-50%); width: 26px; height: 26px; display: grid; place-items: center; background: var(--bauhaus-red); color: #fff; font: 800 12px/1 var(--font-body); border: 2px solid var(--cream); }
  .pp-roll__month { position: absolute; left: 0; top: 0; font-family: var(--font-geist-mono); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; }
  .pp-roll__list { list-style: none; padding: 0; margin: 36px 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 2px; }
  @media (max-width: 1000px) { .pp-roll__list { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .pp-roll__list { grid-template-columns: 1fr; } }
  .pp-roll__list li { position: relative; padding: 14px 14px 16px; background: var(--paper); border-top: 4px solid var(--bauhaus-red); }
  .pp-roll__n { font: 800 12px/1 var(--font-body); color: var(--bauhaus-red); }
  .pp-roll__when { margin: 6px 0 0; font-family: var(--font-geist-mono); font-size: 11px; line-height: 1.5; }
  .pp-roll__t { margin: 6px 0 0; font-family: var(--font-body); font-size: 16px; font-weight: 800; }
  .pp-roll__s { margin: 4px 0 0; font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(13,13,13,0.75); }

  .pp-grid { display: grid; gap: 12px; margin-top: 18px; align-items: start; }
  .pp-grid .cs-fig { margin: 0; }
  .pp-grid--studio { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .pp-grid--studio .pp-fig--wide { grid-column: 1 / -1; }
  .pp-grid--bay { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
  .pp-grid--class, .pp-grid--session { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); align-items: center; }
  .pp-grid--class .cs-fig, .pp-grid--session .cs-fig { max-width: 380px; }
  .pp-grid--show { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .pp-fig--tall img { aspect-ratio: 9 / 16; object-fit: cover; width: 100%; height: auto; display: block; }
  .pp-grid--bay .pp-fig--tall img { aspect-ratio: auto; }
  @media (max-width: 760px) {
    .pp-grid--studio, .pp-grid--show { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pp-grid--bay, .pp-grid--class, .pp-grid--session { grid-template-columns: 1fr; }
    .pp-grid--class .cs-fig, .pp-grid--session .cs-fig { max-width: none; }
    .pp-grid--show > :last-child { grid-column: 1 / -1; }
  }
  .pp-aside .cs-p:first-child { margin-top: 0; }

  .pp-flow { list-style: none; padding: 0; margin: clamp(20px, 3vw, 32px) 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2px; counter-reset: f; }
  @media (max-width: 900px) { .pp-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .pp-flow { grid-template-columns: 1fr; } }
  .pp-flow li { position: relative; padding: 16px 18px 18px; background: var(--ink); color: var(--cream); border-top: 6px solid var(--c); }
  .pp-flow li:not(:last-child)::after { content: "→"; position: absolute; right: 10px; top: 12px; font-family: var(--font-body); font-weight: 800; color: rgba(240,237,230,0.5); }
  .pp-flow__n { font-family: var(--font-geist-mono); font-size: 11px; color: rgba(240,237,230,0.6); }
  .pp-flow b { display: block; margin-top: 6px; font-family: var(--font-body); font-size: 17px; }
  .pp-flow p { margin: 6px 0 0; font-family: var(--font-body); font-size: 14px; line-height: 1.55; color: rgba(240,237,230,0.82); }

  .pp-how { list-style: none; padding: 0; margin: clamp(20px, 3vw, 28px) 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; }
  @media (max-width: 900px) { .pp-how { grid-template-columns: 1fr; } }
  .pp-how li { padding: 18px; border: 2px solid rgba(240,237,230,0.25); }
  .pp-how span { display: inline-grid; place-items: center; width: 26px; height: 26px; background: var(--bauhaus-yellow); color: var(--ink); font: 800 13px/1 var(--font-body); }
  .pp-how b { display: block; margin-top: 10px; font-family: var(--font-body); font-size: 17px; }
  .pp-how p { margin: 6px 0 0; font-family: var(--font-body); font-size: 15px; line-height: 1.6; color: rgba(240,237,230,0.82); }

  .pp-score { margin-top: clamp(20px, 3vw, 32px); }
  .pp-score__top { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: clamp(20px, 3vw, 40px); align-items: center; }
  @media (max-width: 760px) { .pp-score__top { grid-template-columns: 1fr; } }
  .pp-score__video { margin: 0; }
  .pp-score__video video { width: 100%; aspect-ratio: 4 / 5; display: block; background: #000; border: 2px solid rgba(240,237,230,0.2); }
  .pp-score__video figcaption { margin-top: 8px; font-family: var(--font-geist-mono); font-size: 12px; line-height: 1.5; color: rgba(240,237,230,0.65); }
  .pp-score__readout { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 10px 32px; align-items: center; }
  @media (max-width: 520px) { .pp-score__readout { grid-template-columns: 1fr; } }
  .pp-mini { grid-row: span 3; width: 220px; overflow: visible; max-width: 100%; height: auto; aspect-ratio: 1; justify-self: center; }
  .pp-mini__rest { fill: none; stroke: rgba(240,237,230,0.25); stroke-width: 0.5; stroke-dasharray: 1.5 1.5; }
  .pp-mini__wire { fill: none; stroke: rgba(240,237,230,0.35); stroke-width: 0.45; }
  .pp-mini__edge { fill: none; stroke: var(--cream); stroke-width: 1.1; stroke-linejoin: round; }
  .pp-score__time { margin: 0; font-family: var(--font-geist-mono); font-size: 13px; letter-spacing: 0.08em; color: rgba(240,237,230,0.7); }
  .pp-meter p { margin: 0; display: flex; justify-content: space-between; align-items: baseline; font-family: var(--font-body); }
  .pp-meter p span { font-size: 12px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
  .pp-meter p b { font-family: var(--font-geist-mono); font-size: 20px; font-weight: 500; }
  .pp-meter__track { height: 8px; margin-top: 6px; background: rgba(240,237,230,0.12); }
  .pp-meter__track i { display: block; height: 100%; background: var(--cream); border-radius: 0 4px 4px 0; transition: width 0.08s linear; }
  .pp-meter--ripple .pp-meter__track i { background: var(--bauhaus-red); }
  .pp-meter small { display: block; margin-top: 4px; font-family: var(--font-body); font-size: 12px; color: rgba(240,237,230,0.6); }

  .pp-chart { margin-top: clamp(24px, 3vw, 36px); }
  .pp-chart__legend { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-bottom: 10px; font-family: var(--font-body); font-size: 13px; color: rgba(240,237,230,0.85); }
  .pp-chart__legend span { display: inline-flex; align-items: center; gap: 8px; }
  .pp-key { display: inline-block; width: 18px; }
  .pp-key--line { height: 2px; background: var(--cream); }
  .pp-key--band { height: 10px; background: rgba(230,51,41,0.55); }
  .pp-key--rest { height: 0; border-top: 2px dashed rgba(240,237,230,0.5); }
  .pp-chart__plot { position: relative; cursor: crosshair; touch-action: pan-y; outline: none; padding-left: 0; }
  .pp-chart__plot:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 4px; }
  .pp-chart__plot svg { display: block; width: 100%; height: clamp(200px, 26vw, 300px); }
  .pp-chart__grid { stroke: rgba(240,237,230,0.1); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .pp-chart__rest { stroke: rgba(240,237,230,0.5); stroke-width: 1.5; stroke-dasharray: 5 5; vector-effect: non-scaling-stroke; }
  .pp-chart__tick { stroke: rgba(240,237,230,0.4); vector-effect: non-scaling-stroke; }
  .pp-chart__band { fill: rgba(230,51,41,0.55); stroke: none; }
  .pp-chart__line { fill: none; stroke: var(--cream); stroke-width: 2; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .pp-chart__play { stroke: var(--bauhaus-yellow); stroke-width: 2; vector-effect: non-scaling-stroke; }
  .pp-chart__hover { stroke: rgba(240,237,230,0.6); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .pp-chart__dot { fill: var(--cream); stroke: var(--ink); stroke-width: 2; vector-effect: non-scaling-stroke; }
  .pp-chart__ylab { position: absolute; left: 0; transform: translateY(-50%); font-family: var(--font-geist-mono); font-size: 11px; color: rgba(240,237,230,0.6); pointer-events: none; }
  .pp-chart__xlab { position: absolute; bottom: 4px; transform: translateX(-50%); font-family: var(--font-geist-mono); font-size: 11px; color: rgba(240,237,230,0.6); pointer-events: none; }
  .pp-chart__tip { position: absolute; top: 4px; transform: translateX(-50%); display: grid; gap: 2px; padding: 8px 10px; background: var(--cream); color: var(--ink); font-family: var(--font-geist-mono); font-size: 12px; line-height: 1.4; pointer-events: none; white-space: nowrap; box-shadow: 0 6px 18px rgba(0,0,0,0.35); }
  .pp-chart__note { margin: 10px 0 0; font-family: var(--font-body); font-size: 13px; line-height: 1.55; color: rgba(240,237,230,0.65); }
  .pp-table { margin-top: 16px; }
  .pp-table summary { cursor: pointer; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
  .pp-table table { margin-top: 12px; border-collapse: collapse; font-family: var(--font-geist-mono); font-size: 12px; width: 100%; max-width: 560px; }
  .pp-table th, .pp-table td { text-align: right; padding: 6px 10px; border-bottom: 1px solid rgba(240,237,230,0.15); }
  .pp-table th:first-child, .pp-table td:first-child { text-align: left; }
  .pp-insight { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: clamp(28px, 4vw, 40px); }
  @media (max-width: 760px) { .pp-insight { grid-template-columns: 1fr; } }
  .pp-insight .cs-h3 { color: var(--ink); }

  .pp-final-credits { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2px; margin-top: clamp(32px, 4vw, 48px); }
  @media (max-width: 900px) { .pp-final-credits { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .pp-final-credits { grid-template-columns: 1fr; } }
  .pp-final-credits > div { padding: 18px; background: var(--ink); color: var(--cream); }
  .pp-final-credits h3 { margin: 0 0 8px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--bauhaus-yellow); }
  .pp-final-credits p { margin: 0; font-family: var(--font-body); font-size: 14px; line-height: 1.65; color: rgba(240,237,230,0.85); }
`;

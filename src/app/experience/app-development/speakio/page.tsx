import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section, SectionNav } from "@/components/CaseStudy";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";
import { DemoFacade, Funnel, RetentionChart, ScreenTabs, TapBars, type Screen } from "./SpeakParts";

/* The team's final CS377U report (PDF on Google Drive). */
const REPORT_URL = "https://drive.google.com/file/d/1pzS-4s1vZJouR5xv29dWkikBA2Skhwzg/view?usp=sharing";

/* Speak.io — case study.
 * Sources: the CS377U final report, field-study report, final presentation and user profiles (Spring 2026),
 * PostHog numbers as reported there, and iOS simulator screenshots of the field-study build.
 * Participants are described, never named; screens that show other people's names, faces or emails are left out. */

export const metadata: Metadata = {
  title: "Speak.io — Mathias Becerra",
  description: "Case study: Speak.io, an AI language-learning app you talk to. Generative research, Bauhaus app design, and a 14-day field study with 62 learners. Best Generative Research, CS377U at Stanford.",
};

const A = "/app-dev/sim";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "app", label: "The app" },
  { id: "study", label: "Field study" },
  { id: "results", label: "Results" },
  { id: "next", label: "What's next" },
  { id: "reflection", label: "Reflection" },
];

const QUESTIONS = [
  "Where can I practice full sentences without feeling judged?",
  "How do I rehearse the conversation I'm actually about to have: a hotel check-in, a doctor visit, an interview?",
  "How do I know I'm getting better at speaking, not just at quizzes?",
  "Why doesn't my language, like Quechua, show up in any of these apps?",
];

/* Anonymized from our user profiles. */
const PERSONAS = [
  { tag: "The career climber", who: "Graduate student · from China · Mandarin native", goal: "Professional English for business meetings and industry conversations.", need: "Role-specific practice: a coach, not a quiz.", c: "var(--bauhaus-blue)" },
  { tag: "The heritage speaker", who: "Undergraduate · from Peru · Quechua & Spanish native", goal: "Academic English, and to see indigenous languages represented.", need: "Vocabulary support before reading, adaptive correction with AI feedback.", c: "var(--bauhaus-red)" },
  { tag: "The everyday talker", who: "Graduate student · from China · Mandarin native", goal: "Casual, spontaneous English with friends.", need: "Immersive, personalized practice with real-time feedback.", c: "#E8A400" },
  { tag: "The technical learner", who: "Master's student · from Peru · Spanish native", goal: "Technical English for engineering, plus a third language.", need: "Topic-specific vocabulary and conversations tailored to their field.", c: "var(--ink)" },
];

const PRINCIPLES = [
  { t: "Feedback without feeling foolish", d: "Speaking is as emotional as it is cognitive. Correct after the turn, kindly, in writing, never as a red pen mid-sentence." },
  { t: "Rehearse real moments", d: "Practice should map to situations learners expect to face: checking into a hotel, ordering coffee, a job interview." },
  { t: "Many ways in", d: "Some learners want long AI sessions, some want scenarios, some want a human. One app, several on-ramps." },
  { t: "Make progress visible", d: "Transcripts, streaks and milestones turn \"am I improving?\" into something you can see." },
  { t: "Every language belongs", d: "Design for minoritized languages from the start, including Quechua, not as a later add-on." },
];

const DECISIONS = [
  {
    n: "01", t: "One app, several practice modes", c: "var(--bauhaus-red)",
    why: ["Our first six interviews split three ways: long AI sessions, real-life scenarios, real people.", "Combining AI tutor, scenarios, teachers, community, translation and vocabulary let us learn which mode each learner returned to."],
    not: ["An AI-only tutor", "A vocabulary-first drill loop"],
  },
  {
    n: "02", t: "Tutor personas, not one generic bot", c: "var(--bauhaus-blue)",
    why: ["Participants asked for a business coach, a career partner, a slang buddy.", "Career Coach, Close Friend and Storyteller each set a tone, so the same practice fits different moods and goals."],
    not: ["A single neutral tutor", "A full avatar builder before the basics worked"],
  },
  {
    n: "03", t: "Transcript and written feedback after every session", c: "#E8A400",
    why: ["Learners need feedback, but don't want feedback that makes them feel foolish.", "Correcting after the session keeps the conversation flowing, and the transcript becomes a record of progress."],
    not: ["Live corrections that interrupt mid-sentence", "A score with no explanation"],
  },
  {
    n: "04", t: "A Bauhaus visual language and a mascot", c: "var(--ink)",
    why: ["The first build was quiet cream and serif: elegant, but easy to forget.", "Bold primary shapes and Prism the chameleon (it changes colour, like a language learner) make it friendly for every age while staying clean."],
    not: ["A cartoon-heavy game look", "Keeping the minimal v1 style"],
  },
];

const BEFORE_AFTER = [
  { t: "Translate", v1: `${A}/v1-translate.webp`, v2: `${A}/translate.webp`, d: "From a plain dictionary to “Find the right word”: per-word AI notes, audio and romanization." },
  { t: "Practice live", v1: `${A}/v1-live.webp`, v2: `${A}/live.webp`, d: "Rooms became two clear choices: talk to an AI tutor, or find a real partner." },
  { t: "Scenarios", v1: `${A}/v1-scene.webp`, v2: `${A}/scene.webp`, d: "Branching scenes kept their film feel, now inside the app's shared colour system." },
];

const S = (n: string, title: string, d: string): Screen => ({ src: `${A}/${n}.webp`, title, d });
const SCREENS = [
  { label: "Practice", screens: [
    S("tutors", "Pick your tutor style", "Career Coach, Close Friend or Storyteller"),
    S("live", "Live with someone", "An AI tutor or a real partner"),
    S("moment", "Pick a moment", "Describe a real situation and rehearse it"),
    S("scene", "Walk into a scene", "Short branching films: choose what you'd say"),
    S("history", "Your past conversations", "Every session, with its transcript and feedback"),
  ] },
  { label: "Learn", screens: [
    S("translate", "Find the right word", "Translation with audio and romanization"),
    S("ainote", "AI note", "Tap a word: meaning, usage and examples"),
    S("vocab", "Build your vocabulary", "Wordbooks and a daily goal"),
    S("tasks", "Pick your tasks", "Build today's plan from every feature"),
  ] },
  { label: "Progress", screens: [
    S("welcome", "Welcome", "Prism the chameleon, in 50+ languages"),
    S("journey", "Your journey", "Streaks and practice calendar"),
    S("streak", "Streak broken", "…but progress never is"),
    S("badges", "Badges & tiers", "Bronze to Legend, earned by practising"),
    S("credits", "Your credits", "Earned daily, spent on AI and teachers"),
  ] },
  { label: "Teach", screens: [
    S("teacher", "Teacher mode", "The same app, switched to teaching"),
    S("teacher-profile", "Profile & schedule", "Languages, specialties and bio"),
    S("reminders", "Class reminders", "Notifications that respect your time"),
  ] },
];

const FEATURES = [
  { n: "1", t: "Home", d: "Daily plan, streak and quick launch" },
  { n: "2", t: "AI conversation", d: "Tutor personas with transcripts" },
  { n: "3", t: "Scenarios", d: "Hotel, café, doctor, interview" },
  { n: "4", t: "Teachers", d: "Book real people by language and time" },
  { n: "5", t: "Community", d: "Multilingual posts, auto-translated" },
  { n: "6", t: "Vocabulary", d: "Wordbooks and AI fill-in-the-blank" },
];

const METHODS = [
  { n: "62", t: "users tracked in PostHog", d: "Taps, screens, funnels, retention" },
  { n: "15", t: "contextual-inquiry participants", d: "9 in-person sessions" },
  { n: "6", t: "Zoom follow-ups", d: "Think-aloud and feature walkthroughs" },
  { n: "14", t: "days in the field", d: "May 15 – 29, 2026" },
];

const TIMELINE = [
  { d: "May 15", t: "Launch" }, { d: "May 22", t: "Check-in survey" }, { d: "May 24", t: "Peak: 138 opens" },
  { d: "May 26–28", t: "Zoom sessions" }, { d: "May 29", t: "Close" }, { d: "Jun 2", t: "Final showcase" },
];

const TAPS = [
  { label: "Home", v: 4917 }, { label: "Profile", v: 2940 }, { label: "Onboarding", v: 1867 }, { label: "Translate", v: 1303 },
  { label: "Rooms", v: 1091 }, { label: "Culture", v: 917 }, { label: "Teachers", v: 901 }, { label: "Forum post", v: 889 },
  { label: "Forum", v: 797 }, { label: "Teacher schedule", v: 732 },
];

const WORKING = [
  { t: "The all-in-one idea lands", q: "It feels friendly and complete — I didn't expect to find everything in one place.", who: "Quechua speaker learning Mandarin" },
  { t: "AI conversation brings people back", q: "It's like on-the-spot one-on-one tutoring — I can practice whenever I want without scheduling.", who: "Spanish speaker learning German" },
  { t: "Kind correction lowers the stakes", q: "It corrected me kindly — something my classmates never did. I didn't feel embarrassed making mistakes.", who: "International student practising interview English" },
  { t: "Transcripts are quietly loved", q: "Each session could form a notebook — I'd see how far I've come.", who: "Mandarin speaker learning English" },
  { t: "Per-word AI notes surprise people", q: "The AI notes are really good and intuitive — I didn't expect that level of detail from a translation tool.", who: "Hindi speaker learning Korean" },
  { t: "Community gives a reason to stay", q: "The community gives me more reasons to continue.", who: "Learner of Italian" },
];

const FRICTION = [
  { sev: "High", t: "The app forgot your language", d: "After logout or restart, the chosen language and level reset. 5+ users had to re-onboard." },
  { sev: "High", t: "Credits were opaque", d: "8 of 15 participants got confused or ran out mid-session. Costs weren't shown on buttons, and \"spending\" felt punishing." },
  { sev: "Medium", t: "Too much on the home screen", d: "“Too many things at 40% — I'd rather have 2–3 at 70%.” Two participants, independently." },
  { sev: "Medium", t: "The AI avatar felt uncanny", d: "Several users asked for an audio-only mode for lower-distraction practice." },
  { sev: "Low", t: "“Culture” was a vague label", d: "People didn't know what to expect. “Scenarios” or “Practice” says what it is." },
  { sev: "Low", t: "Onboarding bugs", d: "A broken back button and a sign-in error made a weak first impression before the core value." },
];

const TRADEOFFS = [
  { get: "Everything in one app", cost: "A crowded home screen and shallow first impressions", fix: "Cut home to four core actions: AI practice, scenarios, community, vocabulary" },
  { get: "A realistic AI avatar", cost: "Uncanny for some learners", fix: "Offer audio-only practice next to video" },
  { get: "Credits fund AI and teachers", cost: "Confusing and punishing", fix: "Show the cost on every button; frame credits as earned, not spent" },
  { get: "An open, multilingual community", cost: "A deliberately offensive test post slipped past moderation", fix: "Fix moderation and add safety review before opening live rooms and teaching" },
];

const NOW = [
  { t: "Keep language and level across every feature", d: "The highest-impact bug: choices must survive logout and restart.", e: "5+ users · contextual inquiry" },
  { t: "Redesign credits", d: "Show the cost before each action; reframe as earning.", e: "8/15 confused · surveys" },
  { t: "Simplify home to four actions", d: "Less breadth, more depth.", e: "“2–3 at 70%”" },
  { t: "Add a Learn step before vocabulary", d: "A short intro so drills have context.", e: "Low vocab taps · PostHog" },
  { t: "Invest in community depth", d: "Reply notifications, language-filtered feed, partner finding, and indigenous languages.", e: "2× Day-1 retention for engaged users" },
];

export default function SpeakIoCaseStudy() {
  return (
    <main className="cs sp">
      <CaseStudyStyles />
      <style>{SP_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="sp-hero">
        <span className="sp-hero__sun" aria-hidden="true" /><span className="sp-hero__sq" aria-hidden="true" /><span className="sp-hero__arc" aria-hidden="true" />
        <div className="sp-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "App Development", href: "/experience/app-development" },
            { label: "Speak.io" },
          ]} />
          <div className="sp-hero__grid">
            <div>
              <p className="sp-label"><span>Speak.io</span>Case study · CS377U · Stanford · 2026</p>
              <h1 className="sp-hero__title">Practice speaking.<br /><em>Build confidence.</em></h1>
              <p className="sp-hero__lede">
                <b>Speak.io</b> is an AI language-learning app you talk to: AI tutors, real-life scenarios, human teachers and a
                multilingual community in one place. I led UX research and front-end development, and we tested it with
                62 learners over 14 days.
              </p>
              <div className="sp-hero__ctas">
                <Link className="cs-btn cs-btn--solid" href="/experience/app-development/metrics">Impact metrics →</Link>
                <a className="cs-btn" href={REPORT_URL} target="_blank" rel="noopener noreferrer">Final project report ↗</a>
              </div>
              <ul className="sp-honors" aria-label="Honors">
                <li className="sp-award">
                  <span className="sp-award__icon" aria-hidden="true">★</span>
                  <span>
                    <small className="sp-award__tag">CS377U · Understanding Users · Spring 2026</small>
                    Best Generative Research Award &amp; Best Project in Class (triple tie), judged by an industry panel from Google, Inflection AI and the d.school
                  </span>
                </li>
                <li className="sp-award sp-award--grant">
                  <img className="sp-award__logo" src="/app-dev/stanford-accelerator-for-learning.webp" alt="Stanford Accelerator for Learning" width={800} height={275} loading="lazy" decoding="async" />
                  <span>
                    <small className="sp-award__tag">Grant · Summer 2026</small>
                    Learning Futures grant from the Stanford Accelerator for Learning
                  </span>
                </li>
              </ul>
            </div>
            <div className="sp-hero__phones" aria-hidden="true">
              <img className="sp-hero__phone sp-hero__phone--l" src={`${A}/tutors.webp`} alt="" />
              <img className="sp-hero__phone sp-hero__phone--c" src={`${A}/welcome.webp`} alt="" />
              <img className="sp-hero__phone sp-hero__phone--r" src={`${A}/ainote.webp`} alt="" />
            </div>
          </div>
          <dl className="sp-meta">
            <div><dt>Role</dt><dd>UX research lead &amp; front-end developer</dd></div>
            <div><dt>Team</dt><dd>Shuman Wang, Zikun Zhu &amp; me</dd></div>
            <div><dt>Timeline</dt><dd>Spring 2026 · field study May 15–29</dd></div>
            <div><dt>Platform</dt><dd>iOS &amp; Android · React Native, TypeScript, Expo</dd></div>
            <div><dt>Research</dt><dd>Interviews, contextual inquiry, PostHog analytics</dd></div>
          </dl>
          <ul className="sp-stats">
            <li style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>62</b><span>learners tracked in a 14-day field study</span></li>
            <li style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}><b>2×</b><span>Day-1 retention for learners who engaged socially</span></li>
            <li style={{ "--c": "#E8A400" } as CSSProperties}><b>8</b><span>languages being learned, by people from 6 countries</span></li>
          </ul>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview ───────────────────────────────────────────────── */}
      <Section id="overview" n={1} label="Overview" title="A complete loop, from warm-up to real conversation">
        <div className="sp-split">
          <div>
            <p className="cs-p">
              We built Speak.io because we have lived the problem. As international students, we know how much a second
              language shapes confidence, class participation, friendships and access to support. Most apps teach words;
              few teach you to hold a conversation.
            </p>
            <p className="cs-p">
              Speak.io brings several kinds of speaking practice into one app, each a different level of challenge, and
              gives you a transcript and kind written feedback after every session.
            </p>
          </div>
          <DemoFacade id="i_Wo3F2ZhFY" poster="/app-dev/demo-poster.jpg" />
        </div>
        <ol className="sp-loop" aria-label="Six features">
          {FEATURES.map((f) => <li key={f.t}><b>{f.n}</b><strong>{f.t}</strong><span>{f.d}</span></li>)}
        </ol>
      </Section>

      {/* ── 02 Problem ────────────────────────────────────────────────── */}
      <Section id="problem" n={2} label="Problem" title="Learners know the words, then freeze in the conversation" tone="cream">
        <div className="sp-split sp-split--top">
          <div>
            <p className="cs-p">
              A learner can ace a workbook and still freeze when checking into a hotel, asking for directions or introducing
              themselves to a colleague. Speaking is the hardest skill to practise alone: it needs a listener who answers back.
              Generative AI made that listener possible at scale for the first time.
            </p>
            <div className="cs-hmw">
              <small>How might we</small>
              <p>…give every learner a low-pressure place to speak full sentences, make mistakes, recover with gentle correction, and rehearse the conversations they&apos;re actually about to have?</p>
            </div>
          </div>
          <div>
            <h3 className="sp-h3">What learners kept asking</h3>
            <ol className="sp-qs">{QUESTIONS.map((q, i) => <li key={q}><b>{String(i + 1).padStart(2, "0")}</b>{q}</li>)}</ol>
          </div>
        </div>
      </Section>

      {/* ── 03 Research ───────────────────────────────────────────────── */}
      <Section id="research" n={3} label="Research" title="Who we designed for, and the rules we set">
        <p className="cs-p">
          We started from curriculum and instructional design: most apps lean on repetition, isolated grammar quizzes and
          quick gamified wins, which create a false sense of progress. Then we interviewed learners. Six generative
          interviews and our user profiles gave us four kinds of learner.
        </p>
        <div className="sp-personas">
          {PERSONAS.map((p) => (
            <article key={p.tag} className="sp-persona" style={{ "--c": p.c } as CSSProperties}>
              <span className="sp-persona__tag">{p.tag}</span>
              <p className="sp-persona__who">{p.who}</p>
              <dl><dt>Wants</dt><dd>{p.goal}</dd><dt>Needs</dt><dd>{p.need}</dd></dl>
            </article>
          ))}
        </div>
        <p className="sp-note">Personas are composites from our user profiles; names and photos stay private.</p>
        <h3 className="sp-h3">Five design principles</h3>
        <ol className="sp-principles">
          {PRINCIPLES.map((p, i) => <li key={p.t}><b>{String(i + 1).padStart(2, "0")}</b><strong>{p.t}</strong><span>{p.d}</span></li>)}
        </ol>
        <blockquote className="cs-quote">
          <p>“Learners need feedback, but they don&apos;t want feedback that makes them feel foolish.”</p>
          <cite>The insight behind every feature · generative interviews</cite>
        </blockquote>
      </Section>

      {/* ── 04 Design ─────────────────────────────────────────────────── */}
      <Section id="design" n={4} label="Design" title="Four decisions that shaped the app" tone="cream">
        <div className="sp-decisions">
          {DECISIONS.map((d) => (
            <article key={d.n} className="sp-decision" style={{ "--c": d.c } as CSSProperties}>
              <span className="sp-decision__n">Decision {d.n}</span>
              <h3>{d.t}</h3>
              <ul>{d.why.map((w) => <li key={w}>{w}</li>)}</ul>
              <p className="sp-decision__not"><small>Other options considered</small>{d.not.map((n) => <s key={n}>{n}</s>)}</p>
            </article>
          ))}
        </div>
        <h3 className="sp-h3">From v1 to the field-study build</h3>
        <p className="cs-p">The first prototype was calm cream and serif type. The redesign kept its structure and gave it a voice: primary shapes, bolder type and Prism the chameleon.</p>
        <div className="sp-ba">
          {BEFORE_AFTER.map((b) => (
            <figure key={b.t} className="sp-ba__item">
              <div className="sp-ba__pair">
                <div><span className="sp-ba__tag">v1</span><img src={b.v1} alt={`${b.t}, first prototype`} loading="lazy" decoding="async" /></div>
                <span className="sp-ba__arrow" aria-hidden="true">→</span>
                <div><span className="sp-ba__tag sp-ba__tag--v2">v2</span><img src={b.v2} alt={`${b.t}, redesigned`} loading="lazy" decoding="async" /></div>
              </div>
              <figcaption><b>{b.t}</b>{b.d}</figcaption>
            </figure>
          ))}
        </div>
        <div className="sp-brand">
          <img src="/app-dev/prism.webp" alt="Prism, the Speak.io chameleon mascot, built from red, yellow and blue shapes" loading="lazy" decoding="async" />
          <div>
            <h3 className="sp-h3">Meet Prism</h3>
            <p className="cs-p">A chameleon changes colour to fit in; a language learner does too. Prism is built from the same red, yellow, blue and black as the interface, so the mascot and the UI read as one system: gamified and minimal, but humanist.</p>
            <ul className="sp-swatches" aria-label="Brand colours">
              {[["#E63329", "Red"], ["#F0B100", "Yellow"], ["#1F4FBF", "Blue"], ["#141414", "Ink"], ["#F3EFE6", "Paper"]].map(([c, n]) => (
                <li key={c}><i style={{ background: c }} />{n}<code>{c}</code></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 05 The app ────────────────────────────────────────────────── */}
      <Section id="app" n={5} label="The app" title="Seventeen screens from the field-study build" tone="ink">
        <p className="cs-p">Screens from the iOS build our testers used. Pick an area; scroll sideways to see more.</p>
        <ScreenTabs groups={SCREENS} />
      </Section>

      {/* ── 06 Field study ────────────────────────────────────────────── */}
      <Section id="study" n={6} label="Field study" title="Fourteen days with real learners">
        <p className="cs-p">
          One question guided the study: how do real learners use Speak.io in their daily lives, and what makes them want
          to come back? We paired behavioural analytics, which show what people did, with contextual inquiry and interviews,
          which explain why.
        </p>
        <ul className="sp-methods">{METHODS.map((m) => <li key={m.t}><b>{m.n}</b><strong>{m.t}</strong><span>{m.d}</span></li>)}</ul>
        <ol className="sp-timeline" aria-label="Study timeline">
          {TIMELINE.map((t) => <li key={t.d}><small>{t.d}</small><b>{t.t}</b></li>)}
        </ol>
        <p className="sp-note">Participants included graduate students, working professionals, startup founders, UX researchers and software engineers, learning French, Spanish, Korean, Italian, Mandarin, German, Portuguese and Quechua. Testers were told exactly which interaction data we analysed.</p>
      </Section>

      {/* ── 07 Results ────────────────────────────────────────────────── */}
      <Section id="results" n={7} label="Results" title="What the numbers said, and what people told us" tone="cream">
        <div className="sp-charts">
          <figure className="sp-chart sp-chart--wide">
            <figcaption><b>Where people tapped</b><span>Total tap events by screen, May 15–29 · PostHog</span></figcaption>
            <TapBars rows={TAPS} note="Home and Profile dominate; social and commitment surfaces (rooms, teachers, forum) were visited but rarely acted on. 7,974 taps on other screens are grouped out." />
          </figure>
          <figure className="sp-chart">
            <figcaption><b>Onboarding completion</b><span>From opening the app to finishing onboarding</span></figcaption>
            <Funnel from={62} to={25} fromLabel="Opened the app" toLabel="Completed onboarding" />
            <p className="sp-chart__note">Median time to complete: about one minute. Nearly 60% never finished, and interviews pointed to early navigation and sign-in bugs.</p>
          </figure>
          <figure className="sp-chart">
            <figcaption><b>Retention by engagement</b><span>Share of users returning on each day</span></figcaption>
            <RetentionChart days={["Day 1", "Day 5", "Day 10"]} a={[61.1, 5.6, 12.5]} b={[34.2, 7.4, 12.5]}
              aLabel="Deeply engaged (n=12): posted, made a room or booked a teacher" bLabel="Light use (n=25): vocabulary or translation only" />
            <p className="sp-chart__note">The early gap is clear; it doesn&apos;t hold by Day 5. Groups are small, so one person moves a bar a lot. The honest read: social actions give people a reason to come back the next day.</p>
          </figure>
          <div className="sp-chart sp-peak">
            <b>138</b><span>app opens on the busiest day, May 24</span>
            <b>21</b><span>unique users that day</span>
            <b>18</b><span>translations a day at peak, the most-used standalone action</span>
          </div>
        </div>

        <h3 className="sp-h3">What&apos;s working</h3>
        <div className="sp-quotes">
          {WORKING.map((w, i) => (
            <figure key={w.t} className="sp-quote">
              <span className="sp-quote__n">{String(i + 1).padStart(2, "0")}</span>
              <b>{w.t}</b>
              <blockquote>“{w.q}”</blockquote>
              <figcaption>{w.who}</figcaption>
            </figure>
          ))}
        </div>

        <h3 className="sp-h3">Where it broke down</h3>
        <ul className="sp-friction">
          {FRICTION.map((f) => (
            <li key={f.t} className={`is-${f.sev.toLowerCase()}`}>
              <span className="sp-sev"><i aria-hidden="true">{f.sev === "High" ? "▲" : f.sev === "Medium" ? "■" : "●"}</i>{f.sev}</span>
              <b>{f.t}</b><span>{f.d}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── 08 What's next ────────────────────────────────────────────── */}
      <Section id="next" n={8} label="What's next" title="An evidence-based roadmap">
        <div className="sp-table" role="table" aria-label="Trade-offs">
          <div className="sp-table__row sp-table__head" role="row">
            <span role="columnheader">What you get</span><span role="columnheader">What it costs</span><span role="columnheader">How the next version handles it</span>
          </div>
          {TRADEOFFS.map((t) => (
            <div key={t.get} className="sp-table__row" role="row">
              <b role="cell">{t.get}</b><span role="cell">{t.cost}</span><span role="cell">{t.fix}</span>
            </div>
          ))}
        </div>
        <h3 className="sp-h3">Now: five near-term priorities</h3>
        <ol className="sp-now">
          {NOW.map((n, i) => <li key={n.t}><b>{i + 1}</b><strong>{n.t}</strong><span>{n.d}</span><em>{n.e}</em></li>)}
        </ol>
        <div className="cs-two sp-bets">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
            <span className="cs-card__tag">Long-term bet</span>
            <p className="cs-p"><b>An open teacher model.</b> Let any fluent speaker teach, with reviews, teaching history and specialties, lowering cost and widening language coverage beyond what AI alone can do.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <span className="cs-card__tag">Long-term bet</span>
            <p className="cs-p"><b>More indigenous languages.</b> Quechua was the language people asked for that no mainstream app offers. That is where Speak.io can matter most.</p>
          </div>
        </div>
      </Section>

      {/* ── 09 Reflection ─────────────────────────────────────────────── */}
      <Section id="reflection" n={9} label="Reflection" title="What I learned" tone="ink">
        <div className="cs-three sp-learned">
          <div><b>Breadth is a research tool, not a product</b><p>Shipping many features taught us which ones people came back for. The next version should commit to fewer, deeper ones.</p></div>
          <div><b>Instrument the question before the study</b><p>Four community events weren&apos;t tracked, so we couldn&apos;t answer our original retention question directly. Now I write the events from the hypothesis first.</p></div>
          <div><b>Trust is a feature</b><p>Forgotten settings, unclear credits and a moderation miss cost more goodwill than any missing feature. Reliability is UX.</p></div>
        </div>
        <blockquote className="cs-quote">
          <p>“It corrected me kindly. I didn&apos;t feel embarrassed making mistakes. That&apos;s rare.”</p>
          <cite>A tester, on why they kept practising</cite>
        </blockquote>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink sp-credits" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Team</h3><p>Shuman Wang · curriculum &amp; workflow design<br />Zikun Zhu · backend development<br />Mathias Becerra · UX research &amp; front-end</p></div>
            <div><h3>Course</h3><p>CS377U: Understanding Users<br />Stanford University · Spring 2026</p></div>
            <div><h3>Recognition</h3><p>Best Generative Research Award<br />Best Project in Class (triple tie)<br />Learning Futures grant, Stanford Accelerator for Learning</p></div>
          </div>
          <div className="cs-next">
            <Link href="/projects" className="cs-btn" transitionTypes={["nav-back"]}>← All projects</Link>
            <Link href="/experience/app-development" className="cs-btn" transitionTypes={["nav-back"]}>← App Development</Link>
            <Link href="/experience/human-robot-interaction/reachy-polyglot-science" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Next: Human-Centered Robotics →</Link>
          </div>
        </div>
      </section>
      <RobotScrollCompanion robot="prism" accent="#E63329" sections={SECTIONS} />
    </main>
  );
}

const SP_CSS = `
  .sp { --sp-paper: #F3EFE6; --sp-red: #E63329; --sp-yellow: #F0B100; --sp-blue: #1F4FBF; }
  .sp a:focus-visible, .sp button:focus-visible { outline: 3px solid var(--sp-blue); outline-offset: 3px; }

  /* hero */
  .sp-hero { position: relative; overflow: hidden; background: var(--sp-paper); color: var(--ink); padding: calc(var(--site-nav-h) + clamp(28px, 4vw, 52px)) var(--gutter) clamp(40px, 5vw, 64px); }
  .sp-hero__sun { position: absolute; width: clamp(220px, 30vw, 460px); aspect-ratio: 1; border-radius: 50%; background: var(--sp-yellow); right: -6%; top: -14%; }
  .sp-hero__sq { position: absolute; width: clamp(60px, 7vw, 110px); aspect-ratio: 1; background: var(--sp-red); left: 46%; top: 18%; }
  .sp-hero__arc { position: absolute; width: clamp(160px, 18vw, 280px); aspect-ratio: 2 / 1; border-radius: 999px 999px 0 0; background: var(--sp-blue); left: -4%; bottom: 0; }
  .sp-hero__inner { position: relative; max-width: 1200px; margin: 0 auto; }
  .sp-hero .crumbs { color: var(--ink); }
  .sp-hero__grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; margin-top: clamp(12px, 2vw, 24px); }
  @media (max-width: 900px) { .sp-hero__grid { grid-template-columns: 1fr; } .sp-hero__sq { display: none; } }
  .sp-label { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 16px; font: 700 12px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(20,20,20,0.7); }
  .sp-label span { padding: 5px 10px; background: var(--ink); color: var(--sp-paper); }
  .sp-hero__title { margin: 0; font: 400 clamp(54px, 7.6vw, 116px)/0.88 var(--font-display); text-transform: uppercase; letter-spacing: 0.01em; }
  .sp-hero__title em { font-style: normal; color: var(--sp-red); }
  .sp-hero__lede { margin: clamp(16px, 2vw, 24px) 0 0; max-width: 48ch; font: 400 clamp(17px, 1.5vw, 20px)/1.55 var(--font-body); }
  .sp-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(18px, 2.4vw, 28px); }
  .sp .cs-btn { border-color: var(--ink); color: var(--ink); transition: transform 0.14s, box-shadow 0.14s; }
  .sp .cs-btn--solid { background: var(--ink); color: var(--sp-paper); }
  .sp .cs-btn:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--sp-red); }
  .sp .cs-sec--ink .cs-btn, .sp-credits .cs-btn { border-color: var(--cream); color: var(--cream); }
  .sp .cs-sec--ink .cs-btn--solid, .sp-credits .cs-btn--solid { background: var(--sp-red); border-color: var(--sp-red); color: #fff; }
  .sp-honors { list-style: none; margin: clamp(18px, 2.4vw, 28px) 0 0; padding: 0; display: grid; gap: 14px; max-width: 58ch; }
  .sp-award { display: flex; gap: 14px; align-items: center; padding: 12px 16px; background: #fff; border: 2px solid var(--ink); box-shadow: 5px 5px 0 var(--sp-yellow);
    font: 600 14px/1.45 var(--font-body); transition: transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s cubic-bezier(0.22,1,0.36,1);
    animation: sp-honor 0.7s cubic-bezier(0.22,1,0.36,1) 0.35s backwards; }
  .sp-award--grant { box-shadow: 5px 5px 0 var(--sp-red); animation-delay: 0.5s; }
  .sp-award:hover { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 var(--sp-yellow); }
  .sp-award--grant:hover { box-shadow: 8px 8px 0 var(--sp-red); }
  .sp-award__icon { flex: none; color: var(--sp-red); font-size: 22px; line-height: 1; width: 28px; text-align: center; }
  .sp-award__logo { flex: none; width: clamp(96px, 9vw, 128px); height: auto; display: block; }
  .sp-award__tag { display: block; margin-bottom: 3px; font: 700 11px var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  @keyframes sp-honor { from { opacity: 0; transform: translateY(14px); } }
  @media (max-width: 480px) { .sp-award--grant { flex-direction: column; align-items: flex-start; } }
  @media (prefers-reduced-motion: reduce) { .sp-award { animation: none; transition: none; } }
  .sp-hero__phones { position: relative; height: clamp(380px, 42vw, 560px); }
  .sp-hero__phone { position: absolute; top: 50%; height: 92%; width: auto; border-radius: 28px; border: 6px solid #141414; background: #141414; box-shadow: 0 24px 50px rgba(0,0,0,0.25); animation: sp-float 7s ease-in-out infinite; }
  .sp-hero__phone--c { left: 50%; translate: -50% -50%; z-index: 2; height: 100%; }
  .sp-hero__phone--l { left: 4%; translate: 0 -46%; rotate: -8deg; animation-delay: -2.5s; }
  .sp-hero__phone--r { right: 4%; translate: 0 -46%; rotate: 8deg; animation-delay: -5s; }
  @keyframes sp-float { 50% { margin-top: -14px; } }
  @media (max-width: 560px) { .sp-hero__phone--l { left: -6%; } .sp-hero__phone--r { right: -6%; } }
  .sp-meta { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: clamp(32px, 4vw, 52px) 0 0; border-top: 2px solid var(--ink); background: rgba(243,239,230,0.85); }
  .sp-meta > div { padding: 14px 14px 0 0; }
  .sp-meta dt { font: 800 11px var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; color: rgba(20,20,20,0.55); margin: 0 0 6px; }
  .sp-meta dd { margin: 0; font: 400 15px/1.45 var(--font-body); }
  @media (max-width: 900px) { .sp-meta { grid-template-columns: 1fr 1fr; row-gap: 6px; } }
  .sp-stats { list-style: none; padding: 0; margin: clamp(24px, 3vw, 36px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 2vw, 24px); }
  @media (max-width: 700px) { .sp-stats { grid-template-columns: 1fr; } }
  .sp-stats li { padding: 16px 18px; background: #fff; border: 2px solid var(--ink); border-top: 8px solid var(--c); display: grid; gap: 4px; }
  .sp-stats b { font: 400 clamp(52px, 5.6vw, 80px)/0.9 var(--font-display); }
  .sp-stats span { font: 500 14px/1.45 var(--font-body); color: rgba(20,20,20,0.75); }

  /* shared */
  .sp-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
  .sp-split--top { align-items: start; }
  @media (max-width: 900px) { .sp-split { grid-template-columns: 1fr; } }
  .sp-h3 { margin: clamp(36px, 5vw, 56px) 0 clamp(14px, 2vw, 20px); font: 800 14px var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; }
  .sp-split .sp-h3 { margin-top: 0; }
  .sp-note { margin: 12px 0 0; font: 400 13.5px/1.55 var(--font-body); color: rgba(20,20,20,0.6); max-width: 80ch; }

  .sp-demo { position: relative; aspect-ratio: 16 / 9; background: #111; border: 3px solid var(--ink); box-shadow: 10px 10px 0 var(--sp-blue); }
  .sp-demo iframe, .sp-demo button { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; padding: 0; background: none; cursor: pointer; }
  .sp-demo img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sp-demo__play { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; background: var(--sp-red); color: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.3); transition: transform 0.2s; }
  .sp-demo__play svg { width: 34px; height: 34px; margin-left: 4px; }
  .sp-demo button:hover .sp-demo__play { transform: scale(1.08); }
  .sp-demo__label { position: absolute; left: 12px; bottom: 12px; padding: 6px 12px; background: var(--ink); color: var(--cream); font: 800 12px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }

  .sp-loop { list-style: none; padding: 0; margin: clamp(32px, 4vw, 48px) 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border: 2px solid var(--ink); }
  .sp-loop li { padding: 16px; display: grid; gap: 6px; align-content: start; background: #FFFDF7; }
  .sp-loop li + li { border-left: 1px solid rgba(20,20,20,0.18); }
  .sp-loop b { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: var(--sp-blue); color: #fff; font: 700 13px var(--font-geist-mono), monospace; }
  .sp-loop li:nth-child(3n+2) b { background: var(--sp-red); } .sp-loop li:nth-child(3n) b { background: var(--sp-yellow); color: var(--ink); }
  .sp-loop strong { font: 700 16px var(--font-body); }
  .sp-loop span { font: 400 14px/1.45 var(--font-body); color: rgba(20,20,20,0.72); }
  @media (max-width: 1000px) { .sp-loop { grid-template-columns: repeat(3, minmax(0, 1fr)); } .sp-loop li:nth-child(4) { border-left: 0; } .sp-loop li:nth-child(n+4) { border-top: 1px solid rgba(20,20,20,0.18); } }
  @media (max-width: 560px) { .sp-loop { grid-template-columns: 1fr 1fr; } .sp-loop li { border-left: 0 !important; } .sp-loop li:nth-child(n+3) { border-top: 1px solid rgba(20,20,20,0.18); } .sp-loop li:nth-child(even) { border-left: 1px solid rgba(20,20,20,0.18) !important; } }

  .sp-qs { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
  .sp-qs li { display: grid; grid-template-columns: 40px 1fr; gap: 12px; align-items: start; padding: 14px 16px; background: #fff; border: 2px solid var(--ink); font: 600 16px/1.45 var(--font-body); }
  .sp-qs b { font: 400 28px/1 var(--font-display); color: var(--sp-red); }

  .sp-personas { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); margin-top: clamp(20px, 3vw, 32px); }
  @media (max-width: 1000px) { .sp-personas { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .sp-personas { grid-template-columns: 1fr; } }
  .sp-persona { padding: 18px; background: #FFFDF7; border: 2px solid var(--ink); box-shadow: 6px 6px 0 var(--c); }
  .sp-persona__tag { display: inline-block; padding: 4px 10px; background: var(--c); color: #fff; font: 800 11px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }
  .sp-persona__who { margin: 12px 0 10px; font: 700 15px/1.4 var(--font-body); }
  .sp-persona dl { margin: 0; display: grid; gap: 4px; }
  .sp-persona dt { font: 800 10.5px var(--font-body); letter-spacing: 0.18em; text-transform: uppercase; color: rgba(20,20,20,0.5); margin-top: 6px; }
  .sp-persona dd { margin: 0; font: 400 14.5px/1.5 var(--font-body); }

  .sp-principles { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
  .sp-principles li { padding: 18px 16px 0 0; display: grid; gap: 6px; align-content: start; }
  .sp-principles li + li { padding-left: 16px; border-left: 1px solid rgba(20,20,20,0.18); }
  .sp-principles b { font: 400 34px/1 var(--font-display); color: var(--sp-blue); }
  .sp-principles strong { font: 700 16px/1.3 var(--font-body); }
  .sp-principles span { font: 400 14px/1.5 var(--font-body); color: rgba(20,20,20,0.75); }
  @media (max-width: 1000px) { .sp-principles { grid-template-columns: 1fr 1fr; row-gap: 20px; } .sp-principles li { padding-left: 0 !important; border-left: 0 !important; } }

  .sp-decisions { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 800px) { .sp-decisions { grid-template-columns: 1fr; } }
  .sp-decision { padding: clamp(18px, 2.2vw, 26px); background: #fff; border: 2px solid var(--ink); border-left: 10px solid var(--c); }
  .sp-decision__n { font: 700 12px var(--font-geist-mono), monospace; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(20,20,20,0.55); }
  .sp-decision h3 { margin: 6px 0 12px; font: 400 clamp(26px, 2.6vw, 36px)/0.95 var(--font-display); text-transform: uppercase; }
  .sp-decision ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font: 400 15px/1.55 var(--font-body); }
  .sp-decision__not { margin: 14px 0 0; display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: baseline; font: 400 14px var(--font-body); color: rgba(20,20,20,0.55); }
  .sp-decision__not small { width: 100%; font: 800 10.5px var(--font-body); letter-spacing: 0.18em; text-transform: uppercase; }
  .sp-decision__not s { text-decoration-thickness: 2px; text-decoration-color: var(--sp-red); }

  .sp-ba { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2.4vw, 32px); }
  @media (max-width: 900px) { .sp-ba { grid-template-columns: 1fr; max-width: 460px; } }
  .sp-ba__item { margin: 0; }
  .sp-ba__pair { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; }
  .sp-ba__pair > div { position: relative; }
  .sp-ba__pair img { width: 100%; aspect-ratio: 9 / 19.5; object-fit: cover; object-position: top; display: block; border-radius: 16px; border: 4px solid #141414; background: #141414; }
  .sp-ba__pair > div:first-child img { filter: saturate(0.85); }
  .sp-ba__tag { position: absolute; left: 8px; top: 8px; z-index: 1; padding: 2px 8px; background: #fff; border: 2px solid var(--ink); font: 800 11px var(--font-geist-mono), monospace; }
  .sp-ba__tag--v2 { background: var(--sp-yellow); }
  .sp-ba__arrow { font: 800 22px var(--font-body); color: var(--sp-red); }
  .sp-ba__item figcaption { margin-top: 12px; display: grid; gap: 4px; font: 400 14.5px/1.5 var(--font-body); color: rgba(20,20,20,0.78); }
  .sp-ba__item figcaption b { color: var(--ink); font-size: 16px; }
  .sp-brand { display: grid; grid-template-columns: minmax(180px, 0.8fr) minmax(0, 1.2fr); gap: clamp(20px, 4vw, 56px); align-items: center; margin-top: clamp(36px, 5vw, 56px); padding: clamp(20px, 3vw, 36px); background: #fff; border: 2px solid var(--ink); }
  @media (max-width: 760px) { .sp-brand { grid-template-columns: 1fr; } }
  .sp-brand img { width: 100%; height: auto; display: block; }
  .sp-brand .sp-h3 { margin-top: 0; }
  .sp-swatches { list-style: none; padding: 0; margin: 8px 0 0; display: flex; flex-wrap: wrap; gap: 10px 16px; }
  .sp-swatches li { display: flex; align-items: center; gap: 8px; font: 600 14px var(--font-body); }
  .sp-swatches i { width: 26px; height: 26px; border: 2px solid var(--ink); }
  .sp-swatches code { font: 500 12px var(--font-geist-mono), monospace; color: rgba(20,20,20,0.55); }

  /* screen tabs */
  .sp-tabs__bar { display: flex; flex-wrap: wrap; gap: 8px; margin: clamp(18px, 2.4vw, 28px) 0; }
  .sp-tabs__bar button { display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; background: transparent; border: 2px solid rgba(240,237,230,0.35); color: var(--cream); font: 800 13px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transition: background 0.2s, border-color 0.2s, color 0.2s; }
  .sp-tabs__bar button span { font: 600 11px var(--font-geist-mono), monospace; opacity: 0.6; }
  .sp-tabs__bar button:hover { border-color: var(--cream); }
  .sp-tabs__bar button.is-on { background: var(--sp-yellow); border-color: var(--sp-yellow); color: var(--ink); }
  .sp-rail { display: grid; grid-auto-flow: column; grid-auto-columns: clamp(190px, 19vw, 240px); gap: clamp(16px, 2vw, 28px); overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 4px 18px; scrollbar-width: thin; scrollbar-color: rgba(240,237,230,0.4) transparent; }
  .sp-phone { margin: 0; scroll-snap-align: start; animation: sp-in 0.5s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes sp-in { from { opacity: 0; transform: translateY(18px); } }
  .sp-phone__frame { border-radius: 30px; border: 7px solid #2a2a2a; background: #2a2a2a; overflow: hidden; box-shadow: 0 18px 40px rgba(0,0,0,0.45); transition: transform 0.3s cubic-bezier(0.22,1,0.36,1); }
  .sp-phone:hover .sp-phone__frame { transform: translateY(-6px); }
  .sp-phone__frame img { width: 100%; aspect-ratio: 1206 / 2622; display: block; object-fit: cover; }
  .sp-phone figcaption { margin-top: 12px; display: grid; gap: 3px; }
  .sp-phone figcaption b { font: 700 15px var(--font-body); color: var(--cream); }
  .sp-phone figcaption span { font: 400 13.5px/1.45 var(--font-body); color: rgba(240,237,230,0.65); }

  /* field study */
  .sp-methods { list-style: none; padding: 0; margin: clamp(20px, 3vw, 32px) 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
  @media (max-width: 900px) { .sp-methods { grid-template-columns: 1fr 1fr; } }
  .sp-methods li { padding: 18px; background: #FFFDF7; border: 2px solid var(--ink); display: grid; gap: 4px; }
  .sp-methods b { font: 400 clamp(52px, 5vw, 72px)/0.9 var(--font-display); color: var(--sp-blue); }
  .sp-methods li:nth-child(2) b { color: var(--sp-red); } .sp-methods li:nth-child(3) b { color: #C98A00; } .sp-methods li:nth-child(4) b { color: var(--ink); }
  .sp-methods strong { font: 700 15px var(--font-body); }
  .sp-methods span { font: 400 14px var(--font-body); color: rgba(20,20,20,0.65); }
  .sp-timeline { list-style: none; padding: 0; margin: clamp(28px, 4vw, 44px) 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 3px solid var(--ink); }
  .sp-timeline li { position: relative; padding: 20px 10px 0 0; }
  .sp-timeline li::before { content: ""; position: absolute; top: -10px; left: 0; width: 17px; height: 17px; border-radius: 50%; background: var(--sp-yellow); border: 3px solid var(--ink); }
  .sp-timeline li:nth-child(3)::before { background: var(--sp-red); width: 22px; height: 22px; top: -13px; }
  .sp-timeline small { font: 600 12px var(--font-geist-mono), monospace; color: rgba(20,20,20,0.6); }
  .sp-timeline b { display: block; margin-top: 4px; font: 700 15px var(--font-body); }
  @media (max-width: 760px) { .sp-timeline { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 28px; } }

  /* results */
  .sp-charts { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 900px) { .sp-charts { grid-template-columns: 1fr; } }
  .sp-chart { margin: 0; padding: clamp(18px, 2.2vw, 28px); background: #fff; border: 2px solid var(--ink); }
  .sp-chart--wide { grid-column: 1 / -1; }
  .sp-chart > figcaption { display: grid; gap: 4px; margin-bottom: 18px; }
  .sp-chart > figcaption b { font: 400 clamp(26px, 2.4vw, 34px)/1 var(--font-display); text-transform: uppercase; }
  .sp-chart > figcaption span { font: 400 13.5px var(--font-body); color: rgba(20,20,20,0.6); }
  .sp-chart__note { margin: 14px 0 0; font: 400 14px/1.55 var(--font-body); color: rgba(20,20,20,0.72); max-width: 90ch; }
  .sp-bars__row { display: grid; grid-template-columns: 140px minmax(0, 1fr) 56px; gap: 12px; align-items: center; padding: 4px 0; }
  .sp-bars__label { font: 600 14px var(--font-body); text-align: right; }
  .sp-bars__track { height: 20px; position: relative; }
  .sp-bars__track i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--sp-blue); border-radius: 0 4px 4px 0; transition: width 0.9s cubic-bezier(0.22,1,0.36,1); }
  .sp-bars__row:hover .sp-bars__track i { background: #163C93; }
  .sp-bars__v { font: 600 13px var(--font-geist-mono), monospace; color: rgba(20,20,20,0.75); }
  @media (max-width: 560px) { .sp-bars__row { grid-template-columns: 92px minmax(0, 1fr) 46px; gap: 8px; } .sp-bars__label { font-size: 12.5px; } }
  .sp-funnel { display: grid; gap: 18px; }
  .sp-funnel__step { display: grid; grid-template-columns: auto 1fr; align-items: baseline; gap: 4px 12px; }
  .sp-funnel__bar { grid-column: 1 / -1; grid-row: 2; height: 22px; background: #B9C8EC; border-radius: 0 4px 4px 0; transition: width 1s cubic-bezier(0.22,1,0.36,1); }
  .sp-funnel__bar--b { background: var(--sp-blue); }
  .sp-funnel__step b { font: 400 48px/0.9 var(--font-display); }
  .sp-funnel__step span:not(.sp-funnel__bar) { font: 600 14px var(--font-body); }
  .sp-ret__legend { display: grid; gap: 6px; margin-bottom: 14px; font: 500 13px/1.4 var(--font-body); color: rgba(20,20,20,0.8); }
  .sp-ret__legend span { display: flex; gap: 8px; align-items: flex-start; }
  .sp-ret__sw { flex: none; width: 14px; height: 14px; margin-top: 2px; border-radius: 3px; }
  .sp-ret__sw--a, .sp-ret__bar--a { background: var(--sp-blue); }
  .sp-ret__sw--b, .sp-ret__bar--b { background: #E8A400; }
  .sp-ret__plot { position: relative; height: 220px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 0 0 26px 34px; }
  .sp-ret__grid { position: absolute; left: 34px; right: 0; height: 0; border-top: 1px solid rgba(20,20,20,0.1); margin-bottom: 26px; }
  .sp-ret__grid em { position: absolute; left: -34px; top: -8px; font: 500 11px var(--font-geist-mono), monospace; font-style: normal; color: rgba(20,20,20,0.5); }
  .sp-ret__group { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; align-items: end; }
  .sp-ret__col { position: relative; height: 100%; display: flex; align-items: flex-end; justify-content: center; }
  .sp-ret__bar { width: min(100%, 38px); border-radius: 4px 4px 0 0; transition: height 0.9s cubic-bezier(0.22,1,0.36,1); }
  .sp-ret__val { position: absolute; left: 0; right: 0; text-align: center; font: 600 11.5px var(--font-geist-mono), monospace; transition: bottom 0.9s cubic-bezier(0.22,1,0.36,1); }
  .sp-ret__day { position: absolute; left: 0; right: 0; bottom: -24px; text-align: center; font: 700 12px var(--font-body); }
  .sp-peak { display: grid; grid-template-columns: auto 1fr; gap: 10px 16px; align-items: center; align-content: center; background: var(--ink); color: var(--cream); grid-column: 1 / -1; }
  @media (min-width: 901px) { .sp-peak { grid-template-columns: auto 1fr auto 1fr auto 1fr; } }
  .sp-peak b { font: 400 clamp(52px, 5vw, 72px)/0.9 var(--font-display); color: var(--sp-yellow); }
  .sp-peak span { font: 500 14.5px/1.4 var(--font-body); color: rgba(240,237,230,0.8); }
  @media (prefers-reduced-motion: reduce) { .sp-bars__track i, .sp-funnel__bar, .sp-ret__bar, .sp-ret__val, .sp-phone, .sp-hero__phone { transition: none !important; animation: none !important; } }

  .sp-quotes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
  @media (max-width: 900px) { .sp-quotes { grid-template-columns: 1fr; } }
  .sp-quote { margin: 0; padding: 18px 20px; background: #fff; border: 2px solid var(--ink); display: grid; gap: 8px; align-content: start; }
  .sp-quote__n { font: 400 30px/1 var(--font-display); color: var(--sp-red); }
  .sp-quote b { font: 700 16px var(--font-body); }
  .sp-quote blockquote { margin: 0; font: 500 15px/1.55 var(--font-body); }
  .sp-quote figcaption { font: 700 11px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(20,20,20,0.5); }
  .sp-friction { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0 clamp(20px, 3vw, 40px); border-top: 2px solid var(--ink); }
  @media (max-width: 800px) { .sp-friction { grid-template-columns: 1fr; } }
  .sp-friction li { display: grid; grid-template-columns: 96px 1fr; gap: 4px 14px; padding: 14px 0; border-bottom: 1px solid rgba(20,20,20,0.18); }
  .sp-friction li > b { font: 700 16px var(--font-body); }
  .sp-friction li > span:last-child { grid-column: 2; font: 400 14.5px/1.5 var(--font-body); color: rgba(20,20,20,0.75); }
  .sp-sev { grid-row: span 2; align-self: start; display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px; width: max-content; border: 2px solid var(--ink); font: 800 11px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .sp-sev i { font-style: normal; font-size: 9px; }
  .is-high .sp-sev { background: var(--sp-red); border-color: var(--sp-red); color: #fff; }
  .is-medium .sp-sev { background: var(--sp-yellow); border-color: var(--sp-yellow); }
  .is-low .sp-sev { background: #fff; }

  .sp-table { display: grid; border-top: 2px solid var(--ink); }
  .sp-table__row { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr) minmax(0, 1.2fr); gap: clamp(14px, 2vw, 28px); padding: 16px 0; border-bottom: 1px solid rgba(20,20,20,0.18); }
  .sp-table__head { padding: 10px 0; font: 800 11px var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; color: rgba(20,20,20,0.55); }
  .sp-table__row b { font: 700 16px var(--font-body); }
  .sp-table__row span { font: 400 15px/1.5 var(--font-body); color: rgba(20,20,20,0.8); }
  .sp-table__row span:last-child { color: var(--ink); font-weight: 600; }
  @media (max-width: 760px) { .sp-table__row { grid-template-columns: 1fr; gap: 4px; } .sp-table__head { display: none; } }
  .sp-now { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 1000px) { .sp-now { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .sp-now { grid-template-columns: 1fr; } }
  .sp-now li { padding: 16px; background: #FFFDF7; border: 2px solid var(--ink); display: grid; gap: 6px; align-content: start; }
  .sp-now b { width: 30px; height: 30px; display: grid; place-items: center; background: var(--ink); color: var(--cream); font: 700 13px var(--font-geist-mono), monospace; }
  .sp-now strong { font: 700 15.5px/1.3 var(--font-body); }
  .sp-now span { font: 400 14px/1.5 var(--font-body); color: rgba(20,20,20,0.75); }
  .sp-now em { font: 600 11.5px var(--font-geist-mono), monospace; font-style: normal; color: var(--sp-blue); }
  .sp-bets { margin-top: clamp(20px, 3vw, 32px); }

  .sp-learned > div { padding: 18px 20px; border: 2px solid rgba(240,237,230,0.25); display: grid; gap: 8px; align-content: start; }
  .sp-learned b { font: 700 17px/1.3 var(--font-body); color: var(--sp-yellow); }
  .sp-learned p { margin: 0; font: 400 15px/1.6 var(--font-body); color: rgba(240,237,230,0.82); }
`;

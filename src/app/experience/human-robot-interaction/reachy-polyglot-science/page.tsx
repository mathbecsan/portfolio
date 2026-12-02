import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, LoopVideo, Section, SectionNav } from "@/components/CaseStudy";
import MomentReel, { type Moment } from "./MomentReel";
import SurveyExplorer, { type SurveySection } from "./SurveyExplorer";

/* Reachy × Polyglot Science — case study.
 * Sources: Dec 1 2026 user sessions (Downloads/Videos of user interactin), transcribed locally
 * with Whisper and lightly cleaned; the participant questionnaire (Google Form); the Junín teaser
 * and Invivo Lab flyer; Reachoreo captures. Web media lives in /public/case-studies/reachy-polyglot.
 * To add Junín footage after the trip: drop clips in that folder and fill FIELD_NOTES below. */

export const metadata: Metadata = {
  title: "Reachy × Polyglot Science — Mathias Becerra",
  description: "Teaching science in every language with a robot companion: conversations, dances and reactions from our first Reachy Mini user sessions, on the way to rural schools in Junín, Peru.",
};

const M = "/case-studies/reachy-polyglot";
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeo7AXjboL0etGcy1vkmdc1AqCuJiqtw7xA9jmckkKpCWkxag/viewform";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "polyglot", label: "Polyglot Science" },
  { id: "build", label: "Building Reachy" },
  { id: "conversations", label: "Conversations" },
  { id: "body", label: "Body language" },
  { id: "dance", label: "Dance" },
  { id: "survey", label: "Survey" },
  { id: "learnings", label: "What we saw" },
  { id: "junin", label: "Next: Junín" },
];

/* ── Conversation moments (times are seconds into each web clip) ───────── */
const MOMENTS: Moment[] = [
  {
    id: "language-switch", title: "“Hablemos español”: asking Reachy to switch", theme: "Language", lang: "ES → EN → ES",
    blurb: "The participant asks in Spanish; Reachy first answers in English. One request later, it switches. Language was something to negotiate, not a setting.",
    src: `${M}/m-language-switch-f5246b1d.mp4`, poster: `${M}/m-language-switch-poster-4cd7208a.jpg`,
    lines: [
      { t: 0, who: "P", text: "…¿qué opinas acerca del sistema bancario en Perú?", en: "…what do you think about the banking system in Peru?" },
      { t: 1, who: "R", text: "I'll stick to English for now." },
      { t: 5, who: "R", text: "Since I'm a robot, I don't have opinions. But I'd be happy to look up recent trends for you." },
      { t: 12.5, who: "P", text: "Richie, let's speak Spanish. Hablemos español.", en: "Let's speak Spanish." },
      { t: 16.8, who: "R", text: "¡Claro que sí!", en: "Of course!" },
    ],
  },
  {
    id: "portuguese", title: "Drifting into Portuguese", theme: "Language", lang: "ES → PT",
    blurb: "Asked about fintech in Brazil, Reachy follows the topic into Portuguese. The participant laughs and calls it out; Reachy owns it.",
    src: `${M}/m-portuguese-03606299.mp4`, poster: `${M}/m-portuguese-poster-a623008f.jpg`,
    lines: [
      { t: 0.9, who: "P", text: "¿Cuál es su visión del ecosistema fintech en Brasil, por ejemplo?", en: "What's your view of Brazil's fintech ecosystem, for example?" },
      { t: 11, who: "R", text: "El ecosistema en Brasil es impresionante, liderando América Latina…", en: "Brazil's ecosystem is impressive, leading Latin America…" },
      { t: 26.5, who: "R", text: "…tornando o ambiente perfeito para inovação.", en: "…making it the perfect environment for innovation. (now in Portuguese)" },
      { t: 31.7, who: "P", text: "¿Qué es eso? ¿Es portugués? ¿Qué es eso?", en: "What's that? Is that Portuguese?" },
      { t: 36.6, who: "R", text: "¡Claro que sí! Puedo hablar varios idiomas.", en: "Of course! I can speak several languages." },
    ],
  },
  {
    id: "rural-peru", title: "How would you change education in Peru?", theme: "STEM", lang: "ES",
    blurb: "The question at the heart of Polyglot Science, asked to the robot we're bringing to Junín.",
    src: `${M}/m-rural-peru-9a2a671f.mp4`, poster: `${M}/m-rural-peru-poster-77c14117.jpg`,
    lines: [
      { t: 1.2, who: "P", text: "Si quiero cambiar la educación en el Perú, ¿cuáles son algunas de las palancas de alto impacto en una economía emergente?", en: "If I want to change education in Peru, what are some high-impact levers for an emerging economy?" },
      { t: 22.5, who: "R", text: "Podrías enfocarte en digitalizar las zonas rurales y capacitar a los docentes en nuevas tecnologías.", en: "You could focus on bringing digital access to rural areas and training teachers in new technologies." },
      { t: 32.7, who: "R", text: "También, vincular los currículos con las demandas reales del mercado laboral.", en: "Also, linking curricula to the real demands of today's job market." },
    ],
  },
  {
    id: "sources", title: "“¿Tienes algún paper?”: checking the robot's sources", theme: "Trust", lang: "ES",
    blurb: "Instead of accepting the answer, the participant asks where it came from. Reachy says it is summarizing trends, not citing a paper.",
    src: `${M}/m-sources-f0230c3d.mp4`, poster: `${M}/m-sources-poster-4f1c0cc3.jpg`,
    lines: [
      { t: 1, who: "P", text: "¿Tú lo dices con base a revisión de fuentes públicas? ¿Tienes algún paper que estés citando?", en: "Are you basing that on public sources? Is there a paper you're citing?" },
      { t: 17.5, who: "R", text: "Mi sugerencia viene de patrones generales de informes de organismos como el Banco Mundial y la UNESCO…", en: "My suggestion comes from general patterns in reports by organizations like the World Bank and UNESCO…" },
      { t: 28, who: "R", text: "No estoy citando un paper específico, sino sintetizando tendencias globales.", en: "I'm not citing a specific paper; I'm summarizing global trends." },
    ],
  },
  {
    id: "the-wheel", title: "“Tú sigues llevando el volante”: who decides?", theme: "Trust", lang: "ES",
    blurb: "The participant pushes on agency. Reachy's answer is the one we want every student in our workshops to hear.",
    src: `${M}/m-the-wheel-8d423e97.mp4`, poster: `${M}/m-the-wheel-poster-0148ef21.jpg`,
    lines: [
      { t: 1.4, who: "P", text: "Suena que vas a hacer el trabajo por mí.", en: "Sounds like you're going to do the work for me." },
      { t: 9.2, who: "R", text: "Yo hago el trabajo pesado de buscar y organizar la información, pero tú eres el cerebro que toma las decisiones.", en: "I do the heavy lifting of finding and organizing information, but you're the brain that makes the decisions." },
      { t: 18, who: "R", text: "Tú sigues llevando el volante.", en: "You're still at the wheel." },
      { t: 23.2, who: "P", text: "¿Y crees que tú, al tener más información, puedes tomar mejores decisiones que yo?", en: "And do you think that, with more information, you can make better decisions than me?" },
      { t: 31.3, who: "R", text: "Tengo más datos, pero no la experiencia y el juicio humano. Yo puedo darte el mapa, pero tú eres quien sabe hacia dónde caminar.", en: "I have more data, but not human experience and judgment. I can give you the map, but you're the one who knows where to walk." },
    ],
  },
  {
    id: "digital-concrete", title: "“El cemento se vuelve digital”: robots in construction", theme: "STEM", lang: "ES",
    blurb: "A civil-engineering student tests Reachy on their own field. A curious phrase becomes a real explanation when they ask a follow-up.",
    src: `${M}/m-digital-concrete-70c86fbc.mp4`, poster: `${M}/m-digital-concrete-poster-f3e4d2da.jpg`,
    lines: [
      { t: 0, who: "P", text: "¿Sabes de algunos casos de robótica dentro de ingeniería civil o construcción?", en: "Do you know any examples of robotics in civil engineering or construction?" },
      { t: 8, who: "R", text: "Sé que se usan robots para imprimir casas en 3D y drones para supervisar obras. Es fascinante ver cómo el cemento se vuelve digital.", en: "Robots are used to 3D-print houses and drones to supervise sites. It's fascinating to watch cement go digital." },
      { t: 19.4, who: "P", text: "¿El cemento se vuelve digital? ¿Cómo? Eso no lo he escuchado.", en: "Cement goes digital? How? I hadn't heard that." },
      { t: 26, who: "R", text: "Me refiero a la impresión 3D, donde un brazo robótico deposita capas de concreto siguiendo un plano.", en: "I mean 3D printing, where a robotic arm lays down layers of concrete following a plan." },
      { t: 37.4, who: "P", text: "También he escuchado que usan robots para monitorear condiciones estructurales, por ejemplo en puentes.", en: "I've also heard of robots monitoring structural conditions, for example on bridges." },
      { t: 48.5, who: "R", text: "Es mucho más eficiente enviar a un robot…", en: "It's much more efficient to send a robot…" },
    ],
  },
  {
    id: "roadmap", title: "“From zero, how do I build a robot?”", theme: "STEM", lang: "EN",
    blurb: "A student asks for a learning path. Reachy searches the web live, with its head bobbing while it thinks, and suggests where to start.",
    src: `${M}/m-roadmap-587ece1c.mp4`, poster: `${M}/m-roadmap-poster-099a3ee0.jpg`,
    lines: [
      { t: 0, who: "P", text: "Let's say I want to know from zero how I can design and create a robot. What courses here at Stanford do you recommend?" },
      { t: 13, who: "R", text: "I'll find the best introductory robotics courses at Stanford for you." },
      { t: 17, who: "note", text: "Reachy reads part of its own search query aloud while the tool runs." },
      { t: 31, who: "R", text: "I recommend looking into CS221 for AI or ME200 for robotics fundamentals. It's a great way to start." },
      { t: 39, who: "R", text: "Though I'm biased for anything that helps me understand my own circuits." },
    ],
  },
  {
    id: "ppm", title: "A technical question from the student's own course", theme: "STEM", lang: "EN",
    blurb: "The participant tests Reachy on something they are studying right now: Project Production Management.",
    src: `${M}/m-ppm-79304dda.mp4`, poster: `${M}/m-ppm-poster-050baadb.jpg`,
    lines: [
      { t: 0.4, who: "P", text: "Richie, another question. Let's change topics. I'm learning here at Stanford about Project Production Management…" },
      { t: 15.4, who: "P", text: "…does throughput have a direct relationship with work in process, WIP, according to this methodology?" },
      { t: 38.4, who: "R", text: "In the PPM methodology, higher WIP usually increases lead time, potentially choking throughput instead of helping." },
    ],
  },
  {
    id: "testimonial", title: "“It felt a little bit human”", theme: "Reaction", lang: "EN",
    blurb: "A participant, right after their sessions, on what made Reachy different from a chatbot.",
    src: `${M}/m-testimonial-da48f882.mp4`, poster: `${M}/m-testimonial-poster-5669fadd.jpg`,
    lines: [
      { t: 3, who: "P", text: "It was actually fun. Seeing Richie interacting, I asked him to dance, so he started shaking his head. It was amazing. It felt pretty friendly." },
      { t: 17.6, who: "P", text: "When you talk with a GPT, you don't have these interactions. It felt a little bit human because he had some voice." },
      { t: 26.6, who: "P", text: "When he's searching for information, thinking his answer, he's shaking his head a little bit… it was fun to watch." },
      { t: 42.7, who: "P", text: "I think it has potential: for kids, it could be an interesting tool to teach them new things. And it supports a lot of languages." },
    ],
  },
];

/* ── Questionnaire (Google Form, created Dec 2026) ───────────────────── */
const L5 = "Strongly disagree → Strongly agree";
const SURVEY: SurveySection[] = [
  {
    id: "about", title: "About you", color: "var(--charcoal)",
    why: "Prior exposure shapes first impressions. Someone who has never met a robot or worn a headset reacts differently from a lab regular, so we record it first.",
    questions: [
      { q: "Age group", kind: "Choice", scale: "Under 18 · 18–24 · 25–34 · 35–44 · 45+" },
      { q: "Before today, how much experience did you have interacting with robots?", kind: "Scale 1–5", scale: "None → Work with robots regularly" },
      { q: "How often have you used VR before?", kind: "Choice", scale: "Never · 1–2 times · 3 or more" },
      { q: "Which experience(s) did you take part in today?", kind: "Branch", scale: "Spoken learning · Reachoreo VR dance · Both" },
    ],
  },
  {
    id: "learn", title: "Study 1: Learning with Reachy", color: "var(--bauhaus-red)",
    why: "This is the Polyglot Science question: does speaking out loud with an embodied companion help people understand STEM topics, and does it lower the fear of asking “basic” questions?",
    questions: [
      { q: "What did you learn about with Reachy? (Math, Physics, Bio/Chem, CS, a language…)", kind: "Checkbox" },
      { q: "Reachy understood what I said.", kind: "Likert", scale: L5 },
      { q: "Reachy's answers were relevant to what I asked.", kind: "Likert", scale: L5 },
      { q: "Reachy's speech was clear.", kind: "Likert", scale: L5 },
      { q: "The response delay felt natural.", kind: "Likert", scale: L5 },
      { q: "I felt comfortable speaking out loud to Reachy.", kind: "Likert", scale: L5 },
      { q: "Reachy's gestures and head movements made the conversation feel natural.", kind: "Likert", scale: L5 },
      { q: "How many times did Reachy misunderstand you?", kind: "Choice", scale: "Never · 1–2 · 3–5 · More than 5" },
      { q: "I learned something new.", kind: "Likert", scale: L5 },
      { q: "Reachy explained concepts in a way I could understand.", kind: "Likert", scale: L5 },
      { q: "Reachy adapted its explanation when I was confused.", kind: "Likert", scale: L5 },
      { q: "Speaking out loud helped me remember the material.", kind: "Likert", scale: L5 },
      { q: "I felt comfortable asking basic questions.", kind: "Likert", scale: L5 },
      { q: "I felt less anxious about making mistakes than I would with a human teacher.", kind: "Likert", scale: L5 },
      { q: "How much did your understanding of the topic improve?", kind: "Scale 1–5", scale: "Not at all → A great deal" },
      { q: "Compared with a human tutor, learning with Reachy was…", kind: "Choice", scale: "Much worse → Much better" },
      { q: "Describe one moment where Reachy misunderstood or confused you, and what would have fixed it.", kind: "Open" },
    ],
  },
  {
    id: "vr", title: "Study 2: Reachoreo VR", color: "var(--bauhaus-blue)",
    why: "Movement is a way of learning too. Before asking whether people enjoyed dancing with a coach, we check that the headset was safe and comfortable.",
    questions: [
      { q: "Nausea · Dizziness · Disorientation · Headache or eye strain", kind: "Grid", scale: "None · Slight · Moderate · Severe" },
      { q: "Headset comfort, space to move, session length, presence, body tracking, music sync", kind: "Likert ×6", scale: L5 },
      { q: "The coach's moves were easy to follow; pace was right; I could tell when I was correct; difficulty matched my level", kind: "Likert ×4", scale: L5 },
      { q: "Which coach feedback helped you most?", kind: "Checkbox", scale: "Visual demo · Spoken cues · Score · Encouragement" },
      { q: "I had fun · learned new moves · feel more confident · would do this as exercise · could use it without help", kind: "Likert ×5", scale: L5 },
      { q: "How physically demanding was the session?", kind: "Choice", scale: "Not demanding → Too demanding" },
      { q: "Overall, how would you rate Reachoreo?", kind: "Scale 1–10", scale: "Very poor → Excellent" },
      { q: "What felt most awkward, confusing, or uncomfortable in VR?", kind: "Open" },
    ],
  },
  {
    id: "partner", title: "Dancing with Reachy", color: "var(--bauhaus-yellow)",
    why: "Is Reachy a partner or just scenery? These items separate expressiveness from responsiveness, and check whether it pulls attention away from the coach.",
    questions: [
      { q: "Reachy's movements were expressive.", kind: "Likert", scale: L5 },
      { q: "Reachy's movements were in sync with the music.", kind: "Likert", scale: L5 },
      { q: "Reachy felt like a dance partner, not just a background character.", kind: "Likert", scale: L5 },
      { q: "Reachy responded to my movements.", kind: "Likert", scale: L5 },
      { q: "Reachy made me more motivated to dance.", kind: "Likert", scale: L5 },
      { q: "Reachy was distracting.", kind: "Likert", scale: L5 },
      { q: "Who did you pay more attention to while dancing?", kind: "Choice", scale: "Mostly the coach · Both · Mostly Reachy" },
    ],
  },
  {
    id: "impression", title: "Impression of Reachy", color: "var(--bauhaus-red)",
    why: "Five semantic-differential pairs, in the spirit of the Godspeed questionnaire, so we can compare the same robot across conversation and dance, and later across Stanford and Junín.",
    questions: [
      { q: "Fake ↔ Natural", kind: "Scale 1–5" },
      { q: "Machinelike ↔ Humanlike", kind: "Scale 1–5" },
      { q: "Unfriendly ↔ Friendly", kind: "Scale 1–5" },
      { q: "Incompetent ↔ Competent", kind: "Scale 1–5" },
      { q: "Anxious ↔ Relaxed", kind: "Scale 1–5" },
      { q: "(Both studies) Where did Reachy feel more natural?", kind: "Choice", scale: "Conversation · Dance · About the same" },
    ],
  },
  {
    id: "final", title: "Final thoughts", color: "var(--charcoal)",
    why: "Would people come back, and what would they change? The open answer is where the next iteration comes from.",
    questions: [
      { q: "How likely are you to recommend this experience to a friend?", kind: "Scale 0–10", scale: "Not at all likely → Extremely likely" },
      { q: "Would you take part in a future Reachy study?", kind: "Choice", scale: "Yes · Maybe · No" },
      { q: "What one thing would you change or add?", kind: "Open" },
    ],
  },
];

const BODY = [
  { tag: "[nods]", d: "Short agreeing nods while the person is still talking, so they know Reachy is listening.", c: "var(--bauhaus-blue)" },
  { tag: "[laughs]", d: "The voice laughs and the head bounces with it. Used for jokes about “my own circuits”.", c: "var(--bauhaus-yellow)" },
  { tag: "[happy]", d: "Antennas lift and wiggle. This is the gesture behind “¡Claro que sí!”.", c: "var(--bauhaus-red)" },
  { tag: "thinking", d: "A small head bob while a web search runs. Participants read it as Reachy thinking.", c: "var(--charcoal)" },
  { tag: "heartbeat", d: "In Heartsong, antennas twitch with the visitor's pulse; the BPM sets how lively Reachy sways.", c: "var(--bauhaus-red)" },
  { tag: "sleep", d: "“Ve a dormir, Reachy.” It says goodnight, droops and waits for the next person.", c: "var(--bauhaus-blue)" },
];

const LEARNINGS = [
  { t: "Language has to be negotiated", d: "Reachy defaulted to English until asked, then switched, then followed a topic into Portuguese. In a classroom, the session language has to be set up front, and switching should be the student's choice.", c: "var(--bauhaus-red)" },
  { t: "Movement fills the wait", d: "Web searches take seconds. The head bob while Reachy “thinks” turned dead air into something people watched and enjoyed.", c: "var(--bauhaus-blue)" },
  { t: "People checked the robot", d: "“¿Tienes algún paper?” Participants asked where answers came from and pushed back on course recommendations. That habit of questioning sources is something we want to teach kids explicitly.", c: "var(--bauhaus-yellow)" },
  { t: "Agency stays with the learner", d: "“Yo puedo darte el mapa, pero tú eres quien sabe hacia dónde caminar.” Reachy should guide students without giving them the answers.", c: "var(--bauhaus-red)" },
  { t: "Hide the machinery", d: "Twice, Reachy read part of its own search query aloud. It's harmless for an adult but confusing for a ten-year-old, so it's a fix before Junín.", c: "var(--bauhaus-blue)" },
  { t: "Plan for things breaking", d: "In one VR session Reachy stopped moving and the researcher had to fix it during the session. Rural schools mean offline fallbacks, spare cables and a non-robot plan B.", c: "var(--bauhaus-yellow)" },
];

const ROADMAP = [
  { when: "Ongoing", t: "Online workshops", d: "Polyglot Science coffee chats, mentorship and science sessions in Spanish, Quechua, Aymara, English, French and German." },
  { when: "Oct–Nov 2026", t: "Programming Reachy", d: "Heartsong: a heartbeat-woken Reachy Mini that talks in 30 languages, with expressive voice and matching gestures." },
  { when: "Dec 1, 2026", t: "First user sessions", d: "Spoken learning in Spanish and English, plus Reachoreo VR dance, at Stanford." },
  { when: "Dec 2026", t: "Curriculum in embodied AI", d: "Three workshop modules with Invivo Lab: languages, math as step-by-step instructions, and predicting robot motion." },
  { when: "Late Dec 2026", t: "Junín, Peru", d: "Reachy travels to rural schools in Junín for in-person workshops." },
  { when: "Jan 2027", t: "Field notes", d: "Clips, reactions and survey results from Junín will be added to this page." },
];

const MODULES = [
  { t: "Idiomas", en: "Languages", d: "Practice greetings and phrases with Reachy, in Spanish, English and Portuguese today, aiming for Quechua next.", c: "var(--bauhaus-yellow)" },
  { t: "Matemática", en: "Math", d: "Order instructions step by step: arrow cards become a program Reachy runs.", c: "#F472B6" },
  { t: "Ciencias y robótica", en: "Science & robotics", d: "Predict how Reachy will move, watch it, explain the gap. The scientific method, with antennas.", c: "#60A5FA" },
];

export default function ReachyPolyglotCaseStudy() {
  return (
    <main className="cs rp">
      <CaseStudyStyles />
      <style>{RP_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Reachy × Polyglot Science" },
          ]} />
          <p className="cs-hero__eyebrow">Case study · Polyglot Science · 2026</p>
          <h1>Reachy <em>×</em> Polyglot Science</h1>
          <p className="cs-lede">
            A small robot that answers in your language. These are the conversations, dances and reactions from our first
            Reachy Mini user sessions, the questions we asked afterwards, and the plan to bring Reachy to rural schools in
            Junín, Peru, this December.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Co-founder of Polyglot Science; robot programming, study design, facilitation &amp; curriculum</dd></div>
            <div><dt>Partners</dt><dd>Invivo Lab (workshop funding) · Stanford · CS334 collaborator Victoria Virgen (Heartsong)</dd></div>
            <div><dt>Timeline</dt><dd>Fall 2026 → Junín workshops, late December 2026</dd></div>
            <div><dt>Tools</dt><dd>Reachy Mini SDK, ElevenLabs Agents, Unity + Meta Quest (Reachoreo), Google Forms</dd></div>
          </dl>
          <div className="cs-hero__media">
            <LoopVideo src={`${M}/hero-conversation-28a95774.mp4`} poster={`${M}/hero-conversation-poster-a90c1206.jpg`}
              label="A participant sitting on the floor talks with Reachy Mini on a low table" />
          </div>
          <div className="cs-stats rp-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>11</b><span>recorded sessions on Dec 1: conversations and VR dance</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>3</b><span>languages heard in one conversation: Spanish, English, Portuguese</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}><b>30</b><span>languages Reachy can speak with our setup</span></div>
            <div className="cs-stat" style={{ "--c": "var(--cream)" } as CSSProperties}><b>Dec</b><span>Reachy travels to rural schools in Junín, Peru</span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview ───────────────────────────────────────────────── */}
      <Section id="overview" n={1} label="Overview" title="What if the science teacher spoke your language, and moved?">
        <p className="cs-p">
          Polyglot Science started online: workshops and coffee chats where kids and teens learn science in their own
          language. This fall we added a new collaborator, Reachy Mini, a desktop robot with a camera, a voice, a
          head that tilts and two expressive antennas.
        </p>
        <p className="cs-p">
          Before taking Reachy to classrooms in Peru, we wanted to see how real people talk to it. On December 1 we ran
          our first user sessions. Participants asked STEM questions in Spanish and English, pushed it into other
          languages, questioned its sources, and danced with it in VR. Then they filled out a questionnaire.
          This page collects what happened.
        </p>
        <div className="cs-hmw">
          <small>How might we</small>
          <p>…use an embodied robot so that language stops being a barrier to science, from Quechua and Aymara to English, French and German?</p>
        </div>
      </Section>

      {/* ── 02 Polyglot Science ───────────────────────────────────────── */}
      <Section id="polyglot" n={2} label="Polyglot Science" title="Science in every language" tone="cream">
        <div className="rp-split">
          <div>
            <p className="cs-p">
              <b>Polyglot Science</b> is a project I co-founded that helps kids and teens from different language backgrounds
              get excited about science. We run workshops, coffee chats, mentorship programs and events where students
              learn science in their own language, from the most minoritized, like <b>Quechua</b> and <b>Aymara</b>, to
              those that open bigger opportunities, like <b>English, French and German</b>, so that language isn&apos;t a barrier.
            </p>
            <p className="cs-p">
              It is hands-on and inclusive. Students are encouraged to explore, ask questions, and build confidence that they can
              become STEM professionals who work in several languages and reach better economic and professional opportunities.
            </p>
            <ul className="rp-langs" aria-label="Languages in Polyglot Science">
              {["Quechua", "Aymara", "Español", "English", "Français", "Deutsch", "Português"].map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
            <span className="cs-card__tag">Why a robot?</span>
            <p className="cs-p">
              A robot changes who feels allowed to speak. Our survey asks it directly: <em>“I felt less anxious about
              making mistakes than I would with a human teacher.”</em> If a child can practice a phrase or ask a
              “basic” question without fear of being judged, the language barrier gets smaller. Reachy is also
              something to program, predict and explain, so the robot itself becomes the STEM lesson.
            </p>
          </div>
        </div>
      </Section>

      {/* ── 03 Building Reachy ────────────────────────────────────────── */}
      <Section id="build" n={3} label="Building Reachy" title="From online workshops to programming a companion">
        <p className="cs-p">
          To make Reachy a workshop partner, I programmed it as a multilingual conversational companion (<em>Reachy
          Heartsong</em>, built for CS334 with Victoria Virgen). It listens, answers and acts out its replies with its body.
        </p>
        <div className="cs-three">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <span className="cs-card__tag">Listen</span>
            <p className="cs-p">Speech recognition in the 30 most-spoken languages it supports. Reachy follows the speaker when they switch, and can be interrupted mid-sentence like a person.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}>
            <span className="cs-card__tag">Think</span>
            <p className="cs-p">An LLM agent with a web-search tool and camera context, so it can greet people by what it sees and look things up during the conversation.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
            <span className="cs-card__tag">Move</span>
            <p className="cs-p">Each reply starts with one tag from a fixed list, like [laughs], [happy] or [nods]. The voice acts it out and the robot plays the matching gesture.</p>
          </div>
        </div>
        <ol className="rp-road" aria-label="Project roadmap">
          {ROADMAP.map((r, i) => (
            <li key={r.t} className={i >= 4 ? "is-next" : ""}>
              <small>{r.when}</small><b>{r.t}</b><span>{r.d}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── 04 Conversations ──────────────────────────────────────────── */}
      <Section id="conversations" n={4} label="Conversations" title="Questions, answers and reactions" tone="cream">
        <p className="cs-p">
          Nine moments from the Dec 1 sessions. Pick one to play it with sound; the transcript follows along and you can
          click any line to jump there. Participants nicknamed Reachy <em>“Richie”</em>. Transcripts were made with Whisper
          and lightly cleaned, with English glosses for Spanish and Portuguese.
        </p>
        <MomentReel moments={MOMENTS} />
      </Section>

      {/* ── 05 Body language ──────────────────────────────────────────── */}
      <Section id="body" n={5} label="Body language" title="Antennas, nods and a thinking head" tone="ink">
        <p className="cs-p">
          Text on a screen can&apos;t lean in. Reachy&apos;s gestures were what participants talked about most afterwards:
          <em> “When he&apos;s searching for information… he&apos;s shaking his head a little bit. It was fun to watch.”</em>
        </p>
        <div className="cs-three rp-body-media">
          <Figure className="cs-landscape" caption="Explaining 3D-printed concrete; the participant gestures back.">
            <LoopVideo src={`${M}/gesture-explain-7680ba19.mp4`} poster={`${M}/gesture-explain-poster-4a4eefb6.jpg`} label="A participant gestures while Reachy explains" />
          </Figure>
          <Figure className="cs-landscape" caption="Leaning in while Reachy builds a course roadmap.">
            <LoopVideo src={`${M}/listen-lean-3d8041c9.mp4`} poster={`${M}/listen-lean-poster-83707747.jpg`} label="A participant leans toward Reachy, listening" />
          </Figure>
          <Figure className="cs-landscape" caption="Thinking face: chin on hand, waiting for Reachy's answer.">
            <LoopVideo src={`${M}/hero-conversation-28a95774.mp4`} poster={`${M}/m-sources-poster-4f1c0cc3.jpg`} label="A participant sitting on the floor thinks while Reachy answers" />
          </Figure>
        </div>
        <ul className="rp-body" aria-label="Reachy's gesture vocabulary">
          {BODY.map((b) => (
            <li key={b.tag} style={{ "--c": b.c } as CSSProperties}><code>{b.tag}</code><span>{b.d}</span></li>
          ))}
        </ul>
      </Section>

      {/* ── 06 Dance ──────────────────────────────────────────────────── */}
      <Section id="dance" n={6} label="Dance" title="Reachoreo: learning with your whole body">
        <p className="cs-p">
          The second study took Reachy into VR. In <em>Reachoreo</em>, a Meta Quest dance experience, a virtual coach
          teaches moves to merengue, hip-hop and disco, while Reachy robots dance along or freestyle with you.
          Rhythm, counting and coordination are learning too, and they don&apos;t depend on what language you speak.
        </p>
        <div className="rp-dance">
          {[
            ["dance-first-steps-215a7798", "dance-first-steps-poster-463f6d35", "First steps: learning the controls."],
            ["dance-arms-up-d50fca62", "dance-arms-up-poster-fe196dce", "Arms up for the chorus."],
            ["dance-merengue-2fc3c19f", "dance-merengue-poster-cce371d8", "Merengue, following the coach."],
            ["dance-groove-f33831fe", "dance-groove-poster-1a2a8daf", "Finding the groove."],
            ["dance-freestyle-92e6a94a", "dance-freestyle-poster-7eeb7312", "Freestyle with Reachy."],
            ["dance-spin-19e60ce5", "dance-spin-poster-3fe697e6", "Reaching for the next move."],
          ].map(([v, p, c]) => (
            <Figure key={v} className="cs-landscape" caption={c}>
              <LoopVideo src={`${M}/${v}.mp4`} poster={`${M}/${p}.jpg`} label={c} />
            </Figure>
          ))}
        </div>
        <div className="cs-four rp-shots">
          <Figure caption="Inside: the coach, two Reachys and you."><img src={`${M}/robots-dancing-zazie-cfcd008a.jpg`} alt="VR dance studio with a blue coach avatar and Reachy robots on pedestals" loading="lazy" decoding="async" /></Figure>
          <Figure caption="Merengue level, mirrored."><img src={`${M}/level-merengue-244d5565.jpg`} alt="Coach avatar mid-step in front of a mirror" loading="lazy" decoding="async" /></Figure>
          <Figure caption="Main menu, between two Reachys."><img src={`${M}/expression-enthusiastic-903eb36c.jpg`} alt="Reachoreo menu floating between two Reachy robots" loading="lazy" decoding="async" /></Figure>
          <Figure caption="Freestyle scoring: combos and fever."><img src={`${M}/freestyle-display-955a913f.jpg`} alt="Freestyle mode showing score, OK rating and an 18 combo" loading="lazy" decoding="async" /></Figure>
        </div>
      </Section>

      {/* ── 07 Survey ─────────────────────────────────────────────────── */}
      <Section id="survey" n={7} label="Survey" title="What we asked, and why" tone="cream">
        <p className="cs-p">
          After their sessions, participants answered a branching questionnaire (consent first, about 5–10 minutes,
          anonymous). Each section maps to a question we need answered before Junín: Is Reachy understood? Does it help people
          learn? Is VR safe and fun? Does Reachy feel like a partner?
        </p>
        <SurveyExplorer sections={SURVEY} formUrl={FORM_URL} />
      </Section>

      {/* ── 08 What we saw ────────────────────────────────────────────── */}
      <Section id="learnings" n={8} label="What we saw" title="Six things the footage taught us">
        <p className="cs-p">Early observations from the recordings. They are qualitative and will be checked against the survey once responses are in.</p>
        <ol className="rp-learn">
          {LEARNINGS.map((l, i) => (
            <li key={l.t} style={{ "--c": l.c } as CSSProperties}>
              <b>{String(i + 1).padStart(2, "0")}</b><strong>{l.t}</strong><span>{l.d}</span>
            </li>
          ))}
        </ol>
        <blockquote className="cs-quote">
          <p>“Yo puedo darte el mapa, pero tú eres quien sabe hacia dónde caminar.”</p>
          <cite>Reachy, Dec 1 session · “I can give you the map, but you&apos;re the one who knows where to walk.”</cite>
        </blockquote>
      </Section>

      {/* ── 09 Junín ──────────────────────────────────────────────────── */}
      <Section id="junin" n={9} label="Next: Junín" title="Aprende con Reachy Mini" tone="ink">
        <p className="cs-p">
          At the end of December, Reachy comes with me to Peru to co-teach free workshops in languages, science and
          technology at rural schools in <b>Junín</b>, funded by <b>Invivo Lab</b>. This is where the online program
          becomes hands-on, and where we&apos;ll run the same survey with students.
        </p>
        <div className="rp-junin">
          <Figure className="rp-phone" caption="Teaser for the Junín workshops, made from the Dec 1 sessions.">
            <video className="cs-video" src={`${M}/junin-teaser-8bd53677.mp4`} poster={`${M}/junin-teaser-poster-ccbfa1fd.jpg`}
              controls playsInline preload="none" aria-label="Spanish teaser video: Conoce a Reachy Mini, practica idiomas, explora la ciencia" />
          </Figure>
          <Figure className="rp-flyer" caption="Workshop flyer for schools and families.">
            <img src={`${M}/junin-flyer-cc4ffe01.jpg`} alt="Flyer: Aprende con Reachy Mini. Free workshops in languages, math, and science and robotics, with Mathias Becerra Sanchez, Stanford University, funded by Invivo Lab" loading="lazy" decoding="async" />
          </Figure>
          <div className="rp-modules">
            <h3 className="cs-h3">The curriculum: embodied AI in three modules</h3>
            {MODULES.map((m) => (
              <div key={m.t} className="rp-module" style={{ "--c": m.c } as CSSProperties}>
                <b>{m.t}</b><small>{m.en}</small><p>{m.d}</p>
              </div>
            ))}
            <p className="rp-cta">¡Aprende junto a un robot amigable y trae muchas preguntas!<small>Learn alongside a friendly robot, and bring lots of questions!</small></p>
          </div>
        </div>
        <div className="rp-field" aria-label="Field notes from Junín, coming soon">
          {["Classroom clips", "Student reactions", "Survey results", "Quechua sessions"].map((t) => (
            <div key={t}><span className="cs-status">Coming Jan 2027</span><b>{t}</b></div>
          ))}
        </div>
      </Section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Project</h3><p>Polyglot Science, co-founded by Mathias Becerra</p></div>
            <div><h3>With</h3><p>Invivo Lab (funding)<br />Victoria Virgen (Heartsong, CS334)<br />All our Dec 1 participants</p></div>
            <div><h3>Music in the teaser</h3><p>“Notanico Merengue”, Kevin MacLeod (incompetech.com), CC BY 4.0</p></div>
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

const RP_CSS = `
  .rp-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  @media (max-width: 860px) { .rp-stats { grid-template-columns: 1fr 1fr; row-gap: 22px; } .rp-stats .cs-stat:nth-child(3) { padding-left: 0; border-left: 0; } }
  .rp-split { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  @media (max-width: 900px) { .rp-split { grid-template-columns: 1fr; } }
  .rp-langs { list-style: none; padding: 0; margin: 20px 0 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .rp-langs li { padding: 6px 12px; border: 2px solid var(--ink); background: #FFFDF7; font-family: var(--font-body); font-size: 14px; font-weight: 700; }
  .rp-langs li:nth-child(-n+2) { background: var(--bauhaus-red); border-color: var(--bauhaus-red); color: #fff; }

  .rp-road { list-style: none; padding: 0; margin: clamp(36px, 5vw, 56px) 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
  .rp-road li { position: relative; padding: 22px 14px 0 0; }
  .rp-road li::before { content: ""; position: absolute; top: -9px; left: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--bauhaus-red); border: 2px solid var(--ink); }
  .rp-road li.is-next::before { background: #FFFDF7; border-style: dashed; }
  .rp-road small { display: block; font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); }
  .rp-road b { display: block; font-family: var(--font-body); font-size: 16px; margin: 4px 0 6px; }
  .rp-road span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.75); }
  @media (max-width: 900px) { .rp-road { grid-template-columns: 1fr 1fr; row-gap: 26px; } }

  .rp-body-media { margin: clamp(22px, 3vw, 32px) 0; }
  .rp-body { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 900px) { .rp-body { grid-template-columns: 1fr; } }
  .rp-body li { display: grid; gap: 6px; padding: 16px 18px; border: 1px solid rgba(240,237,230,0.2); border-top: 4px solid var(--c); }
  .rp-body code { font-family: var(--font-geist-mono), monospace; font-size: 14px; color: var(--bauhaus-yellow); }
  .rp-body span { font-family: var(--font-body); font-size: 15px; line-height: 1.55; color: rgba(240,237,230,0.82); }

  .rp-dance { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); margin: clamp(22px, 3vw, 32px) 0; }
  @media (max-width: 900px) { .rp-dance { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 520px) { .rp-dance { grid-template-columns: 1fr; } }
  .rp-shots .cs-fig__media img { aspect-ratio: 16 / 9; object-fit: cover; }

  .rp-learn { list-style: none; padding: 0; margin: 0 0 8px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 900px) { .rp-learn { grid-template-columns: 1fr; } }
  .rp-learn li { border: 2px solid var(--ink); background: #FFFDF7; padding: 20px 22px; box-shadow: 6px 6px 0 var(--c); display: grid; gap: 6px; }
  .rp-learn b { font-family: var(--font-geist-mono), monospace; font-size: 12px; color: rgba(31,41,55,0.55); }
  .rp-learn strong { font-family: var(--font-body); font-size: 18px; }
  .rp-learn span { font-family: var(--font-body); font-size: 15px; line-height: 1.6; color: rgba(31,41,55,0.8); }

  .rp-junin { display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 0.9fr) minmax(0, 1.2fr); gap: clamp(18px, 2.6vw, 32px); align-items: start; margin-top: clamp(22px, 3vw, 32px); }
  @media (max-width: 1000px) { .rp-junin { grid-template-columns: 1fr 1fr; } .rp-modules { grid-column: 1 / -1; } }
  @media (max-width: 600px) { .rp-junin { grid-template-columns: 1fr; } }
  .rp-phone .cs-video { aspect-ratio: 9 / 16; object-fit: contain; }
  .rp-flyer .cs-fig__media { background: #fff; }
  .rp-modules .cs-h3 { color: var(--cream); }
  .rp-module { margin-top: 12px; padding: 16px 18px; background: var(--c); color: var(--ink); transform: rotate(-0.6deg); box-shadow: 4px 4px 0 rgba(0,0,0,0.35); }
  .rp-module:nth-child(odd) { transform: rotate(0.6deg); }
  .rp-module b { font-family: var(--font-body); font-size: 15px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
  .rp-module small { margin-left: 8px; font-family: var(--font-body); font-size: 12px; opacity: 0.7; }
  .rp-module p { margin: 6px 0 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; }
  .rp-cta { margin: 18px 0 0; padding: 14px 18px; background: #FB923C; color: var(--ink); font-family: var(--font-body); font-weight: 800; font-size: 17px; line-height: 1.35; }
  .rp-cta small { display: block; font-weight: 600; font-size: 13px; opacity: 0.75; margin-top: 4px; }
  .rp-field { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: clamp(28px, 4vw, 44px); }
  @media (max-width: 900px) { .rp-field { grid-template-columns: 1fr 1fr; } }
  .rp-field div { display: grid; gap: 10px; align-content: start; min-height: 120px; padding: 18px; border: 2px dashed rgba(240,237,230,0.35); color: var(--cream); }
  .rp-field .cs-status { justify-self: start; margin: 0; color: var(--bauhaus-yellow); }
  .rp-field b { font-family: var(--font-body); font-size: 17px; }
`;

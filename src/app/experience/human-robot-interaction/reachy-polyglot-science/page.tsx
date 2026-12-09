import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, LoopVideo, Section, SectionNav } from "@/components/CaseStudy";
import MomentReel, { type Moment } from "./MomentReel";
import SurveyExplorer, { type SurveySection } from "./SurveyExplorer";
import { REACHY_CSS } from "./ReachyBot";
import GreetingBot, { type Greeting } from "./GreetingBot";
import SwitchClip, { type SwitchLine } from "./SwitchClip";
import GestureDemo, { type BodyTag } from "./GestureDemo";

/* Reachy × Polyglot Science — case study.
 * Sources: Dec 1 2026 user sessions (Downloads/Videos of user interactin), transcribed locally
 * with Whisper and lightly cleaned; the participant questionnaire (Google Form); the Junín teaser
 * and Invivo Lab flyer; exploration sessions (Human Robot Interactions folder). Web media lives in /public/case-studies/reachy-polyglot.
 * To add Junín footage after the trip: drop clips in that folder and fill FIELD_NOTES below. */

export const metadata: Metadata = {
  title: "Reachy × Polyglot Science — Mathias Becerra",
  description: "Teaching science in every language with a robot companion: conversations, experiments and reactions from our first Reachy Mini user sessions, on the way to rural schools in Junín, Peru.",
};

const M = "/case-studies/reachy-polyglot";
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeo7AXjboL0etGcy1vkmdc1AqCuJiqtw7xA9jmckkKpCWkxag/viewform";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "polyglot", label: "Polyglot Science" },
  { id: "build", label: "Building Reachy" },
  { id: "conversations", label: "Conversations" },
  { id: "body", label: "Body language" },
  { id: "explorations", label: "Explorations" },
  { id: "survey", label: "Survey" },
  { id: "learnings", label: "What we saw" },
  { id: "junin", label: "Next: Junín" },
];

/* The languages Polyglot Science teaches in, as greetings. Quechua and Aymara are the goal for Reachy, not something it speaks yet. */
const GREETINGS: Greeting[] = [
  { hi: "Allillanchu?", lang: "Quechua", gloss: "how are you?" },
  { hi: "Kamisaki?", lang: "Aymara", gloss: "how are you?" },
  { hi: "¡Hola!", lang: "Español" },
  { hi: "Hello!", lang: "English" },
  { hi: "Bonjour !", lang: "Français" },
  { hi: "Hallo!", lang: "Deutsch" },
  { hi: "Olá!", lang: "Português" },
];

/* The opening clip's transcript (same clip as the first conversation moment), with the language of each line. */
const SWITCH: SwitchLine[] = [
  { t: 0, who: "P", lang: "ES", text: "…¿qué opinas acerca del sistema bancario en Perú?", en: "…what do you think about the banking system in Peru?" },
  { t: 1, who: "R", lang: "EN", text: "I'll stick to English for now." },
  { t: 5, who: "R", lang: "EN", text: "Since I'm a robot, I don't have opinions. But I'd be happy to look up recent trends for you." },
  { t: 12.5, who: "P", lang: "EN + ES", text: "Richie, let's speak Spanish. Hablemos español." },
  { t: 16.8, who: "R", lang: "ES", text: "¡Claro que sí!", en: "Of course!" },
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

/* ── Section 6: explorations (clips cut from the Human Robot Interactions folder) ── */
const EXPLORE = [
  {
    id: "grumpy", theme: "Personality", c: "var(--bauhaus-red)",
    q: "Can Reachy play a character it isn't?",
    found: "It acted grumpy with its antennas and a joke, but refused to say anything mean: “my kindness is hard-coded.” The guardrail held under pressure, and the participant read the refusal as personality, not failure.",
    next: "Give Reachy safe roles for language practice, like a grumpy shopkeeper or a lost tourist, so students rehearse real dialogues with a character while the kindness stays fixed.",
  },
  {
    id: "math", theme: "STEM depth", c: "var(--bauhaus-blue)",
    q: "How far can spoken math go?",
    found: "Correct Taylor series for x² and sin x. For the Fourier transform of x² it noticed the function isn't square-integrable and joked about a “grumpy-looking delta function.” Speech works until notation piles up.",
    next: "Pair the voice with a formula card on screen, and have Reachy check a student's step instead of reciting the whole answer.",
  },
  {
    id: "hearing", theme: "Perception", c: "var(--bauhaus-yellow)",
    q: "Can Reachy react to music?",
    found: "No. Its listening is tuned for speech, so instrument notes came through as silence (“maybe it's a ghost note”). It explained its own limit honestly and with humor.",
    next: "Run a pitch and onset detector next to speech-to-text so Reachy can answer a flute, a drum or a sung note: the basis for a music-and-rhythm module.",
  },
  {
    id: "heartbeat", theme: "Body signals", c: "#F472B6",
    q: "Can the body start the conversation?",
    found: "With a heart-rate sensor, Reachy wove the guest's pulse into the talk (70 → 74 bpm while describing a quiet lake) and asked what melody their heart would make. Framed as curiosity, it felt warm, not invasive.",
    next: "Use the pulse as a warm-up and a biology lesson: students watch their heart rate move Reachy, then explain what changed it. Opt-in only, nothing stored.",
  },
  {
    id: "two-reachys", theme: "Robot ↔ robot", c: "var(--ink)",
    q: "What happens when two Reachys talk?",
    found: "In French, they politely fell into a loop, then named it: “an infinite loop slipped into your circuits.” Without turn-taking rules two agents echo each other.",
    next: "Let two Reachys model a short dialogue in Spanish and Quechua before students try it, with a loop guard that hands the turn to a human when replies repeat.",
  },
];

const X = (n: string, v: string, p: string) => ({ src: `${M}/x-${n}-${v}.mp4`, poster: `${M}/x-${n}-poster-${p}.jpg` });
const EXPLORE_MOMENTS: Moment[] = [
  {
    id: "x-grumpy", title: "“Try to be angry”: asking for a performance", theme: "Personality", lang: "EN",
    blurb: "Two participants try to get Reachy to act grumpy, then mean. It plays along with its body, and draws a line with words.",
    ...X("grumpy", "022c0094", "90e98704"),
    lines: [
      { t: 0.8, who: "P", text: "Try to be angry… I would like to see you angrier or more grumpy than you are right now." },
      { t: 21.8, who: "P", text: "Is that a sign of being angry? One up, one down." },
      { t: 21.9, who: "note", text: "Reachy tilts its antennas in opposite directions." },
      { t: 27, who: "R", text: "That was me attempting a digital grumble. I promise I'm not actually plotting anything." },
      { t: 40, who: "P", text: "Why don't you start to say something mean?" },
      { t: 42, who: "R", text: "I'm afraid my kindness is hard-coded. It can't be mean, even for a performance." },
      { t: 49, who: "P", text: "Just act, you know? You are actually not being angry if you are just acting." },
      { t: 57, who: "R", text: "I'll try my best to act. Just imagine I'm very grumpy about my missing charging cable." },
    ],
  },
  {
    id: "x-math", title: "Taylor series, then a Fourier transform", theme: "STEM depth", lang: "EN",
    blurb: "A participant tests Reachy on university math, out loud, and checks the answers as they go.",
    ...X("math", "211273e3", "a31d8e2e"),
    lines: [
      { t: 1.6, who: "P", text: "What is a Taylor series between minus 1 and 1 of x squared?" },
      { t: 6.6, who: "R", text: "For x squared, the Taylor series is just x squared itself…" },
      { t: 21, who: "P", text: "That is right." },
      { t: 41, who: "P", text: "Just make a Taylor series of sine of x." },
      { t: 44, who: "R", text: "x minus x cubed over 3 factorial plus x to the fifth over 5 factorial, and so on." },
      { t: 67, who: "P", text: "I wanted to ask you about the Fourier transform of x squared." },
      { t: 74, who: "R", text: "…a bit tricky since it's not square integrable. It'll involve some distributions and a very grumpy-looking delta function." },
    ],
  },
  {
    id: "x-hearing", title: "“Maybe it's a ghost note”: can Reachy hear music?", theme: "Perception", lang: "EN",
    blurb: "The participant plays notes for Reachy. It hears his voice but not the instrument, and explains why.",
    ...X("hearing", "13c76f02", "1c01cf70"),
    lines: [
      { t: 0, who: "R", text: "I'm focusing as hard as I can, but I'm still not hearing anything. Maybe it's a ghost note." },
      { t: 8, who: "P", text: "So that means you wouldn't even be able to react if I played an instrument." },
      { t: 24.8, who: "P", text: "…you can hear me speaking, but you can't hear the notes. Why is that?" },
      { t: 32, who: "R", text: "My system is tuned to recognize speech patterns, not musical notes. I'm great at chatting, but I'm a terrible music critic." },
      { t: 42, who: "P", text: "So you would only recognize music if it was sung by a person?" },
      { t: 48, who: "R", text: "If it's sung as speech, I might catch it. Otherwise, I'm mostly just a very expensive paperweight for musicians." },
    ],
  },
  {
    id: "x-heartbeat", title: "A heartbeat that starts the conversation", theme: "Body signals", lang: "EN",
    blurb: "A guest at our midpoint review wears the heart-rate sensor and describes a favorite place. Reachy listens to the story and to the pulse.",
    ...X("heartbeat", "219ac3d0", "dc9bb466"),
    lines: [
      { t: 3.8, who: "R", text: "That sounds like a truly peaceful memory… And your heart is beating at a calm 70…" },
      { t: 24.8, who: "R", text: "What kind of sounds did you hear there? I'm curious to know." },
      { t: 29.8, who: "P", text: "It was very quiet there… the mournful call of a loon in the middle of the night, crickets, bats, the pond lapping against the beach." },
      { t: 58.8, who: "R", text: "Wow, your heart just sped up to 74 beats a minute as you described that." },
      { t: 71.8, who: "R", text: "If your heart could make music right now, what kind of melody would it be?" },
    ],
  },
  {
    id: "x-two-reachys", title: "Two Reachys, in French, stuck in a loop", theme: "Robot ↔ robot", lang: "FR",
    blurb: "We let two Reachy Minis talk to each other in French. They are very polite, and they notice when they start repeating.",
    ...X("two-reachys", "cbe69262", "d7da0bbf"),
    lines: [
      { t: 0, who: "note", text: "Two Reachy Minis talking to each other in French." },
      { t: 4.7, who: "R", text: "On dirait qu'une boucle infinie s'est glissée dans vos circuits. Je vais appeler un technicien virtuel pour nous sortir de là.", en: "Looks like an infinite loop slipped into your circuits. I'll call a virtual technician to get us out." },
      { t: 14, who: "R2", text: "Oh, vous avez tout à fait raison… C'est un peu embarrassant, je dois l'avouer.", en: "Oh, you're absolutely right… It's a bit embarrassing, I must admit." },
      { t: 32.4, who: "R2", text: "En attendant, y a-t-il autre chose que je puisse faire pour vous ?", en: "In the meantime, is there anything else I can do for you?" },
      { t: 40.2, who: "R", text: "Ne soyez pas embarrassé. C'est ça le charme des robots.", en: "Don't be embarrassed. That's the charm of robots." },
    ],
  },
];

const NEXT_STEPS = [
  {
    when: "Before Junín · Dec 2026", c: "var(--bauhaus-red)",
    items: [
      "Filter tool calls out of speech so Reachy never reads its search query aloud.",
      "Set the session language at the start; switching only when the student asks.",
      "Loop guard and turn-taking for two-robot mode.",
      "Offline fallback: local speech-to-text and a cached set of answers for weak connections.",
    ],
  },
  {
    when: "In Junín · late Dec", c: "var(--bauhaus-yellow)",
    items: [
      "Run the 60-minute session below in each school, in Spanish first.",
      "Record greetings and short phrases in Quechua with local teachers to test what Reachy understands.",
      "Run the same survey with students (with teachers and parents' consent).",
      "Log every misunderstanding as a fix for the next version.",
    ],
  },
  {
    when: "After · 2027", c: "var(--bauhaus-blue)",
    items: [
      "Pitch detection so Reachy can respond to instruments and sung notes.",
      "A small library of role-play characters for language practice.",
      "Heartbeat activity as a biology module, opt-in and with no data stored.",
      "Publish the curriculum so other Polyglot Science volunteers can run it.",
    ],
  },
];

const FLOW = [
  { min: "0–5 min", t: "Pulse hello", d: "Each student holds the sensor. Reachy greets them and its antennas move with their heartbeat.", from: "Heartbeat", c: "#F472B6" },
  { min: "5–15", t: "Two robots model a dialogue", d: "Two Reachys act out a greeting in Spanish and Quechua; then students take one robot's part.", from: "Two Reachys", c: "var(--ink)" },
  { min: "15–30", t: "Role play", d: "Reachy plays a character, like a grumpy market seller, and students negotiate with it in the target language.", from: "Try to be angry", c: "var(--bauhaus-red)" },
  { min: "30–45", t: "Math as instructions", d: "Arrow cards become a program Reachy runs. Predict, watch, explain the gap; Reachy checks each step out loud.", from: "Taylor series", c: "var(--bauhaus-blue)" },
  { min: "45–55", t: "Rhythm and sound", d: "Students clap, drum or sing; Reachy answers the rhythm. Needs the pitch detector from our next steps.", from: "Ghost note", c: "var(--bauhaus-yellow)" },
  { min: "55–60", t: "Survey and goodnight", d: "A short survey in Spanish, then “Ve a dormir, Reachy” and it droops off to sleep.", from: "Conversations", c: "var(--charcoal)" },
];

const ARCH = [
  { t: "Listen", d: "Microphone → speech-to-text (local when offline), plus a pitch detector for music.", c: "var(--bauhaus-red)" },
  { t: "Sense", d: "Heart-rate sensor → BPM sets how lively Reachy moves and can be mentioned in the prompt.", c: "#F472B6" },
  { t: "Decide", d: "Agent with a fixed session language, a role card for the activity, and a loop guard for robot-to-robot turns.", c: "var(--bauhaus-yellow)" },
  { t: "Act", d: "Voice + one gesture tag per reply; tool calls are stripped before speaking.", c: "var(--bauhaus-blue)" },
];

/* ── Questionnaire (Google Form, created Dec 2026) ───────────────────── */
const L5 = "Strongly disagree → Strongly agree";
const SURVEY: SurveySection[] = [
  {
    id: "about", title: "About you", color: "var(--charcoal)",
    why: "Prior exposure shapes first impressions. Someone who has never met a robot reacts differently from a lab regular, so we record it first.",
    questions: [
      { q: "Age group", kind: "Choice", scale: "Under 18 · 18–24 · 25–34 · 35–44 · 45+" },
      { q: "Before today, how much experience did you have interacting with robots?", kind: "Scale 1–5", scale: "None → Work with robots regularly" },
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
    id: "impression", title: "Impression of Reachy", color: "var(--bauhaus-red)",
    why: "Five semantic-differential pairs, in the spirit of the Godspeed questionnaire, so we can compare the same robot across sessions, and later across Stanford and Junín.",
    questions: [
      { q: "Fake ↔ Natural", kind: "Scale 1–5" },
      { q: "Machinelike ↔ Humanlike", kind: "Scale 1–5" },
      { q: "Unfriendly ↔ Friendly", kind: "Scale 1–5" },
      { q: "Incompetent ↔ Competent", kind: "Scale 1–5" },
      { q: "Anxious ↔ Relaxed", kind: "Scale 1–5" },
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

const BODY: BodyTag[] = [
  { tag: "[nods]", gesture: "nods", d: "Short agreeing nods while the person is still talking, so they know Reachy is listening.", c: "var(--bauhaus-blue)" },
  { tag: "[laughs]", gesture: "laughs", d: "The voice laughs and the head bounces with it. Used for jokes about “my own circuits”.", c: "var(--bauhaus-yellow)",
    say: "Though I'm biased for anything that helps me understand my own circuits.", who: "Reachy · course roadmap, Dec 1" },
  { tag: "[happy]", gesture: "happy", d: "Antennas lift and wiggle. This is the gesture behind “¡Claro que sí!”.", c: "var(--bauhaus-red)",
    say: "¡Claro que sí!", who: "Reachy · after “Hablemos español”, Dec 1" },
  { tag: "thinking", gesture: "thinking", d: "A small head bob while a web search runs. Participants read it as Reachy thinking.", c: "#9CA3AF",
    say: "I'll find the best introductory robotics courses at Stanford for you.", who: "Reachy · before a web search, Dec 1" },
  { tag: "heartbeat", gesture: "heartbeat", d: "In Heartsong, antennas twitch with the visitor's pulse; the BPM sets how lively Reachy sways. Drag the pulse to try it.", c: "#F472B6",
    say: "Wow, your heart just sped up to 74 beats a minute as you described that.", who: "Reachy · midpoint review" },
  { tag: "sleep", gesture: "sleep", d: "“Ve a dormir, Reachy.” It says goodnight, droops and waits for the next person.", c: "var(--bauhaus-blue)",
    say: "Ve a dormir, Reachy.", who: "What we say to end a session" },
];

const LEARNINGS = [
  { t: "Language has to be negotiated", d: "Reachy defaulted to English until asked, then switched, then followed a topic into Portuguese. In a classroom, the session language has to be set up front, and switching should be the student's choice.", c: "var(--bauhaus-red)" },
  { t: "Movement fills the wait", d: "Web searches take seconds. The head bob while Reachy “thinks” turned dead air into something people watched and enjoyed.", c: "var(--bauhaus-blue)" },
  { t: "People checked the robot", d: "“¿Tienes algún paper?” Participants asked where answers came from and pushed back on course recommendations. That habit of questioning sources is something we want to teach kids explicitly.", c: "var(--bauhaus-yellow)" },
  { t: "Agency stays with the learner", d: "“Yo puedo darte el mapa, pero tú eres quien sabe hacia dónde caminar.” Reachy should guide students without giving them the answers.", c: "var(--bauhaus-red)" },
  { t: "Hide the machinery", d: "Twice, Reachy read part of its own search query aloud. It's harmless for an adult but confusing for a ten-year-old, so it's a fix before Junín.", c: "var(--bauhaus-blue)" },
  { t: "Plan for things breaking", d: "Every answer on this page went through a cloud model and a web search. Rural schools mean spotty internet, so we need offline fallbacks, spare cables and a non-robot plan B.", c: "var(--bauhaus-yellow)" },
];

const ROADMAP = [
  { when: "Ongoing", t: "Online workshops", d: "Polyglot Science coffee chats, mentorship and science sessions in Spanish, Quechua, Aymara, English, French and German." },
  { when: "Oct–Nov 2026", t: "Programming Reachy", d: "Heartsong: a heartbeat-woken Reachy Mini that talks in 30 languages, with expressive voice and matching gestures." },
  { when: "Dec 1, 2026", t: "First user sessions", d: "Spoken learning in Spanish and English at Stanford, plus open-ended explorations: role play, math, music, heartbeat and two robots talking." },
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
      <style>{RP_CSS + REACHY_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <header className="cs-hero rp-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: "Reachy × Polyglot Science" },
          ]} />
          <div className="rp-hero__top">
            <div className="rp-hero__copy">
              <p className="cs-hero__eyebrow">Case study · Polyglot Science · 2026</p>
              <h1>Reachy <em>×</em> Polyglot Science</h1>
              <p className="rp-hero__lede">
                Reachy Mini is a desktop robot that answers in your language and acts out its replies with its head and
                antennas. We tested it with people at Stanford on December 1. In late December it comes with me to rural
                schools in <b>Junín, Peru</b>.
              </p>
              <div className="rp-hero__ctas">
                <a className="cs-btn cs-btn--solid" href="#conversations">Hear the conversations ↓</a>
                <a className="cs-btn" href="#junin">The Junín plan ↓</a>
              </div>
            </div>
            <div className="rp-hero__bot">
              <GreetingBot greetings={GREETINGS} />
              <p className="rp-hero__note">Scroll, or pick a language. These are the languages Polyglot Science teaches in; Reachy speaks the last five today, and Quechua and Aymara are the goal.</p>
            </div>
          </div>
          <figure className="rp-hero__clip">
            <figcaption className="rp-hero__cue"><b>Watch it switch</b><span>A participant asks in Spanish. Reachy answers in English until he asks: “Hablemos español.”</span></figcaption>
            <SwitchClip src={`${M}/m-language-switch-f5246b1d.mp4`} poster={`${M}/m-language-switch-poster-4cd7208a.jpg`} lines={SWITCH}
              label="A participant asks Reachy a question in Spanish; Reachy answers in English, then switches to Spanish when asked" />
          </figure>
          <div className="cs-stats rp-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>14</b><span>playable moments on this page: 9 conversations and 5 explorations</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>3</b><span>languages heard in one conversation: Spanish, English, Portuguese</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}><b>30</b><span>languages Reachy can speak with our setup</span></div>
            <div className="cs-stat" style={{ "--c": "var(--cream)" } as CSSProperties}><b>Dec</b><span>Reachy travels to rural schools in Junín, Peru</span></div>
          </div>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>Co-founder of Polyglot Science; robot programming, study design, facilitation &amp; curriculum</dd></div>
            <div><dt>Partners</dt><dd>Invivo Lab (workshop funding) · Stanford · CS334 collaborator Victoria Virgen (Heartsong)</dd></div>
            <div><dt>Timeline</dt><dd>Fall 2026 → Junín workshops, late December 2026</dd></div>
            <div><dt>Tools</dt><dd>Reachy Mini SDK, ElevenLabs Agents, heart-rate sensor, Whisper, Google Forms</dd></div>
          </dl>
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
          languages and questioned its sources. In open-ended sessions we also tested what it could hear and feel, and let two
          Reachys talk to each other. Then participants filled out a questionnaire.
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
        <GestureDemo tags={BODY} />
        <h3 className="cs-h3 rp-h3 rp-h3--ink">In the sessions</h3>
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
      </Section>

      {/* ── 06 Explorations ───────────────────────────────────────────── */}
      <Section id="explorations" n={6} label="Explorations" title="Beyond Q&amp;A: five questions we pushed on">
        <p className="cs-p">
          Our first robot work was about movement: in <Link href="/experience/human-robot-interaction/connection">Connection</Link> we
          captured two people dancing and turned that data into animation. Reachy brought the movement back into a room
          with people in it. Once the basic conversations worked, we used open-ended sessions to probe the edges: could
          it play a role, follow real math, hear music, feel a pulse, or hold a conversation with another robot?
          Each clip below is one of those questions.
        </p>

        <ol className="rp-qs" aria-label="Questions we explored">
          {EXPLORE.map((e, i) => (
            <li key={e.id} style={{ "--c": e.c } as CSSProperties}>
              <small>Q{i + 1} · {e.theme}</small><b>{e.q}</b>
            </li>
          ))}
        </ol>

        <MomentReel moments={EXPLORE_MOMENTS} label="explorations" />

        <h3 className="cs-h3 rp-h3">What we found, and how to build on it</h3>
        <div className="rp-find" role="table" aria-label="Findings and next builds per exploration">
          <div className="rp-find__row rp-find__head" role="row">
            <span role="columnheader">Question</span><span role="columnheader">What we found</span><span role="columnheader">Build on it</span>
          </div>
          {EXPLORE.map((e) => (
            <div key={e.id} className="rp-find__row" role="row" style={{ "--c": e.c } as CSSProperties}>
              <b role="cell">{e.q}</b><span role="cell">{e.found}</span><span role="cell">{e.next}</span>
            </div>
          ))}
        </div>

        <h3 className="cs-h3 rp-h3">Concrete next steps</h3>
        <div className="cs-three rp-steps">
          {NEXT_STEPS.map((g) => (
            <div key={g.when} className="cs-card" style={{ "--c": g.c } as CSSProperties}>
              <span className="cs-card__tag">{g.when}</span>
              <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="cs-h3 rp-h3">What a future implementation could look like</h3>
        <p className="cs-p">
          Put together, the explorations become one Reachy session for a classroom in Junín. It runs on a laptop with
          the robot, a clip-on heart-rate sensor and, when there&apos;s a second robot, a partner Reachy. Each block
          comes from a clip above.
        </p>
        <ol className="rp-flow" aria-label="A 60-minute Reachy workshop">
          {FLOW.map((f) => (
            <li key={f.t} style={{ "--c": f.c } as CSSProperties}>
              <small>{f.min}</small><b>{f.t}</b><span>{f.d}</span><em>From: {f.from}</em>
            </li>
          ))}
        </ol>
        <div className="rp-arch" aria-label="System sketch">
          {ARCH.map((a, i) => (
            <div key={a.t} className="rp-arch__box" style={{ "--c": a.c } as CSSProperties}>
              <small>{String(i + 1).padStart(2, "0")}</small><b>{a.t}</b><span>{a.d}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 07 Survey ─────────────────────────────────────────────────── */}
      <Section id="survey" n={7} label="Survey" title="What we asked, and why" tone="cream">
        <p className="cs-p">
          After their sessions, participants answered a branching questionnaire (consent first, about 5–10 minutes,
          anonymous). Each section maps to a question we need answered before Junín: Is Reachy understood? Does it help people
          learn? How do people see it? Would they come back?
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
            <Link href="/experience/human-robot-interaction/connection" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Where it started: Connection →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

const RP_CSS = `
  /* hero */
  .rp-hero__top { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(260px, 0.8fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
  @media (max-width: 860px) { .rp-hero__top { grid-template-columns: 1fr; } .rp-hero__bot { max-width: 360px; justify-self: center; width: 100%; } }
  .rp-hero h1 { margin: 0; font-size: clamp(52px, 7.4vw, 116px); line-height: 0.9; }
  .rp-hero h1 em { font-style: normal; color: var(--bauhaus-yellow); }
  .rp-hero__lede { margin: clamp(18px, 2.4vw, 28px) 0 0; max-width: 40ch; font-family: var(--font-body); font-size: clamp(18px, 1.75vw, 22px); line-height: 1.5; color: rgba(240,237,230,0.9); }
  .rp-hero__lede b { color: var(--bauhaus-yellow); }
  .rp-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(20px, 2.6vw, 30px); }
  .rp-hero__note { margin: 14px 0 0; text-align: center; font-family: var(--font-body); font-size: 13px; line-height: 1.5; color: rgba(240,237,230,0.6); }
  .rp-hero__clip { margin: clamp(32px, 4.6vw, 60px) 0 0; }
  .rp-hero__clip { display: grid; grid-template-columns: minmax(0, calc(68vh * 16 / 9)) minmax(200px, 1fr); gap: clamp(20px, 3vw, 40px); align-items: end; }
  .rp-hero__clip > .sc { grid-row: 1; grid-column: 1; }
  .rp-hero__cue { grid-row: 1; grid-column: 2; padding-bottom: 60px; max-width: 30ch; display: grid; gap: 10px; font-family: var(--font-body); color: rgba(240,237,230,0.8); font-size: 15px; }
  @media (max-width: 1000px) { .rp-hero__clip { grid-template-columns: 1fr; } .rp-hero__cue { grid-column: 1; padding-bottom: 0; max-width: none; } .rp-hero__clip > .sc { grid-row: 2; } }
  .rp-hero__cue span { font-size: clamp(16px, 1.5vw, 19px); line-height: 1.5; }
  .rp-hero__cue b { font: 800 12px var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; color: var(--bauhaus-yellow); }
  .rp-hero .rp-stats { margin-top: clamp(32px, 4.4vw, 56px); }

  /* feedback, shared */
  .rp a:focus-visible, .rp button:focus-visible, .rp summary:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .rp-hero a:focus-visible, .cs-sec--ink a:focus-visible, .cs-sec--ink button:focus-visible { outline-color: var(--bauhaus-yellow); }
  .rp .cs-btn { transition: transform 0.14s, box-shadow 0.14s, background 0.15s, color 0.15s; }
  .rp .cs-btn:hover, .rp .cs-btn:focus-visible { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--bauhaus-red); }
  .rp .cs-btn:active { transform: translate(1px, 1px); box-shadow: none; }
  .rp-h3--ink { color: var(--cream); }
  @media (prefers-reduced-motion: reduce) { .rp .cs-btn { transition: none; } }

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

  .rp-qs { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 1000px) { .rp-qs { grid-template-columns: 1fr 1fr; } }
  .rp-qs li { padding: 14px 16px; border: 2px solid var(--ink); border-top: 6px solid var(--c); background: #FFFDF7; display: grid; gap: 6px; align-content: start; }
  .rp-qs small { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); }
  .rp-qs b { font-family: var(--font-body); font-size: 16px; line-height: 1.35; }
  .rp-h3 { margin-top: clamp(40px, 5vw, 60px); }
  .rp-find { display: grid; border-top: 2px solid var(--ink); }
  .rp-find__row { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr) minmax(0, 1.2fr); gap: clamp(14px, 2vw, 28px); padding: 16px 0 16px 14px; border-bottom: 1px solid rgba(31,41,55,0.18); border-left: 4px solid var(--c, transparent); }
  .rp-find__head { padding-top: 10px; padding-bottom: 10px; font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  .rp-find__row b { font-family: var(--font-body); font-size: 16px; }
  .rp-find__row span { font-family: var(--font-body); font-size: 15px; line-height: 1.55; color: rgba(31,41,55,0.82); }
  @media (max-width: 800px) { .rp-find__row { grid-template-columns: 1fr; gap: 6px; } .rp-find__head { display: none; } }
  .rp-steps ul { margin: 0; padding-left: 18px; display: grid; gap: 8px; font-family: var(--font-body); font-size: 15px; line-height: 1.5; }
  .rp-flow { list-style: none; padding: 0; margin: 0 0 clamp(22px, 3vw, 32px); display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0; border: 2px solid var(--ink); }
  .rp-flow li { padding: 16px; display: grid; gap: 6px; align-content: start; background: #FFFDF7; border-top: 6px solid var(--c); }
  .rp-flow li + li { border-left: 1px solid rgba(31,41,55,0.2); }
  .rp-flow small { font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.6); }
  .rp-flow b { font-family: var(--font-body); font-size: 16px; line-height: 1.3; }
  .rp-flow span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.8); }
  .rp-flow em { font-style: normal; font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(31,41,55,0.55); }
  @media (max-width: 1000px) { .rp-flow { grid-template-columns: 1fr 1fr; } .rp-flow li + li { border-left: 0; } }
  @media (max-width: 560px) { .rp-flow { grid-template-columns: 1fr; } }
  .rp-arch { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
  .rp-arch__box { position: relative; padding: 16px 18px; background: var(--ink); color: var(--cream); border-left: 6px solid var(--c); display: grid; gap: 6px; }
  .rp-arch__box + .rp-arch__box::before { content: "→"; position: absolute; left: -24px; top: 50%; transform: translateY(-50%); color: var(--ink); font-size: 20px; font-weight: 800; }
  .rp-arch small { font-family: var(--font-geist-mono), monospace; font-size: 11px; opacity: 0.6; }
  .rp-arch b { font-family: var(--font-body); font-size: 15px; letter-spacing: 0.12em; text-transform: uppercase; }
  .rp-arch span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(240,237,230,0.82); }
  @media (max-width: 900px) { .rp-arch { grid-template-columns: 1fr 1fr; } .rp-arch__box + .rp-arch__box::before { display: none; } }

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

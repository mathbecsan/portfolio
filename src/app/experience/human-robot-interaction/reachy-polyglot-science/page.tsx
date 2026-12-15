import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, Section, SectionNav } from "@/components/CaseStudy";
import MomentReel, { type Moment } from "./MomentReel";
import SurveyExplorer, { type SurveySection } from "./SurveyExplorer";
import { REACHY_CSS } from "./ReachyBot";
import GreetingBot, { type Greeting } from "./GreetingBot";
import SwitchClip, { type SwitchLine } from "./SwitchClip";
import GestureDemo, { type BodyTag } from "./GestureDemo";
import ReachyBot from "./ReachyBot";
import RoomGrid, { type RoomTile } from "./RoomGrid";
import HeroReel from "./HeroReel";
import RobotScrollCompanion from "@/components/RobotScrollCompanion";

/* Human-Centered Robotics (Reachy Mini × Polyglot Science), honors thesis case study.
 * Sources: Dec 1 2026 user sessions (Downloads/Videos of user interactin), transcribed locally
 * with Whisper and lightly cleaned; the participant questionnaire (Google Form); the Junín teaser
 * and Invivo Lab flyer; exploration sessions (Human Robot Interactions folder). Web media lives in /public/case-studies/reachy-polyglot.
 * Conversation clips and the room loops are recut from the 1080p originals.
 * To add Junín footage after the trip: drop clips in that folder and fill the field notes below.
 *
 * Page rhythm: hero → key facts → seven numbered chapters, each opening with the same eyebrow + title,
 * alternating paper / cream / ink. Every video grid uses equal tiles (16:9, or a matched 9:16 + poster pair). */

const NAME = "Human-Centered Robotics";
const SUBTITLE = "Immersive Language and STEM Learning in Extreme Environments with Interactive Embodied AI";

export const metadata: Metadata = {
  title: `${NAME}: ${SUBTITLE} — Mathias Becerra`,
  description: "Honors thesis: a Reachy Mini robot that teaches science in your language and moves when it talks. Conversations, experiments and reactions from our first user sessions, on the way to rural schools in Junín, Peru.",
};

const M = "/case-studies/reachy-polyglot";
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeo7AXjboL0etGcy1vkmdc1AqCuJiqtw7xA9jmckkKpCWkxag/viewform";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "system", label: "The system" },
  { id: "room", label: "In the room" },
  { id: "conversations", label: "Conversations" },
  { id: "explorations", label: "Explorations" },
  { id: "findings", label: "Findings" },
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

/* 1080p recuts of the Dec 1 sessions (same in/out points as the original 720p cuts). */
const HD = (n: string) => ({ src: `${M}/m-${n}-hd.mp4`, poster: `${M}/m-${n}-hd-poster.jpg` });

/* ── Conversation moments (times are seconds into each web clip) ───────── */
const MOMENTS: Moment[] = [
  {
    id: "language-switch", title: "“Hablemos español”: asking Reachy to switch", theme: "Language", lang: "ES → EN → ES",
    blurb: "The participant asks in Spanish; Reachy first answers in English. One request later, it switches. Language was something to negotiate, not a setting.",
    ...HD("language-switch"),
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
    ...HD("portuguese"),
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
    ...HD("rural-peru"),
    lines: [
      { t: 1.2, who: "P", text: "Si quiero cambiar la educación en el Perú, ¿cuáles son algunas de las palancas de alto impacto en una economía emergente?", en: "If I want to change education in Peru, what are some high-impact levers for an emerging economy?" },
      { t: 22.5, who: "R", text: "Podrías enfocarte en digitalizar las zonas rurales y capacitar a los docentes en nuevas tecnologías.", en: "You could focus on bringing digital access to rural areas and training teachers in new technologies." },
      { t: 32.7, who: "R", text: "También, vincular los currículos con las demandas reales del mercado laboral.", en: "Also, linking curricula to the real demands of today's job market." },
    ],
  },
  {
    id: "sources", title: "“¿Tienes algún paper?”: checking the robot's sources", theme: "Trust", lang: "ES",
    blurb: "Instead of accepting the answer, the participant asks where it came from. Reachy says it is summarizing trends, not citing a paper.",
    ...HD("sources"),
    lines: [
      { t: 1, who: "P", text: "¿Tú lo dices con base a revisión de fuentes públicas? ¿Tienes algún paper que estés citando?", en: "Are you basing that on public sources? Is there a paper you're citing?" },
      { t: 17.5, who: "R", text: "Mi sugerencia viene de patrones generales de informes de organismos como el Banco Mundial y la UNESCO…", en: "My suggestion comes from general patterns in reports by organizations like the World Bank and UNESCO…" },
      { t: 28, who: "R", text: "No estoy citando un paper específico, sino sintetizando tendencias globales.", en: "I'm not citing a specific paper; I'm summarizing global trends." },
    ],
  },
  {
    id: "the-wheel", title: "“Tú sigues llevando el volante”: who decides?", theme: "Trust", lang: "ES",
    blurb: "The participant pushes on agency. Reachy's answer is the one we want every student in our workshops to hear.",
    ...HD("the-wheel"),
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
    ...HD("digital-concrete"),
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
    ...HD("roadmap"),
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
    ...HD("ppm"),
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

/* "In the room": six equal 16:9 loops cut from the 1080p session footage. */
const R = (n: string) => ({ src: `${M}/room-${n}.mp4`, poster: `${M}/room-${n}-poster.jpg` });
const ROOM: RoomTile[] = [
  { ...R("hands"), tag: "Gestures", caption: "Talking with their hands, mid-conversation" },
  { ...R("concrete"), tag: "STEM", caption: "Testing Reachy on 3D-printed concrete" },
  { ...R("robots"), tag: "Robot ↔ robot", caption: "Two Reachy Minis, talking in French" },
  { ...R("lean"), tag: "Listening", caption: "Leaning in for a course roadmap" },
  { ...R("thinking"), tag: "Thinking", caption: "Chin on hand, waiting for the answer" },
  { ...R("smile"), tag: "Reaction", caption: "Watching Reachy reply" },
];

/* Big-number spec grid under the hero. */
const SPECS = [
  { n: "30", u: "languages", d: "Reachy can listen and answer in with our setup" },
  { n: "9", u: "conversations", d: "recorded on Dec 1, playable below with transcripts" },
  { n: "5", u: "explorations", d: "role play, math, music, heartbeat, robot ↔ robot" },
  { n: "60", u: "min workshop", d: "the session we're taking to schools in Junín" },
];

const TICKER = ["Speaks 30 languages", "Moves when it talks", "First user sessions · Dec 1, 2026", "Quechua & Aymara next",
  "Rural schools in Junín, Peru", "Funded by Invivo Lab", "Reachy Mini × Polyglot Science"];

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

const STRIP = ["var(--bauhaus-red)", "var(--bauhaus-yellow)", "var(--bauhaus-blue)", "var(--cream)"];

export default function HumanCenteredRoboticsCaseStudy() {
  return (
    <main className="cs rp">
      <CaseStudyStyles />
      <style>{RP_CSS + REACHY_CSS}</style>
      <SiteNav current="Projects" />

      {/* ── Hero: full-bleed reel, split title ─────────────────────────── */}
      <header className="rp-hero">
        <HeroReel src={`${M}/hero-reel.mp4`} poster={`${M}/hero-reel-poster.jpg`} />
        <div className="rp-hero__shade" aria-hidden="true" />
        <div className="rp-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "Human-Robot Interaction", href: "/experience/human-robot-interaction" },
            { label: NAME },
          ]} />
          <p className="rp-chip rp-in" style={{ "--d": 0 } as CSSProperties}><span>RM·01</span>Honors thesis · 2026 · Reachy Mini × Polyglot Science</p>
          <h1 className="rp-title">
            <span className="rp-title__main rp-in" style={{ "--d": 1 } as CSSProperties}>{NAME}</span>
            <span className="rp-title__sub rp-in" style={{ "--d": 2 } as CSSProperties}>{SUBTITLE}</span>
          </h1>
          <p className="rp-hero__lede rp-in" style={{ "--d": 3 } as CSSProperties}>
            Reachy Mini is a desktop robot that answers in your language and acts out its replies with its head and
            antennas. We tested it with people at Stanford on December 1. In late December it comes with me to rural
            schools in <b>Junín, Peru</b>.
          </p>
          <div className="rp-hero__ctas rp-in" style={{ "--d": 4 } as CSSProperties}>
            <a className="cs-btn cs-btn--solid" href="#room">Watch the sessions ↓</a>
            <a className="cs-btn" href="#junin">The Junín plan ↓</a>
          </div>
          <div className="rp-hero__strip" aria-hidden="true">{STRIP.map((c) => <i key={c} style={{ background: c }} />)}</div>
        </div>
        <span className="rp-hero__cue" aria-hidden="true">Scroll</span>
      </header>

      {/* ── Ticker ─────────────────────────────────────────────────────── */}
      <div className="rp-ticker" aria-label={TICKER.join(" · ")}>
        <div className="rp-ticker__track" aria-hidden="true">
          {[0, 1].map((k) => (
            <span key={k}>{TICKER.map((t) => <b key={t}>{t}<i>✦</i></b>)}</span>
          ))}
        </div>
      </div>

      {/* ── Key facts: 4 numbers over 4 details, one grid ──────────────── */}
      <section className="rp-facts" aria-label="The project at a glance">
        <div className="rp-facts__grid">
          {SPECS.map((x, i) => (
            <div key={x.u} className="rp-fact rp-rv" style={{ "--i": i } as CSSProperties}><b>{x.n}</b><strong>{x.u}</strong><span>{x.d}</span></div>
          ))}
          <div className="rp-detail rp-rv" style={{ "--i": 0 } as CSSProperties}><small>Role</small><p>Co-founder of Polyglot Science; robot programming, study design, facilitation &amp; curriculum</p></div>
          <div className="rp-detail rp-rv" style={{ "--i": 1 } as CSSProperties}><small>Partners</small><p>Invivo Lab (workshop funding) · Stanford · CS334 collaborator Victoria Virgen (Heartsong)</p></div>
          <div className="rp-detail rp-rv" style={{ "--i": 2 } as CSSProperties}><small>Timeline</small><p>Fall 2026 → Junín workshops, late December 2026</p></div>
          <div className="rp-detail rp-rv" style={{ "--i": 3 } as CSSProperties}><small>Tools</small><p>Reachy Mini SDK, ElevenLabs Agents, heart-rate sensor, Whisper, Google Forms</p></div>
        </div>
      </section>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview ───────────────────────────────────────────────── */}
      <Section id="overview" n={1} label="Overview" title="What if the science teacher spoke your language, and moved?">
        <div className="rp-split" data-greet-scope="">
          <div className="rp-rv">
            <p className="cs-p">
              <b>Polyglot Science</b> is a project I co-founded that helps kids and teens from different language backgrounds
              get excited about science. We run workshops, coffee chats, mentorship programs and events where students
              learn science in their own language, from the most minoritized, like <b>Quechua</b> and <b>Aymara</b>, to
              those that open bigger opportunities, like <b>English, French and German</b>, so that language isn&apos;t a barrier.
            </p>
            <p className="cs-p">
              This fall we added a new collaborator, Reachy Mini, a desktop robot with a camera, a voice, a head that tilts
              and two expressive antennas. Before taking it to classrooms in Peru, we wanted to see how real people talk to
              it. On December 1 we ran our first user sessions: participants asked STEM questions in Spanish and English,
              pushed it into other languages and questioned its sources. In open-ended sessions we also tested what it
              could hear and feel, and let two Reachys talk to each other. Then participants filled out a questionnaire.
            </p>
            <ul className="rp-langs" aria-label="Languages in Polyglot Science">
              {["Quechua", "Aymara", "Español", "English", "Français", "Deutsch", "Português"].map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
          <div className="rp-greet rp-rv">
            <GreetingBot greetings={GREETINGS} />
            <p className="rp-greet__note">Scroll, or pick a language. Reachy speaks the last five today; Quechua and Aymara are the goal.</p>
          </div>
        </div>
        <div className="rp-pair">
          <div className="cs-hmw rp-rv">
            <small>How might we</small>
            <p>…use an embodied robot so that language stops being a barrier to science, from Quechua and Aymara to English, French and German?</p>
          </div>
          <div className="cs-card rp-rv" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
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

      {/* ── 02 The system ─────────────────────────────────────────────── */}
      <Section id="system" n={2} label="The system" title="Listen, think, move" tone="cream">
        <p className="cs-p">
          To make Reachy a workshop partner, I programmed it as a multilingual conversational companion (<em>Reachy
          Heartsong</em>, built for CS334 with Victoria Virgen). It listens, answers and acts out its replies with its body.
        </p>
        <ol className="rp-trio">
          {[
            { t: "Listen", c: "var(--bauhaus-red)", d: "Speech recognition in the 30 most-spoken languages it supports. Reachy follows the speaker when they switch, and can be interrupted mid-sentence like a person." },
            { t: "Think", c: "var(--bauhaus-yellow)", d: "An LLM agent with a web-search tool and camera context, so it can greet people by what it sees and look things up during the conversation." },
            { t: "Move", c: "var(--bauhaus-blue)", d: "Each reply starts with one tag from a fixed list, like [laughs], [happy] or [nods]. The voice acts it out and the robot plays the matching gesture." },
          ].map((x, i) => (
            <li key={x.t} className="rp-rv" style={{ "--c": x.c, "--i": i } as CSSProperties}>
              <small>{String(i + 1).padStart(2, "0")}</small><b>{x.t}</b><p>{x.d}</p>
            </li>
          ))}
        </ol>
        <h3 className="cs-h3 rp-h3">Body language</h3>
        <p className="cs-p">
          Text on a screen can&apos;t lean in. Reachy&apos;s gestures were what participants talked about most afterwards:
          <em> “When he&apos;s searching for information… he&apos;s shaking his head a little bit. It was fun to watch.”</em>
        </p>
        <div className="rp-rv"><GestureDemo tags={BODY} /></div>
      </Section>

      {/* ── 03 In the room ────────────────────────────────────────────── */}
      <Section id="room" n={3} label="In the room" title="Watch it switch languages" tone="ink">
        <div className="rp-feature">
          <div className="rp-feature__clip rp-rv">
            <SwitchClip src={`${M}/m-language-switch-hd.mp4`} poster={`${M}/m-language-switch-hd-poster.jpg`} lines={SWITCH}
              label="A participant asks Reachy a question in Spanish; Reachy answers in English, then switches to Spanish when asked" />
          </div>
          <div className="rp-feature__copy rp-rv">
            <p className="rp-kicker">Roll the tape <span>· sound on</span></p>
            <p className="cs-p">
              A participant asks in Spanish. Reachy answers in English until he asks: <b>“Hablemos español.”</b> The
              transcript follows along on the picture; the strip under it shows the language of every line. Click a
              segment to jump there.
            </p>
            <p className="cs-p">Below, six moments from around the room on December 1. Every clip is recut from the original 1080p footage.</p>
          </div>
        </div>
        <RoomGrid tiles={ROOM} />
      </Section>

      {/* ── 04 Conversations ──────────────────────────────────────────── */}
      <Section id="conversations" n={4} label="Conversations" title="Questions, answers and reactions">
        <p className="cs-p">
          Nine moments from the Dec 1 sessions. Pick one to play it with sound; the transcript follows along and you can
          click any line to jump there. Participants nicknamed Reachy <em>“Richie”</em>. Transcripts were made with Whisper
          and lightly cleaned, with English glosses for Spanish and Portuguese.
        </p>
        <MomentReel moments={MOMENTS} />
      </Section>

      {/* ── 05 Explorations ───────────────────────────────────────────── */}
      <Section id="explorations" n={5} label="Explorations" title="Beyond Q&amp;A: five questions we pushed on" tone="cream">
        <p className="cs-p">
          Our first robot work was about movement: in <Link href="/experience/human-robot-interaction/connection">Connection</Link> we
          captured two people dancing and turned that data into animation. Reachy brought the movement back into a room
          with people in it. Once the basic conversations worked, we used open-ended sessions to probe the edges: could
          it play a role, follow real math, hear music, feel a pulse, or hold a conversation with another robot?
        </p>
        <ol className="rp-qs" aria-label="Questions we explored">
          {EXPLORE.map((e, i) => (
            <li key={e.id} className="rp-rv" style={{ "--c": e.c, "--i": i } as CSSProperties}>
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
            <div key={e.id} className="rp-find__row rp-rv" role="row" style={{ "--c": e.c } as CSSProperties}>
              <b role="cell">{e.q}</b><span role="cell">{e.found}</span><span role="cell">{e.next}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 06 Findings + survey ──────────────────────────────────────── */}
      <Section id="findings" n={6} label="Findings" title="Six things the footage taught us">
        <p className="cs-p">Early observations from the recordings. They are qualitative and will be checked against the survey once responses are in.</p>
        <ol className="rp-learn">
          {LEARNINGS.map((l, i) => (
            <li key={l.t} className="rp-rv" style={{ "--c": l.c, "--i": i % 3 } as CSSProperties}>
              <b>{String(i + 1).padStart(2, "0")}</b><strong>{l.t}</strong><span>{l.d}</span>
            </li>
          ))}
        </ol>
        <blockquote className="cs-quote rp-rv">
          <p>“Yo puedo darte el mapa, pero tú eres quien sabe hacia dónde caminar.”</p>
          <cite>Reachy, Dec 1 session · “I can give you the map, but you&apos;re the one who knows where to walk.”</cite>
        </blockquote>
        <h3 className="cs-h3 rp-h3">The survey: what we asked, and why</h3>
        <p className="cs-p">
          After their sessions, participants answered a branching questionnaire (consent first, about 5–10 minutes,
          anonymous). Each section maps to a question we need answered before Junín: Is Reachy understood? Does it help people
          learn? How do people see it? Would they come back?
        </p>
        <SurveyExplorer sections={SURVEY} formUrl={FORM_URL} />
      </Section>

      {/* ── 07 Next: Junín ────────────────────────────────────────────── */}
      <Section id="junin" n={7} label="Next: Junín" title="Aprende con Reachy Mini" tone="ink">
        <p className="cs-p">
          At the end of December, Reachy comes with me to Peru to co-teach free workshops in languages, science and
          technology at rural schools in <b>Junín</b>, funded by <b>Invivo Lab</b>. This is where the online program
          becomes hands-on, and where we&apos;ll run the same survey with students.
        </p>
        <ol className="rp-road" aria-label="Project roadmap">
          {ROADMAP.map((r, i) => (
            <li key={r.t} className={`rp-rv${i >= 4 ? " is-next" : ""}`} style={{ "--i": i } as CSSProperties}>
              <small>{r.when}</small><b>{r.t}</b><span>{r.d}</span>
            </li>
          ))}
        </ol>

        <div className="rp-junin">
          <div className="rp-media-pair">
            <Figure className="rp-phone rp-rv" caption="Teaser for the Junín workshops, made from the Dec 1 sessions.">
              <video className="cs-video" src={`${M}/junin-teaser-8bd53677.mp4`} poster={`${M}/junin-teaser-poster-ccbfa1fd.jpg`}
                controls playsInline preload="none" aria-label="Spanish teaser video: Conoce a Reachy Mini, practica idiomas, explora la ciencia" />
            </Figure>
            <Figure className="rp-flyer rp-rv" caption="Workshop flyer for schools and families.">
              <img src={`${M}/junin-flyer-cc4ffe01.jpg`} alt="Flyer: Aprende con Reachy Mini. Free workshops in languages, math, and science and robotics, with Mathias Becerra Sanchez, Stanford University, funded by Invivo Lab" loading="lazy" decoding="async" />
            </Figure>
          </div>
          <div className="rp-modules">
            <h3 className="cs-h3">The curriculum: embodied AI in three modules</h3>
            {MODULES.map((m, i) => (
              <div key={m.t} className="rp-module rp-rv" style={{ "--c": m.c, "--i": i } as CSSProperties}>
                <b>{m.t}</b><small>{m.en}</small><p>{m.d}</p>
              </div>
            ))}
            <p className="rp-cta rp-rv">¡Aprende junto a un robot amigable y trae muchas preguntas!<small>Learn alongside a friendly robot, and bring lots of questions!</small></p>
          </div>
        </div>

        <h3 className="cs-h3 rp-h3 rp-h3--ink">A 60-minute Reachy session</h3>
        <p className="cs-p">
          Put together, the explorations become one Reachy session for a classroom in Junín. It runs on a laptop with
          the robot, a clip-on heart-rate sensor and, when there&apos;s a second robot, a partner Reachy. Each block
          comes from a clip above.
        </p>
        <ol className="rp-flow" aria-label="A 60-minute Reachy workshop">
          {FLOW.map((f, i) => (
            <li key={f.t} className="rp-rv" style={{ "--c": f.c, "--i": i } as CSSProperties}>
              <small>{f.min}</small><b>{f.t}</b><span>{f.d}</span><em>From: {f.from}</em>
            </li>
          ))}
        </ol>
        <div className="rp-arch" aria-label="System sketch">
          {ARCH.map((a, i) => (
            <div key={a.t} className="rp-arch__box rp-rv" style={{ "--c": a.c, "--i": i } as CSSProperties}>
              <small>{String(i + 1).padStart(2, "0")}</small><b>{a.t}</b><span>{a.d}</span>
            </div>
          ))}
        </div>

        <h3 className="cs-h3 rp-h3 rp-h3--ink">Concrete next steps</h3>
        <div className="rp-steps">
          {NEXT_STEPS.map((g, i) => (
            <div key={g.when} className="cs-card rp-rv" style={{ "--c": g.c, "--i": i } as CSSProperties}>
              <span className="cs-card__tag" style={{ "--tc": "var(--ink)" } as CSSProperties}>{g.when}</span>
              <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>

        <div className="rp-field" aria-label="Field notes from Junín, coming soon">
          {["Classroom clips", "Student reactions", "Survey results", "Quechua sessions"].map((t, i) => (
            <div key={t} className="rp-rv" style={{ "--i": i } as CSSProperties}><span className="cs-status">Coming Jan 2027</span><b>{t}</b></div>
          ))}
        </div>
      </Section>

      {/* ── Sign-off ──────────────────────────────────────────────────── */}
      <section className="rp-end" aria-label="End of session">
        <div className="rp-end__inner">
          <div className="rp-end__bot"><ReachyBot gesture="sleep" title="Reachy Mini, asleep" /></div>
          <div>
            <p className="rp-kicker rp-kicker--dark">End of session <span>· for now</span></p>
            <p className="rp-end__title">“Ve a dormir, Reachy.”</p>
            <p className="rp-end__p">That&apos;s how every session ends: Reachy says goodnight and droops off to sleep. The next one starts in a classroom in Junín. Field notes land here in January 2027.</p>
            <div className="rp-hero__ctas">
              <a className="cs-btn cs-btn--solid" href="#junin">See the Junín plan ↑</a>
              <a className="cs-btn" href={FORM_URL} target="_blank" rel="noopener noreferrer">Take the survey ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="cs-sec cs-sec--ink" aria-label="Credits">
        <div className="cs-sec__inner">
          <div className="cs-credits">
            <div><h3>Project</h3><p>{NAME}: {SUBTITLE}. Honors thesis with Polyglot Science, co-founded by Mathias Becerra</p></div>
            <div><h3>With</h3><p>Invivo Lab (funding)<br />Victoria Virgen (Heartsong, CS334)<br />All our Dec 1 participants</p></div>
            <div><h3>Music in the teaser</h3><p>“Notanico Merengue”, Kevin MacLeod (incompetech.com), CC BY 4.0</p></div>
          </div>
          <div className="cs-next">
            <Link href="/experience/human-robot-interaction" className="cs-btn" transitionTypes={["nav-back"]}>← Human-Robot Interaction</Link>
            <Link href="/experience/human-robot-interaction/connection" className="cs-btn cs-btn--solid" transitionTypes={["nav-forward"]}>Where it started: Connection →</Link>
          </div>
        </div>
      </section>
      <RobotScrollCompanion robot="reachy" accent="#FBBF24" sections={SECTIONS} />
    </main>
  );
}

const RP_CSS = `
  /* ── hero: full-bleed reel ── */
  .rp-hero { position: relative; overflow: hidden; isolation: isolate; min-height: min(100svh, 900px); display: grid; align-items: end; background: var(--ink); color: var(--cream);
    padding: calc(var(--site-nav-h) + clamp(28px, 4vw, 56px)) var(--gutter) clamp(56px, 7vw, 96px); }
  .rp-hero__reel { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; transform-origin: 60% 40%; animation: rp-reel-in 2.6s cubic-bezier(0.22,1,0.36,1) both; }
  .rp-hero__shade { position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: linear-gradient(90deg, rgba(13,13,13,0.94) 0%, rgba(13,13,13,0.78) 42%, rgba(13,13,13,0.25) 100%), linear-gradient(0deg, rgba(13,13,13,0.9) 0%, transparent 40%); }
  @keyframes rp-reel-in { from { transform: scale(1.14); filter: saturate(0.4) brightness(0.6); } to { transform: none; filter: none; } }
  .rp-hero__inner { width: 100%; max-width: 1200px; margin: 0 auto; }
  .rp-hero .crumbs { color: var(--cream); }
  .rp-in { animation: rp-rise 0.9s cubic-bezier(0.22,1,0.36,1) calc(0.25s + var(--d) * 0.12s) both; }
  @keyframes rp-rise { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
  .rp-chip { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: clamp(18px, 2.4vw, 30px) 0 18px; padding: 5px 14px 5px 5px; border-radius: 999px; border: 1px solid rgba(240,237,230,0.3);
    background: rgba(13,13,13,0.4); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    font: 700 12px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(240,237,230,0.85); }
  .rp-chip span { padding: 4px 9px; border-radius: 999px; background: var(--bauhaus-yellow); color: var(--ink); font-family: var(--font-geist-mono), monospace; letter-spacing: 0.04em; }
  .rp-title { margin: 0; display: grid; gap: clamp(10px, 1.4vw, 18px); max-width: 1000px; font-weight: 400; }
  .rp-title__main { display: block; font: 400 clamp(60px, 9.6vw, 148px)/0.86 var(--font-display); text-transform: uppercase; letter-spacing: 0.005em; }
  .rp-title__sub { display: block; max-width: 30ch; font: 600 clamp(19px, 2.1vw, 30px)/1.25 var(--font-body); color: var(--bauhaus-yellow); letter-spacing: -0.005em; }
  .rp-hero__lede { margin: clamp(16px, 2vw, 24px) 0 0; max-width: 52ch; font: 400 clamp(16px, 1.45vw, 20px)/1.6 var(--font-body); color: rgba(240,237,230,0.86); }
  .rp-hero__lede b { color: var(--bauhaus-yellow); }
  .rp-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(20px, 2.6vw, 30px); }
  .rp-hero__strip { display: flex; gap: 6px; margin-top: clamp(28px, 4vw, 44px); }
  .rp-hero__strip i { width: 48px; height: 6px; transform-origin: left; animation: rp-strip 0.7s cubic-bezier(0.22,1,0.36,1) both; }
  .rp-hero__strip i:nth-child(1) { animation-delay: 1s; } .rp-hero__strip i:nth-child(2) { animation-delay: 1.08s; } .rp-hero__strip i:nth-child(3) { animation-delay: 1.16s; } .rp-hero__strip i:nth-child(4) { animation-delay: 1.24s; }
  @keyframes rp-strip { from { transform: scaleX(0); } }
  .rp-hero__cue { position: absolute; right: var(--gutter); bottom: clamp(20px, 3vw, 32px); font: 700 11px var(--font-geist-mono), monospace; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(240,237,230,0.6);
    writing-mode: vertical-rl; padding-bottom: 54px; }
  .rp-hero__cue::after { content: ""; position: absolute; left: 50%; bottom: 0; width: 1px; height: 44px; background: rgba(240,237,230,0.6); transform-origin: top; animation: rp-cue 1.8s ease-in-out infinite; }
  @keyframes rp-cue { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); transform-origin: top; } 51% { transform-origin: bottom; } 100% { transform: scaleY(0); transform-origin: bottom; } }
  @media (max-width: 700px) {
    .rp-hero { min-height: auto; }
    .rp-hero__shade { background: linear-gradient(0deg, rgba(13,13,13,0.96) 0%, rgba(13,13,13,0.82) 55%, rgba(13,13,13,0.45) 100%); }
    .rp-hero__cue { display: none; }
    .rp-chip { border-radius: 16px; font-size: 11px; }
  }

  /* ── ticker ── */
  .rp-ticker { overflow: hidden; background: var(--bauhaus-yellow); color: var(--ink); border-block: 2px solid var(--ink); }
  .rp-ticker__track { display: flex; width: max-content; animation: rp-marquee 38s linear infinite; }
  .rp-ticker__track > span { display: flex; flex-shrink: 0; }
  .rp-ticker b { display: inline-flex; align-items: center; gap: 22px; padding: 12px 0 10px 22px; font: 400 clamp(20px, 2vw, 28px)/1 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }
  .rp-ticker i { font-style: normal; font-size: 0.6em; color: var(--bauhaus-red); }
  @keyframes rp-marquee { to { transform: translateX(-50%); } }

  /* ── key facts: one 4-column grid, numbers above details ── */
  .rp-facts { background: #F0EDE6; padding: clamp(44px, 6vw, 80px) var(--gutter); }
  .rp-facts__grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
  .rp-fact, .rp-detail { padding: 22px 20px 22px 0; display: grid; gap: 6px; align-content: start; }
  .rp-fact:not(:nth-child(4n+1)), .rp-detail:not(:nth-child(4n+1)) { padding-left: 20px; border-left: 1px solid rgba(31,41,55,0.18); }
  .rp-detail { border-top: 1px solid rgba(31,41,55,0.18); }
  .rp-fact b { font: 400 clamp(64px, 7vw, 104px)/0.85 var(--font-display); color: var(--ink); }
  .rp-fact:nth-child(1) b { color: var(--bauhaus-red); } .rp-fact:nth-child(2) b { color: var(--bauhaus-blue); } .rp-fact:nth-child(3) b { color: #C98A00; }
  .rp-fact strong { font: 800 12px var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; }
  .rp-fact span { font: 400 14px/1.45 var(--font-body); color: rgba(31,41,55,0.72); }
  .rp-detail small { font: 800 11px var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; color: rgba(31,41,55,0.55); }
  .rp-detail p { margin: 0; font: 400 15px/1.5 var(--font-body); color: var(--ink); }
  @media (max-width: 860px) {
    .rp-facts__grid { grid-template-columns: 1fr 1fr; }
    .rp-fact:not(:nth-child(4n+1)), .rp-detail:not(:nth-child(4n+1)) { padding-left: 0; border-left: 0; }
    .rp-fact:nth-child(even), .rp-detail:nth-child(even) { padding-left: 16px !important; border-left: 1px solid rgba(31,41,55,0.18) !important; }
    .rp-fact:nth-child(n+3) { border-top: 1px solid rgba(31,41,55,0.18); }
  }

  /* ── chapter rhythm: heads and blocks rise in as they enter the viewport ── */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .rp .cs-sec__inner > .cs-eyebrow, .rp .cs-sec__inner > .cs-h2, .rp-rv {
        animation: rp-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 55%;
      }
      .rp .cs-sec__inner > .cs-eyebrow span { animation: rp-pop linear both; animation-timeline: view(); animation-range: entry 10% entry 60%; }
      .rp-rv[style*="--i"] { animation-range: entry calc(var(--i, 0) * 6%) entry calc(55% + var(--i, 0) * 6%); }
    }
  }
  @keyframes rp-pop { from { transform: scale(0) rotate(-90deg); } to { transform: none; } }
  .rp-h3 { margin-top: clamp(40px, 5vw, 64px); }
  .rp-h3--ink, .cs-sec--ink .cs-h3 { color: var(--cream); }

  /* ── 01 overview ── */
  .rp-split { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
  @media (max-width: 900px) { .rp-split { grid-template-columns: 1fr; } }
  .rp-greet { background: var(--ink); color: var(--cream); padding: clamp(22px, 3vw, 36px) clamp(18px, 2.4vw, 30px); box-shadow: 10px 10px 0 var(--bauhaus-yellow); }
  .rp-greet__note { margin: 14px 0 0; text-align: center; font: 400 13px/1.5 var(--font-body); color: rgba(240,237,230,0.62); }
  .rp-langs { list-style: none; padding: 0; margin: 20px 0 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .rp-langs li { padding: 6px 12px; border: 2px solid var(--ink); background: #FFFDF7; font: 700 14px var(--font-body); transition: transform 0.2s, background 0.2s, color 0.2s; }
  .rp-langs li:hover { transform: translateY(-3px); background: var(--bauhaus-yellow); }
  .rp-langs li:nth-child(-n+2) { background: var(--bauhaus-red); border-color: var(--bauhaus-red); color: #fff; }
  .rp-pair { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 3vw, 40px); margin-top: clamp(36px, 5vw, 60px); align-items: stretch; }
  .rp-pair .cs-hmw { margin: 0; max-width: none; }
  @media (max-width: 900px) { .rp-pair { grid-template-columns: 1fr; } }

  /* ── 02 system ── */
  .rp-trio { list-style: none; padding: 0; margin: clamp(24px, 3vw, 36px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 900px) { .rp-trio { grid-template-columns: 1fr; } }
  .rp-trio li { position: relative; overflow: hidden; padding: clamp(20px, 2.4vw, 30px); background: #FFFDF7; border: 2px solid var(--ink); display: grid; gap: 8px; align-content: start;
    transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s; }
  .rp-trio li::before { content: ""; position: absolute; left: 0; top: 0; right: 0; height: 6px; background: var(--c); transform-origin: left; transition: height 0.35s cubic-bezier(0.22,1,0.36,1); }
  .rp-trio li:hover { transform: translateY(-4px); box-shadow: 8px 8px 0 var(--c); }
  .rp-trio small { font: 700 12px var(--font-geist-mono), monospace; color: rgba(31,41,55,0.5); margin-top: 6px; }
  .rp-trio b { font: 400 clamp(36px, 3.6vw, 52px)/0.9 var(--font-display); text-transform: uppercase; }
  .rp-trio p { margin: 0; font: 400 15px/1.6 var(--font-body); color: rgba(31,41,55,0.82); }

  /* ── 03 in the room ── */
  .rp-feature { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.8fr); gap: clamp(24px, 3.4vw, 48px); align-items: center; margin-bottom: clamp(36px, 5vw, 60px); }
  .rp-feature__clip { padding: 0 10px 10px 0; }
  @media (max-width: 960px) { .rp-feature { grid-template-columns: 1fr; } }
  .rp-kicker { margin: 0 0 12px; font: 800 12px var(--font-body); letter-spacing: 0.22em; text-transform: uppercase; color: var(--bauhaus-yellow); }
  .rp-kicker span { color: rgba(240,237,230,0.5); font-weight: 600; }
  .rp-kicker--dark { color: var(--bauhaus-red); } .rp-kicker--dark span { color: rgba(31,41,55,0.55); }
  .rp-feature .cs-p b { color: var(--cream); }

  /* ── 04/05 reels share MomentReel; questions + findings ── */
  .rp-qs { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 1000px) { .rp-qs { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rp-qs li:last-child { grid-column: 1 / -1; } }
  .rp-qs li { padding: 14px 16px; border: 2px solid var(--ink); border-top: 6px solid var(--c); background: #FFFDF7; display: grid; gap: 6px; align-content: start; transition: transform 0.25s, box-shadow 0.25s; }
  .rp-qs li:hover { transform: translateY(-3px); box-shadow: 5px 5px 0 var(--c); }
  .rp-qs small { font: 400 11px var(--font-geist-mono), monospace; color: rgba(31,41,55,0.6); }
  .rp-qs b { font: 700 16px/1.35 var(--font-body); }
  .rp-find { display: grid; border-top: 2px solid var(--ink); }
  .rp-find__row { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr) minmax(0, 1.2fr); gap: clamp(14px, 2vw, 28px); padding: 16px 0 16px 14px; border-bottom: 1px solid rgba(31,41,55,0.18); border-left: 4px solid var(--c, transparent); }
  .rp-find__head { padding-top: 10px; padding-bottom: 10px; font: 800 11px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  .rp-find__row b { font: 700 16px var(--font-body); }
  .rp-find__row span { font: 400 15px/1.55 var(--font-body); color: rgba(31,41,55,0.82); }
  @media (max-width: 800px) { .rp-find__row { grid-template-columns: 1fr; gap: 6px; } .rp-find__head { display: none; } }

  /* ── 06 findings ── */
  .rp-learn { list-style: none; padding: 0; margin: 0 0 8px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 900px) { .rp-learn { grid-template-columns: 1fr; } }
  .rp-learn li { border: 2px solid var(--ink); background: #FFFDF7; padding: 20px 22px; box-shadow: 6px 6px 0 var(--c); display: grid; gap: 6px; align-content: start; transition: transform 0.25s, box-shadow 0.25s; }
  .rp-learn li:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--c); }
  .rp-learn b { font: 400 12px var(--font-geist-mono), monospace; color: rgba(31,41,55,0.55); }
  .rp-learn strong { font: 700 18px var(--font-body); }
  .rp-learn span { font: 400 15px/1.6 var(--font-body); color: rgba(31,41,55,0.8); }

  /* ── 07 Junín ── */
  .rp-road { list-style: none; padding: 0; margin: clamp(28px, 4vw, 44px) 0 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 2px solid rgba(240,237,230,0.5); }
  .rp-road li { position: relative; padding: 22px 14px 0 0; }
  .rp-road li::before { content: ""; position: absolute; top: -9px; left: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--bauhaus-yellow); border: 2px solid var(--ink); box-shadow: 0 0 0 2px rgba(240,237,230,0.5); }
  .rp-road li.is-next::before { background: var(--ink); border: 2px dashed var(--bauhaus-yellow); box-shadow: none; }
  .rp-road small { display: block; font: 400 11px var(--font-geist-mono), monospace; color: var(--bauhaus-yellow); }
  .rp-road b { display: block; font: 700 16px var(--font-body); margin: 4px 0 6px; color: var(--cream); }
  .rp-road span { font: 400 14px/1.5 var(--font-body); color: rgba(240,237,230,0.72); }
  @media (max-width: 900px) { .rp-road { grid-template-columns: 1fr 1fr; row-gap: 26px; } }
  .rp-junin { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(24px, 3.4vw, 48px); align-items: start; margin-top: clamp(40px, 5vw, 64px); }
  @media (max-width: 960px) { .rp-junin { grid-template-columns: 1fr; } }
  /* teaser (9:16) and flyer (1054×1492) share one height: columns in proportion to their widths */
  .rp-media-pair { display: grid; grid-template-columns: 0.5625fr 0.7064fr; gap: clamp(12px, 1.6vw, 20px); align-items: start; }
  .rp-phone .cs-video { aspect-ratio: 9 / 16; object-fit: cover; }
  .rp-flyer .cs-fig__media { background: #fff; }
  .rp-flyer .cs-fig__media img { aspect-ratio: 1054 / 1492; object-fit: cover; }
  .rp-media-pair .cs-fig__media { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s; }
  .rp-media-pair .cs-fig:hover .cs-fig__media { transform: translateY(-4px); box-shadow: 8px 8px 0 var(--bauhaus-yellow); }
  .rp-module { margin-top: 12px; padding: 16px 18px; background: var(--c); color: var(--ink); box-shadow: 4px 4px 0 rgba(0,0,0,0.35); transition: transform 0.25s; }
  .rp-module:hover { transform: translateX(6px); }
  .rp-module b { font: 800 15px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .rp-module small { margin-left: 8px; font: 400 12px var(--font-body); opacity: 0.7; }
  .rp-module p { margin: 6px 0 0; font: 400 15px/1.5 var(--font-body); }
  .rp-cta { margin: 18px 0 0; padding: 14px 18px; background: #FB923C; color: var(--ink); font: 800 17px/1.35 var(--font-body); }
  .rp-cta small { display: block; font-weight: 600; font-size: 13px; opacity: 0.75; margin-top: 4px; }
  .rp-flow { list-style: none; padding: 0; margin: 0 0 clamp(22px, 3vw, 32px); display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0; border: 2px solid var(--cream); }
  .rp-flow li { padding: 16px; display: grid; gap: 6px; align-content: start; background: #FFFDF7; color: var(--ink); border-top: 6px solid var(--c); }
  .rp-flow li + li { border-left: 1px solid rgba(31,41,55,0.2); }
  .rp-flow small { font: 400 11px var(--font-geist-mono), monospace; color: rgba(31,41,55,0.6); }
  .rp-flow b { font: 700 16px/1.3 var(--font-body); }
  .rp-flow span { font: 400 14px/1.5 var(--font-body); color: rgba(31,41,55,0.8); }
  .rp-flow em { font-style: normal; font: 400 11px var(--font-geist-mono), monospace; color: rgba(31,41,55,0.55); }
  @media (max-width: 1000px) { .rp-flow { grid-template-columns: repeat(3, minmax(0, 1fr)); } .rp-flow li + li { border-left: 0; } }
  @media (max-width: 560px) { .rp-flow { grid-template-columns: 1fr; } }
  .rp-arch { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
  .rp-arch__box { position: relative; padding: 16px 18px; background: #1a1a1a; color: var(--cream); border: 1px solid rgba(240,237,230,0.18); border-left: 6px solid var(--c); display: grid; gap: 6px; }
  .rp-arch__box + .rp-arch__box::before { content: "→"; position: absolute; left: -23px; top: 50%; transform: translateY(-50%); color: var(--cream); font-size: 18px; font-weight: 800; }
  .rp-arch small { font: 400 11px var(--font-geist-mono), monospace; opacity: 0.6; }
  .rp-arch b { font: 700 15px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .rp-arch span { font: 400 14px/1.5 var(--font-body); color: rgba(240,237,230,0.82); }
  @media (max-width: 900px) { .rp-arch { grid-template-columns: 1fr 1fr; gap: 14px; } .rp-arch__box + .rp-arch__box::before { display: none; } }
  .rp-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); }
  @media (max-width: 900px) { .rp-steps { grid-template-columns: 1fr; } }
  .rp-steps ul { margin: 0; padding-left: 18px; display: grid; gap: 8px; font: 400 15px/1.5 var(--font-body); color: var(--charcoal); }
  .rp-field { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: clamp(28px, 4vw, 44px); }
  @media (max-width: 900px) { .rp-field { grid-template-columns: 1fr 1fr; } }
  .rp-field div { display: grid; gap: 10px; align-content: start; min-height: 120px; padding: 18px; border: 2px dashed rgba(240,237,230,0.35); color: var(--cream); transition: border-color 0.25s; }
  .rp-field div:hover { border-color: var(--bauhaus-yellow); }
  .rp-field .cs-status { justify-self: start; margin: 0; color: var(--bauhaus-yellow); }
  .rp-field b { font: 700 17px var(--font-body); }

  /* ── sign-off ── */
  .rp-end { background: var(--bauhaus-yellow); color: var(--ink); padding: clamp(48px, 6vw, 88px) var(--gutter); }
  .rp-end__inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: minmax(140px, 260px) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
  @media (max-width: 700px) { .rp-end__inner { grid-template-columns: 1fr; } .rp-end__bot { max-width: 180px; } }
  .rp-end__title { margin: 10px 0 12px; font: 400 clamp(48px, 7vw, 104px)/0.9 var(--font-display); text-transform: uppercase; }
  .rp-end__p { margin: 0; max-width: 52ch; font: 400 clamp(16px, 1.4vw, 19px)/1.6 var(--font-body); }
  .rp-end .cs-btn { border-color: var(--ink); color: var(--ink); }
  .rp-end .cs-btn--solid { background: var(--ink); color: var(--cream); }

  /* ── feedback, shared ── */
  .rp a:focus-visible, .rp button:focus-visible, .rp summary:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
  .rp-hero a:focus-visible, .cs-sec--ink a:focus-visible, .cs-sec--ink button:focus-visible { outline-color: var(--bauhaus-yellow); }
  .rp .cs-btn { transition: transform 0.14s, box-shadow 0.14s, background 0.15s, color 0.15s; }
  .rp .cs-btn:hover, .rp .cs-btn:focus-visible { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--bauhaus-red); }
  .rp .cs-btn:active { transform: translate(1px, 1px); box-shadow: none; }

  @media (prefers-reduced-motion: reduce) {
    .rp-hero__reel, .rp-in, .rp-hero__strip i, .rp-hero__cue::after, .rp-ticker__track { animation: none; }
    .rp .cs-btn, .rp-trio li, .rp-qs li, .rp-learn li, .rp-module, .rp-langs li, .rp-media-pair .cs-fig__media { transition: none; }
  }
`;

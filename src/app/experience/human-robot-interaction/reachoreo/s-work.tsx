import { Figure, FullVideo, Section } from "@/components/CaseStudy";
import { Count, Gallery, type Shot } from "./Interactive";
import { Loop, Scrolly, type PItem, type SStep } from "./Players";
import { PlayPanel, type Level, type Mode } from "./Play";
import { PlacesPanel, type HeadsetClip, type Place } from "./Places";
import { CrewPanel, type Card3, type Companion } from "./Crew";
import { VoicesPanel } from "./Voices";
import { TechPanel } from "./Tech";
import { SessionsPanel, type PSession } from "./Sessions";
import { BLU, Card, H, Q, RED, SKY, YEL, clip, css, m } from "./lib";

/* 2. The Work — what Reachoreo is in its final form, how a visit unfolds, what the technology does, the
 * documentation, and the argument. The page's representative section: tabs, a scroll-synced story, a playlist. */

const MODES: Mode[] = [
  { id: "coach", name: "Dance with the coach", line: "Follow the coach’s choreography.", color: RED, tag: "Mode 1 · scored", title: "Follow the coach, beat by beat",
    clip: clip("g03-merengue"), alt: "Merengue level: the coach dances in front of the player's blue avatar while ratings pop up on each beat",
    body: <><p>Eight levels in eight styles: merengue, samba with capoeira steps, salsa, hip-hop, disco, swing, electronic ballet and pop-rock. Every beat compares your arms with the coach’s and rates you <b>Excellent, Great, Nice, OK or Miss</b>.</p><p>Good streaks build combos and <b>“Fever”</b>, and a results screen comes at the end.</p></> },
  { id: "freestyle", name: "Freestyle with Reachy", line: "Improvise with a Reachy Mini.", color: BLU, tag: "Mode 2 · scored", title: "Improvise, and dance with the robot",
    clip: clip("g11-freestyle"), alt: "Freestyle: the player improvises on the original track Encendido while two Reachys dance alongside",
    body: <><p>You improvise, and the game scores how much you move, how varied and how big your movements are, how well you keep the beat, and how much you dance <i>with</i> Reachy.</p><p>The Reachy score rewards players for dancing with the robot, not just near it.</p></> },
  { id: "follow", name: "Follow me", line: "Reachy mirrors your movements in real time.", color: YEL, tag: "Mode 3 · teleoperation", title: "You become the choreographer",
    clip: clip("g13-follow"), alt: "Follow me: both virtual Reachys turn and tilt as the player moves their head and hands",
    body: <><p>The Reachys copy your head, body and hands in real time. Your shoulder line turns Reachy’s body, your head moves its head, your hand tilt moves its antennas, and crouching lowers its head.</p><p>At the gallery the same movement streamed to a physical Reachy Mini in the room.</p></> },
  { id: "free", name: "Free dance", line: "Dance to your own moves.", color: RED, tag: "Mode 4 · no score", title: "Just music and robots",
    clip: clip("g12-free"), alt: "Free dance: the player dances without a score while the Reachys move to the music",
    body: <p>No ratings and no results screen: a mode for warming up, for looking around, or for anyone who just wants to move.</p> },
];

const LEVELS: Level[] = [
  { style: "Merengue", song: "Notanico Merengue", by: "Kevin MacLeod", color: RED, sound: clip("g03-merengue-sound"), thumb: m("g03-merengue-thumb") },
  { style: "Samba + capoeira", song: "Lagoa", by: "Kevin MacLeod", color: "#16A34A", sound: clip("g04-lagoa-sound"), thumb: m("g04-lagoa-thumb") },
  { style: "Salsa", song: "La Vida Es Un Carnaval", by: "Celia Cruz", color: "#D97706", sound: clip("g05-salsa-sound"), thumb: m("g05-salsa-thumb"), licensed: true },
  { style: "Hip-hop", song: "Vicious", by: "Kevin MacLeod", color: "#0F766E", sound: clip("g06-vicious-sound"), thumb: m("g06-vicious-thumb") },
  { style: "Disco", song: "Disco con Tutti", by: "Kevin MacLeod", color: "#7C3AED", sound: clip("g07-disco-sound"), thumb: m("g07-disco-thumb") },
  { style: "Swing", song: "Zazie", by: "Kevin MacLeod", color: BLU, sound: clip("g08-zazie-sound"), thumb: m("g08-zazie-thumb") },
  { style: "Electronic ballet", song: "Will Power", by: "ATLUS", color: "#4F46E5", sound: clip("g09-ballet-sound"), thumb: m("g09-ballet-thumb"), licensed: true },
  { style: "Pop-rock", song: "One Way or Another", by: "Blondie", color: "#DB2777", sound: clip("g10-poprock-sound"), thumb: m("g10-poprock-thumb"), licensed: true },
];

const PLACES: Place[] = [
  { id: "src", name: "SRC Dance Studio", bg: BLU, fg: "#fff", img: m("s-17-place-src-dance-studio"), alt: "The SRC dance studio in VR: mirror wall, barre, dance mark, the coach and two Reachys on plinths",
    body: <p>The room the experience was first designed for, with a mirror wall and a barre so you can watch your avatar dance with the coach.</p> },
  { id: "hoover", name: "Hoover Tower", bg: YEL, fg: "#111", img: m("s-17-place-hoover-tower"), alt: "Hoover Tower in VR, with the stage rig set up in the plaza",
    body: <p>Outdoors, under the tower, the mirror becomes a freestanding panel.</p> },
  { id: "memchu", name: "Memorial Church", bg: RED, fg: "#fff", img: m("s-17-place-memorial-church"), alt: "The Main Quad in front of Memorial Church in VR, with the dance mark and the robots",
    body: <p>The Main Quad, in front of the church’s façade.</p> },
  { id: "mcmurtry", name: "McMurtry Building", bg: BLU, fg: "#fff", img: m("s-17-place-mcmurtry-building"), alt: "The McMurtry art building in VR with the stage rig in front",
    body: <p>The art building. All four places share one stage rig: the dance mark, coach, mirror and two Reachy spots, so every level works everywhere. Dancing somewhere you know places you in a community, not an abstract void.</p> },
];

const HEADSET: HeadsetClip[] = [
  { title: "Travelling between locations", note: "The stage rig moves from the SRC studio to Hoover Tower, Memorial Church and the McMurtry Building.", color: BLU, clip: clip("g17-places"), alt: "The stage rig travelling from the SRC studio to Hoover Tower, Memorial Church and the McMurtry Building" },
  { title: "VR menus and settings", note: "Big buttons and a pointer. In settings you choose your place, the robots, standing or seated, the coach view, a count-in and audio.", color: RED, clip: clip("g01-menu"), alt: "Navigating the main menu and settings with a pointer ray" },
];

const CREW: Companion[] = [
  { id: "all", name: "All five", title: "Five companions join the dance", play: "Play crew preview", sound: true, clip: clip("g18-crew-full"),
    alt: "Headset view in the SRC studio: the two Reachy Minis, Mirokai, Stretch 3, Sprout and gitamini dance hip-hop with the coach, with sound",
    body: <p>The pair of Reachy Minis, Mirokai, Stretch 3, Sprout and gitamini. Each robot moves within its real joint and speed limits. A hidden coach runs slightly ahead so the companions land on the beat with the Reachys.</p> },
  { id: "reachys", name: "Reachy Minis", title: "The pair of Reachy Minis", play: "Play the Reachys", clip: clip("g13-follow"),
    alt: "Both virtual Reachy Minis turn and tilt as the player moves their head and hands",
    body: <p>Pollen Robotics’ small robot, one on a plinth on each side of the coach. They dance on every beat, react with expressions, and in Follow me they copy your head and hands.</p> },
  { id: "mirokai", name: "Mirokai", title: "Mirokai", play: "Play Mirokai", clip: clip("g19-mirokai"), alt: "Mirokai, a round-bodied robot on a ball base, dancing to swing next to the player",
    body: <p>Enchanted Tools’ robot that rolls on a ball, built from simple shapes and matched to photos.</p> },
  { id: "stretch", name: "Stretch 3", title: "Stretch 3", play: "Play Stretch 3", clip: clip("g20-stretch"), alt: "Stretch 3, a tall mobile robot with a telescoping arm, dancing to disco at Hoover Tower",
    body: <p>From Hello Robot’s official URDF, with speeds from its stretch_body parameters. Its lift rises over a whole phrase instead of bouncing on every beat, because its real motors can’t do more.</p> },
  { id: "sprout", name: "Sprout", title: "Sprout", play: "Play Sprout", clip: clip("g21-sprout"), alt: "Sprout, a friendly humanoid robot, dancing to samba at Memorial Church",
    body: <p>Fauna Robotics’ robot, made with TRELLIS, an image-to-3D tool, from Fauna’s published front and side views, then cut into 15 jointed links.</p> },
  { id: "gitamini", name: "gitamini", title: "gitamini", play: "Play gitamini", clip: clip("g22-gitamini"), alt: "gitamini, a small two-wheeled cargo robot, rocking to merengue at the McMurtry Building",
    body: <p>From my own photo scan with the KIRI Engine app. It rocks and spins on its two wheels.</p> },
];

const MOODS: Card3[] = [
  { title: "Moods", cap: "85 expressions and sounds from Pollen Robotics’ emotions library, never sad or grumpy at the player.", clip: clip("g14-moods"), alt: "Reachy cycling through happy, surprised and dancing expressions" },
  { title: "Pause and resume", cap: "Pause, adjust volume, and resume with a 3–2–1 count.", clip: clip("g15-pause"), alt: "The pause menu and the 3-2-1 resume countdown" },
  { title: "Results", cap: "See your score, best combo, every rating and how in sync you were.", clip: clip("g16-results"), alt: "The results summary screen" },
];

const sh = (k: string, caption: string, group: string): Shot => ({ src: m(k), caption, group, alt: caption });
const LV = [["s-03-notanico-merengue", "Merengue"], ["s-04-lagoa", "Samba"], ["s-06-vicious", "Hip-hop"], ["s-07-disco-con-tutti", "Disco"], ["s-08-zazie", "Swing"]];
const SHOTS: Shot[] = [
  sh("s-01-main-menu", "Main menu: dance with the coach, freestyle with Reachy, how to play, settings", "Menus"),
  sh("s-01-freestyle-modes", "Freestyle has three flavours: with Reachy, improvise, and Follow me", "Menus"),
  sh("s-01-how-to-play", "How to play, readable inside the headset", "Menus"),
  sh("s-01-settings", "Settings: place, robots, standing or seated, coach view, count-in and audio", "Menus"),
  sh("s-02-song-selection", "The song library, sorted by genre", "Menus"),
  sh("s-02-latin-songs", "Filtering the library by genre", "Menus"),
  sh("s-02-favorites", "Hearts keep favourite songs one tap away", "Menus"),
  sh("s-15-pause-screen", "Pause, with volume and a way out", "Menus"),
  sh("s-15-resume-countdown", "Resuming always counts 3-2-1 first", "Menus"),
  sh("s-16-results-summary", "Results: points, best combo, ratings and how in sync you were", "Menus"),
  ...LV.flatMap(([k, s]) => [sh(`${k}-first-person`, `${s}: what the player sees`, "Levels"), sh(`${k}-player-and-reachys`, `${s}: the player between the two Reachys`, "Levels"), sh(`${k}-wide`, `${s}: wide, with the coach`, "Levels")]),
  sh("s-11-freestyle-player", "Freestyle with Reachy, close", "Modes & moods"),
  sh("s-11-freestyle-wide", "Freestyle with Reachy, wide", "Modes & moods"),
  sh("s-12-free-dance", "Free dance, no score", "Modes & moods"),
  sh("s-13-follow-me-wide", "Follow me: both Reachys copy the player", "Modes & moods"),
  sh("s-13-follow-me-reachy-close-reachy-mini", "Follow me, close on a Reachy", "Modes & moods"),
  sh("s-14-reachy-moods-screen", "The moods screen: expressions on controller buttons", "Modes & moods"),
  sh("s-14-reachy-happy", "Reachy happy", "Modes & moods"),
  sh("s-14-reachy-surprised", "Reachy surprised", "Modes & moods"),
  sh("s-14-reachy-dance", "Reachy dancing", "Modes & moods"),
  ...[
    ["s-18-src-dance-studio-first-person", "Headset view with the whole crew, SRC studio"], ["s-18-src-dance-studio-companions-wide", "The whole crew, wide"], ["s-18-src-dance-studio-companions-side", "The whole crew from the side"],
    ["s-18-mirokai-close-src-dance-studio", "Mirokai, close"], ["s-18-stretch-3-close-src-dance-studio", "Stretch 3, close"], ["s-18-sprout-close-src-dance-studio", "Sprout, close"], ["s-18-gitamini-close-src-dance-studio", "gitamini, close"],
    ["s-19-mirokai-dancing-with-the-player-src-dance-studio", "Mirokai dancing with the player"], ["s-19-mirokai-close-src-dance-studio", "Mirokai mid-move"], ["s-19-src-dance-studio-first-person", "Swing in the studio, headset view"],
    ["s-19-src-dance-studio-companions-wide", "Swing with Mirokai, wide"], ["s-19-src-dance-studio-companions-side", "Swing with Mirokai, side"],
    ["s-20-hoover-tower-first-person", "Hoover Tower, headset view"], ["s-20-hoover-tower-companions-wide", "Hoover Tower with Stretch 3, wide"], ["s-20-hoover-tower-companions-side", "Hoover Tower, side"],
    ["s-20-stretch-3-close-hoover-tower", "Stretch 3 at Hoover Tower"], ["s-20-stretch-3-dancing-with-the-player-hoover-tower", "Stretch 3 dancing with the player"],
    ["s-21-memorial-church-first-person", "Memorial Church, headset view"], ["s-21-memorial-church-companions-wide", "Memorial Church with Sprout, wide"], ["s-21-memorial-church-companions-side", "Memorial Church, side"],
    ["s-21-sprout-close-memorial-church", "Sprout at Memorial Church"], ["s-21-sprout-dancing-with-the-player-memorial-church", "Sprout dancing with the player"],
    ["s-22-mcmurtry-building-first-person", "McMurtry Building, headset view"], ["s-22-mcmurtry-building-companions-wide", "McMurtry with gitamini, wide"], ["s-22-mcmurtry-building-companions-side", "McMurtry, side"],
    ["s-22-gitamini-close-mcmurtry-building", "gitamini at McMurtry"], ["s-22-gitamini-dancing-with-the-player-mcmurtry-building", "gitamini dancing with the player"],
  ].map(([k, c]) => sh(k, c, "Places & crew")),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => sh(`s-23-full-song-notanico-merengue-moment-${n}`, `Full merengue run, moment ${n} of 10`, "Full song")),
  sh("s-23-full-song-notanico-merengue-results", "The end of the run: “In perfect sync!”", "Full song"),
];

const media = (k: string, alt: string) => <Loop src={m(k)} poster={m(`${k}-poster`)} label={alt} />;
const pic = (k: string, alt: string) => <img src={m(k)} alt={alt} loading="lazy" decoding="async" />;

const VISIT: SStep[] = [
  { k: "Through the glass", title: "You see the dance before you try it", media: pic("r-room-3", "The glass-walled domestic suite at the Stanford Robotics Center seen from the corridor"),
    caption: "The SRC domestic suite from the corridor.",
    body: <><p>Visitors walking through the SRC see a person in a headset dancing salsa, a real Reachy Mini moving on the table, and a screen mirroring the headset view. Before anyone explains anything, they hear Latin music and see a dancer with a robot partner.</p><p>Many came in because their friends or family were already dancing.</p></> },
  { k: "The invitation", title: "Stand or sit?", media: pic("r-room-4", "Inside the suite: the rug that marks the play area, the sofa and the director's desk"),
    caption: "The marked play area faces the physical Reachy; the director’s desk sits to the side.",
    body: <p>I welcomed people at the door, often in Spanish. I asked whether they wanted to stand or sit, helped fit the headset, and placed them on the dance mark facing Reachy.</p> },
  { k: "Choosing", title: "A place you know, a song you love", media: media("g02-songs", "Picking a song by genre in the VR menu with a pointer ray"),
    caption: "Big buttons, a pointer ray and a sound on every press.",
    body: <p>In the headset they pick a place at Stanford they recognize, then a song by genre. Most picked a Latin song first.</p> },
  { k: "Dancing", title: "Coach in front, a Reachy on each side", media: media("g04-lagoa", "Samba level: the coach in front, a Reachy on each side, ratings flashing on the beat"),
    caption: "Every beat flashes a rating, and combos climb into Fever.",
    body: <><p>The coach counts in 3-2-1. Inside the headset, the coach dances in front and a Reachy dances on each side. Outside, the real Reachy Mini moves too, turning, tilting and wiggling its antennas with the player.</p><p>People watching through the glass see both dancers at once, the person in the headset and the small robot moving with them. They cheer, laugh and dance along.</p></> },
  { k: "Leading the robot", title: "The roles flip", media: <Loop src={m("x-real-reachy-loop")} poster={m("x-real-reachy-loop-poster")} label="A physical Reachy Mini on a desk moving with the game" fit="contain" />,
    caption: "A real Reachy Mini moving with the game.",
    body: <p>Many visitors then tried Follow me or Freestyle. The virtual Reachys and the physical Reachy copy the player’s head and hands. This was often the moment of surprise, when people looked up from the headset and saw Reachy moving because of them.</p> },
  { k: "Exit", title: "Out of breath, smiling", media: pic("s-23-full-song-notanico-merengue-results", "Results screen reading In perfect sync, with points, best combo and ratings"),
    caption: "The results screen: score, best combo and every rating.",
    body: <p>A results screen shows their score and best combo. Most people took off the headset smiling and out of breath, and handed it to the next family member.</p> },
];

const PLAYTESTS: PItem[] = [
  { id: "u1", title: "Player 1, first time in the headset", meta: "Session 1 · SRC lab", clip: clip("t1-user1"), full: clip("t1-user1-full"),
    alt: "A playtester in a blue jacket wearing a Quest 3 for the first time in the lab, next to a Reachy Mini",
    body: <p>A first-timer in the lab, learning to read the coach and find the beat with their arms.</p> },
  { id: "u2", title: "Player 2, guided by a teammate", meta: "Session 1 · SRC lab", clip: clip("t1-user2"), full: clip("t1-user2-full"),
    alt: "A teammate fits the headset on a playtester and guides her through the first moves",
    body: <p>Helping someone into the headset became part of the experience: fitting it, placing them on the mark, and counting them in.</p> },
  { id: "s2a", title: "Warming up with the coach", meta: "Session 2 · the suite, Dec 1", clip: clip("t2-b"), alt: "A playtester in a black shirt dancing with the coach on the rug in the suite", body: <p>The second session moved into the glass-walled suite, with the physical Reachy Mini on the table.</p> },
  { id: "s2b", title: "Testing the count-in", meta: "Session 2", clip: clip("t2-c"), alt: "A playtester waiting for the 3-2-1 count-in" },
  { id: "s2c", title: "Leading the physical Reachy", meta: "Session 2", clip: clip("t2-d"), full: clip("t2-d-full"), alt: "A playtester leading the physical Reachy Mini with his movements",
    body: <p>Checking the robot link before the showcase: the player moves, the physical Reachy follows over the headset’s USB cable.</p> },
  { id: "s2d", title: "Arms up for the chorus", meta: "Session 2", clip: clip("t2-e"), alt: "A playtester raising both arms with the coach" },
  { id: "s2e", title: "Filmed in portrait", meta: "Session 2", clip: clip("t2-a"), portrait: true, alt: "A playtester dancing in the headset, filmed in portrait" },
  { id: "s2f", title: "A second player takes the mark", meta: "Session 2", clip: clip("t2-f"), full: clip("t2-f-full"), alt: "A playtester in a maroon shirt dancing with the coach in the suite",
    body: <p>Asked afterwards, players said things like <b>“You need more rhythm”</b> (every beat, your arms are compared with the coach’s) and <b>“Is there a webcam or something that knows I’m moving?”</b> (no: the headset tracks your head and hands).</p> },
  { id: "s2g", title: "Finding the beat", meta: "Session 2", clip: clip("t2-g"), alt: "The playtester in the maroon shirt stepping side to side on the beat" },
  { id: "s2h", title: "To the end of the song", meta: "Session 2", clip: clip("t2-h"), full: clip("t2-h-full"), alt: "The playtester in the maroon shirt dancing through to the end of the song",
    body: <p><b>“It’s a whole workout.”</b> Dancing with the coach is real exercise.</p> },
  { id: "s3", title: "A classmate on a real Quest 3", meta: "Session 3", clip: clip("t3-session"), full: clip("t3-session"), alt: "A classmate in a Quest 3 headset dancing with her arms out in the glass-walled suite",
    body: <p>To respect visitors’ privacy, children and families weren’t recorded at the showcase. A classmate offered to be filmed in this third session.</p> },
  { id: "rr", title: "A real Reachy Mini dancing with the game", meta: "The physical robot", clip: clip("x-real-reachy-loop"), full: clip("x-real-reachy"), portrait: true,
    alt: "A physical Reachy Mini on a desk turning and tilting with the game",
    body: <p>At the gallery a physical Reachy moved with players in real time, visible to everyone watching through the glass.</p> },
];

const pick = (...ids: string[]) => ids.map((id) => PLAYTESTS.find((p) => p.id === id)!);
const SESSIONS: PSession[] = [
  { id: "first", name: "First user session", note: "First sessions", color: YEL, items: pick("u1", "u2") },
  { id: "suite", name: "Second user session", note: "The day before the showcase", color: BLU, items: pick("s2a", "s2b", "s2c", "s2d", "s2e", "s2f", "s2g", "s2h") },
  { id: "after", name: "Third user session", note: "After the showcase", color: RED, items: pick("s3", "rr") },
];

const ARG = [
  ["Dance is a right, not a reward for able bodies", "Scoring reads only the arms, and seated mode is a full game, not an easy mode. Someone in a wheelchair and someone standing play the same levels for the same score. The design says your body is enough as it is."],
  ["Exercise can come to you", "Everything happens inside a headset in your own room: the studio, the coach, the music and the partners. For someone who can’t get to a gym or a class, or who, like me during my medical leave, can’t leave a dorm room, the dance floor comes home. I set the installation in a domestic suite, not a stage, for the same reason."],
  ["Exercise should feel like play, not therapy", "Rehab and fitness are often repetitive and lonely. Reachoreo borrows the mechanics of dance games (a coach, ratings, combos, Fever, songs you love) so that reaching, turning and lifting your arms feel like a performance, not a prescription. Older visitors coming back to try again, including Dr. Cuan’s mother three times, is the evidence I care about most."],
  ["Limits are a choreographic language, not a failure", "Every robot moves only within its real joints. Reachy has no legs, so the rhythm moves into its head and antennas. A partner with a small body proves you can dance fully with what you have. I see the robot’s limits and the player’s as the same lesson."],
  ["Robots should be dance partners, not replacements", "Against the fear that robots and AI make us passive, Reachoreo makes the robot dependent on you. In Follow me, Reachy only moves when you move, in VR and in the real room. A person’s body, even seated or with limited mobility, can set a real machine in motion. If technology is going to change us, as Lanier warns, it should change us toward movement and toward each other."],
  ["Embodiment over conversation", "After my emotional-AI sessions showed that scripted words felt hollow, I removed speech completely. Robots earn connection through timing, posture and responsiveness, which is the core of choreorobotics."],
  ["Culture belongs in technology", "The game opens with merengue, samba and salsa, the dances of my family in Peru and of many Latin American families. I welcomed people in Spanish. Fitness and VR are usually designed around one culture; Reachoreo invites people in through the music they grew up with."],
  ["Dancing is social, even in a headset", "The glass walls, the mirrored screen, the robot moving in the room and the families taking turns turned a solo VR game into a shared event. Michelle saw her friends dancing together, and a daughter watched her father dance."],
  ["Familiar places invite you in", "Dancing in front of Hoover Tower or Memorial Church places you in a community you know. You aren’t dancing in an abstract void."],
];

export function Work() {
  return (
    <Section id="work" n={2} label="The work" title="A VR dance game, and the room built around it" tone="ink">
      <Count label="The work" />

      {/* 2.1 */}
      <Q n="2.1" q="What did you make? What form did it take?" />
      <div className="rc-split">
        <div>
          <p className="cs-p">Reachoreo is two things at once: <b>a VR dance game and an installation built around it.</b></p>
          <p className="cs-p"><b>The game</b> runs on a Meta Quest 3, built in Unity 6 with Meta’s body tracking. You stand, or sit, in a real place at Stanford. A dance coach is in front of you and a Reachy Mini robot is on each side.</p>
          <p className="cs-p"><b>The installation</b> was the glass-walled domestic suite at the Stanford Robotics Center: a marked VR play area facing a physical Reachy Mini, a director’s desk where I ran the robots, water for players, and cables routed safely behind the sofa. The glass walls matter. People walking by see someone dancing, and a small robot moving with them, before they ever put on a headset. Watching becomes part of the work.</p>
        </div>
        <Figure caption="One full merengue run with the whole crew, with sound (3:17). Recorded in the editor with a simulated player: the ratings, combos and robot reactions are the game reacting live, not edited in. Music: “Notanico Merengue” by Kevin MacLeod (CC BY 4.0).">
          <FullVideo src={m("g23-fullsong")} poster={m("g23-fullsong-poster")} label="A full merengue level played start to finish with the coach, two Reachys and four companion robots, ending on the results screen" />
        </Figure>
      </div>

      <PlayPanel modes={MODES} levels={LEVELS} levelsIntro={<p>The levels open with the Latin dances of my family in Peru. Five use free music by Kevin MacLeod; the salsa, electronic ballet and pop-rock levels use licensed songs. Pick a level to watch it played, with its music.</p>} />

      <PlacesPanel places={PLACES} clips={HEADSET} />

      <CrewPanel companions={CREW} cards={MOODS} />

      <Card c={SKY} n="Before the game" t="The companion web app">It plays a song, drives two real Reachy Minis on the beat, and scores a dancer through a laptop camera. This duet with real robots proved the idea worked. It also showed that the experience needed a space of its own, and that space became VR. (More in 3.2.)</Card>

      {/* 2.2 */}
      <Q n="2.2" id="visit" q="How does an audience encounter the work, from first contact to exit?" />
      <p className="rc-hint"><span aria-hidden="true">▲</span>Six steps of a visit. On a wide screen the picture follows as you scroll.</p>
      <Scrolly steps={VISIT} label="A visit, from the glass wall to the results screen" />

      <VoicesPanel
        gallery={[
          { who: "Michelle Baldonado", role: "Research Engineer, Stanford Robotics Center", say: "Noticed her friends dancing along outside the headset.", c: YEL, icon: "capsule" },
          { who: "Jussi Ängeslevä", role: "Designer, artist, educator · Visiting scholar at the SRC", say: "Asked why Reachy was the dance partner when it has so little range of motion.", c: RED, icon: "triangle" },
        ]}
        reflection="Reachy’s limits shape the choreography: head tilts, body turns and antenna timing."
        playtests={[
          { who: "Zen Yaskawa", role: "SRC Lab Manager, Stanford Robotics Center", say: "Found it fun and demanding, but some moves felt hard to copy.", c: BLU, icon: "block" },
          { who: "Max", role: "Domestic Suites Lab Manager", say: "Asked for simpler menus and session controls.", c: YEL, icon: "target" },
          { who: "Dr. Catie Cuan", role: "CS334 main instructor", say: "Enjoyed trying the game.", c: RED, icon: "cart" },
        ]}
        notes="One player called it a workout. A teen loved watching her dad dance to Latin rhythms. Some children were reluctant to dance."
        surprise="Older adults and grandparents were the most eager to play. They tried their best to follow every move."
        funFact="Dr. Cuan’s mother usually came back three times to play, and asked me in Spanish to set up more Latin music and dance moves in the game. I told her I felt a lot of pressure to make it enjoyable for her, since she is my professor’s mother."
      />

      <div id="playtests" className="rc-anchor" />
      <SessionsPanel
        title="Playtests, before and after the showcase"
        sub={<>3 Quest 3 sessions · {PLAYTESTS.length} clips</>}
        art={m("i-playtest-art")}
        artAlt="Illustration: a dancer in a VR headset reaches toward a small antenna-eared robot on a blue plinth, in front of a yellow sun and a red arc"
        intro={<p>First in the lab, then in the suite the day before the showcase, then with a classmate after it. Playtesters included Leopoldo, Kerjo and Yalcin, among others.</p>}
        sessions={SESSIONS}
      />

      {/* 2.3 */}
      <div id="q-2-3" className="rc-anchor" />
      <TechPanel
        n="2.3"
        title="How technology makes the dance possible"
        question="What role did AI, robotics and technology play?"
        clips={[
          { id: "hri1", step: "01 · Research · Honda Research Institute", title: "Teleoperating Reachy in VR", color: RED, sound: true, clip: clip("x-hri-1"),
            alt: "Honda Research Institute's reachy-vr-quest: a person in a Quest headset moves their hands and a Reachy Mini on the table follows; controller buttons trigger sound expressions",
            line: "Head and hand tracking drive a Reachy Mini in real time, and controller buttons trigger its sounds." },
          { id: "hri2", step: "02 · Research · Honda Research Institute", title: "A robot that follows your reach", color: YEL, sound: true, clip: clip("x-hri-2"),
            alt: "Honda Research Institute's reachy-vr-quest: a person reaches out an arm and the Reachy Mini turns to follow it",
            line: "Teleoperation as a way to interact: the robot answers the body, not a joystick." },
          { id: "game", step: "03 · The game", title: "Dance with Reachy in VR", color: BLU, clip: clip("g13-follow"),
            alt: "Follow me in the game: both virtual Reachys turn and tilt as the player moves their head and hands",
            line: "In Follow me, the virtual Reachys mirror your head and hands as you dance." },
          { id: "player", step: "04 · A player", title: "Lead a physical Reachy", color: RED, sound: true, clip: clip("t2-d-full"),
            alt: "A playtester in the headset leads the physical Reachy Mini on the table with his movements",
            line: "The same movement travels over the cable to the real robot, for everyone in the room to see." },
        ]}
        roles={[
          { title: "Reachy, a dance partner", color: RED, body: <>Reachy makes the game feel like dancing with a partner. It moves to the beat alongside you and responds with playful gestures when you do well. In Freestyle, the score rewards dancing in sync with Reachy, so paying attention to your partner is part of how you play.</> },
          { title: "The headset, your controller", color: YEL, body: <>The VR headset lets you play by moving your body. You can watch the coach and the robots dance beside you while the game tracks your arms and scores how closely you match the coach on each beat. Because scoring is based on arm movements, you can play seated and still earn the full score.</> },
          { title: "The physical robot, a shared stage", color: BLU, body: <>The physical robot lets people outside VR share the experience. In Follow Me, the headset tracks your head and hands and sends those movements through a wired connection to a physical Reachy Mini. You can improvise a dance inside VR and see it mirrored by your virtual partner, while people in the room watch the physical robot perform it.</> },
        ]}
        flow={["Quest 3 tracking", "Game", "USB link", "Reachy Mini"]}
        stack="Movement SDK · adb reverse over USB · WebSocket API"
        credit={<><b>Follow Me</b> builds on <a href="https://github.com/HRI-EU/reachy-vr-quest" target="_blank" rel="noreferrer">reachy-vr-quest</a>, the open-source VR teleoperation project developed by Chao Wang at the Honda Research Institute (HRI-EU). Videos 01 and 02 are from their research.</>}
      />

      {/* 2.4 */}
      <Q n="2.4" q="Images, video stills, screenshots and documentation" />
      <p className="cs-p">Every screen of the game. Gameplay was recorded in the game’s simulator with a simulated player; the ratings, combos and robot responses are the game reacting live, not edited in. The room, headset and robot footage on this page is real.</p>
      <p className="rc-hint"><span aria-hidden="true">▲</span>Choose a set, then open any image. Arrow keys move through the viewer; Esc closes it.</p>
      <Gallery shots={SHOTS} groups={["Menus", "Levels", "Modes & moods", "Places & crew", "Full song"]} />

      {/* 2.5 */}
      <Q n="2.5" q="Your project is not neutral: what argument does it make?" />
      <div className="rc-argue">
        <small>Main argument</small>
        <p>Everyone deserves to dance. Movement and joy should not depend on having a fully able body, a dance studio or the ability to leave home. Robots and VR should bring people back into their bodies, not out of them.</p>
      </div>
      <H shape="sq">Each statement, tied to a design choice</H>
      <div className="rc-cards">
        {ARG.map(([t, d], i) => <Card key={t} c={[RED, YEL, BLU][i % 3]} n={String(i + 1).padStart(2, "0")} t={t}>{d}</Card>)}
      </div>
      <blockquote className="cs-quote">
        <p>Reachoreo argues that dance belongs to every body: with a headset, a small robot partner and the music they grew up with, people with mobility disabilities and older adults can move, exercise and play at home, not by becoming more like able bodies, but by dancing fully with the bodies they have.</p>
        <cite>In one sentence</cite>
      </blockquote>
      <p className="rc-note">What this does and doesn’t claim: the finding about older visitors comes from what I observed at one event, not from measured data. The game hasn’t yet been tested with players with mobility disabilities, so the claims about them describe what it’s designed for, not results.</p>
    </Section>
  );
}

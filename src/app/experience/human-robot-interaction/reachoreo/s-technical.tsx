import type { ReactNode } from "react";
import { FullVideo, Figure, Section } from "@/components/CaseStudy";
import { Compare, Count, Gallery, MoveLibrary, Risks, type Move, type Shot } from "./Interactive";
import { Hotspots } from "./Players";
import { MEDIA } from "./media";
import { BLU, Card, FigLoop, H, Q, RED, SKY, Voice, YEL, clip, css, m } from "./lib";

/* 4. Technical & Artistic Choices — tools and why, constraints, risks, and where art and engineering met. */

const ext = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label} ↗</a>;

const TOOLS: { t: string; c: string; items: [string, ReactNode][] }[] = [
  { t: "Building the VR game", c: RED, items: [
    ["Unity 6 (6000.3), Universal Render Pipeline", "The engine. It’s the standard for Meta Quest development, and Pollen Robotics’ own teleoperation work, Reachy2Teleoperation, is a Unity app: a proven path from headset to robot."],
    ["Meta Quest 3 / 3S, Meta XR SDKs, OpenXR", "Tracks the body and hands without external sensors, so someone can play standing or seated, at home, with nothing but the headset."],
    ["Meta Movement SDK", "Body tracking. Reads arms and torso so the game can score every beat and the Reachys can copy the player in Follow me."],
    ["XR Interaction Toolkit, XR Hands, Input System", "The VR menus: big buttons, a pointer ray, controller buttons that trigger Reachy’s expressions, and hand tracking."],
    ["ProBuilder", "The four Stanford places and the shared stage rig: dance mark, coach, mirror and two Reachy spots."],
    ["Unity Recorder and the editor simulator", "Without a developer-mode headset for recording, I built a simulated player that dances in the editor exactly the way a real tracked body would, and recorded every gameplay video and screenshot with it."],
    ["Unity MCP with Claude Code", "An AI coding assistant to cut down the time spent writing code by hand. Through Unity MCP it could inspect the scene, run checks and read errors in the editor. As one person with four days, I spent my own attention on design: the choreography, the feel of the feedback and how each robot should move."],
  ] },
  { t: "Robots and their bodies", c: YEL, items: [
    ["Pollen Robotics’ Reachy Mini SDK (reachy_mini)", "The real robot’s software. The game sends moves over its WebSocket API, through adb reverse on the headset’s USB cable, so the link works on any Wi-Fi."],
    ["Pollen’s Reachy Mini model, emotions and dances libraries", "The Blender model by Clément Plays for the virtual Reachy; the emotions library for its 85 expressions and sounds; the dances library as a reference for how Reachy moves to music."],
    ["Stretch 3", "From Hello Robot’s official URDF, with speeds from its stretch_body parameters."],
    ["Sprout", "Made with TRELLIS, an image-to-3D tool, from Fauna Robotics’ published front and side views, then cut into 15 jointed links."],
    ["gitamini", "From my own photo scan with the KIRI Engine app."],
    ["Mirokai", "Built from simple shapes and matched to photos."],
    ["Tripo3D", "Explored to generate 3D models of gita and Sprout from images."],
    ["Blender and Python build scripts", "To turn each model into a light, rigged file the Quest can render smoothly."],
  ] },
  { t: "Dances, coach and music", c: BLU, items: [
    ["Motion capture in the Human Motion Lab", "Mock-ups and demos of partner dancing with Stephanie Zao, plus datasets of Latin couple dances as references for the choreographies."],
    ["Adobe Mixamo", "The coach’s character and its dance animations, chosen and sequenced from the motion-capture sessions and datasets to fit each style, from merengue to swing."],
    ["Python with numpy and ffmpeg", "A song-analysis tool that finds each song’s beats, bars and sections, so the choreography and scoring land on the music."],
    ["Music", "Kevin MacLeod’s tracks (CC BY 4.0), plus songs chosen for the cultural heart of the game, played in person but not published here."],
  ] },
  { t: "The companion web app (the first Reachoreo)", c: SKY, items: [
    ["Python", "To drive two real Reachy Minis on the beat."],
    ["MediaPipe and OpenCV", "To track the dancer through a laptop camera and score the match."],
    ["three.js, Vite and WebXR", "For the 3D rehearsal mode, which opens in VR or AR on a Quest."],
    ["FastAPI", "To serve the dashboards and control room."],
  ] },
  { t: "Beat in Sync and Emotional Reachy", c: RED, items: [
    ["Pollen’s conversation app", "The starting point. I also studied Renka Ma’s talk_with_reachy, a research version built for adults with intellectual and developmental disabilities."],
    ["ElevenLabs", "Reachy’s voice and conversational agent."],
    ["Arduino heart-rate circuit", "Built with Victoria."],
  ] },
  { t: "Documentation and design", c: YEL, items: [
    ["DaVinci Resolve", "Video editing."],
    ["Figma", "Designing this portfolio website, which is built with Next.js and hosted on GitHub Pages."],
    ["GitHub", "Version control, and publishing both repos."],
  ] },
];

const styleOf = (n: string) =>
  /salsa|samba|capoeira|rumba|belly/i.test(n) ? "Latin & world" : /ballet/i.test(n) ? "Ballet" : /jazz|swing|can can/i.test(n) ? "Jazz & swing" : /hip hop|funk/i.test(n) ? "Hip-hop & funk" : "Retro & club";
const MOVES: Move[] = Object.keys(MEDIA).filter((k) => k.startsWith("m-") && !k.endsWith("-poster")).sort().map((k) => {
  const raw = k.replace(/^m-\d+-/, "").replace(/-/g, " ");
  const name = raw.replace(/\b\w/g, (c) => c.toUpperCase()).replace("Hip Hop", "Hip-hop").replace(/ (On|The) /g, (s) => s.toLowerCase());
  return { name, style: styleOf(raw), clip: clip(k) };
});

const SPOTS = [
  { x: 44, y: 25, t: "Reachy, facing the dancer", d: "The physical Reachy Mini on its stand at the head of the rug, so the player faces it and people at the glass see both dancers at once." },
  { x: 66, y: 71, t: "The director’s desk", d: "Where I ran the game and the robot link from one laptop: the single source for the headset, Reachy, the projector and the TV." },
  { x: 50, y: 54, t: "The headset user’s mark", d: "A marked VR play area on the rug. The arrow points the player at Reachy; standing or seated, they dance in the same spot." },
  { x: 76, y: 50, t: "Water for players", d: "Bottles by the sofa. A three-minute song is a real workout." },
  { x: 76, y: 37, t: "One long USB-C cable", d: "A 20 ft USB-C cable runs from the laptop to Reachy behind the sofa, so no one in a headset can trip." },
  { x: 74, y: 23, t: "Reachy’s power", d: "Reachy’s power adapter and an extension cord, kept along the back wall." },
  { x: 87, y: 31, t: "The TV", d: "Meant to mirror the headset view for everyone watching. On the night it dropped the signal, so I projected onto the curtains instead." },
  { x: 13, y: 90, t: "The main entrance and the glass", d: "Visitors arrive past the glass wall, so they see someone dancing before anyone explains anything." },
];

const DORM: Shot[] = [
  ["r-dorm-compact-robotics-lab-with-glass-corridor-5", "Design render: the suite from the glass corridor"],
  ["r-dorm-compact-robotics-lab-with-glass-corridor-7", "Design render: the corridor view, closer"],
  ["r-dorm-compact-robotics-lab-from-entrance-8", "Design render: from the entrance"],
  ["r-dorm-compact-robotics-lab-interior-9", "Design render: the interior"],
  ["r-dorm-compact-robotics-lab-sofa-and-robots-2", "Design render: sofa and robots"],
  ["r-dorm-reverse-view-of-a-compact-robotics-lab-1", "Design render: the reverse view"],
  ["r-dorm-robotics-lab-entrance-with-articulated-arm-3", "Design render: the entrance, with the lab’s robot arm"],
  ["r-dorm-ceiling-view-of-a-compact-robotics-lab-6", "Design render: ceiling view"],
  ["r-dorm-compact-robotics-lab-from-above-4", "Design render: from above"],
  ["r-dorm-clean-cable-routing-behind-sofa-2", "Cables routed behind the sofa"],
  ["r-dorm-reachy-workspace-cable-routing-1", "Reachy’s workspace and its cables"],
  ["r-env-setup", "Placing Reachy, the director and the user"],
  ["r-striped-glass", "The striped glass, as people see it from outside"],
  ["r-studio-concept", "The first concept, for the SRC dance studio, before the room changed"],
].map(([k, c]) => ({ src: m(k), alt: c, caption: c, group: "Design" }));
const ROOM: Shot[] = ["The suite before setup", "A mannequin and the striped glass", "The glass wall from the corridor", "Play area, sofa and desk", "The live view on the TV", "The play area facing Reachy"]
  .map((c, i) => ({ src: m(`r-room-${i + 1}`), alt: `The real installation in the SRC domestic suite: ${c.toLowerCase()}`, caption: c, group: "As built" }));

const RISKS = [
  { t: "Doing everything myself", cost: "After the split I was the designer, developer, choreographer, researcher, set designer, technician and host. No one to debug with, no one to cover a failure while I talked with visitors, and four days with very little sleep.", reward: "A project that is entirely mine, rooted in my family’s dances, my body and my beliefs. And the discovery that I could lead a whole piece from idea to gallery." },
  { t: "One source for everything: my laptop", cost: "The game, the physical Reachy, the headset link, the projector and the TV all ran through my computer: a single point of failure. When something went wrong live, I couldn’t tell quickly whether it was the robot, the headset, the cable or the display.", reward: "When the TV failed, I could connect the projection to my own computer and still show the dance. Having one source meant I could improvise." },
  { t: "The headset as the main way the work reaches people", cost: "Only one person can play at a time. Setup takes time, some visitors hesitate to put on a headset, and the audience depends on a working display to see the dance.", reward: "The most immersive version of the idea: inside the dance, at Hoover Tower or the SRC studio, with a coach and two Reachys beside you. The people most drawn to it were grandparents, who tried their best to follow every move." },
  { t: "A live physical robot", cost: "Sometimes Reachy didn’t move when it should have, especially in “Freestyle with Reachy.” In a piece about a robot responding to you, a frozen robot is the worst failure.", reward: "When it worked, visitors looked up from the headset and saw a real machine moving because of their body. That moment is the core of my argument." },
  { t: "VR teleoperation itself, from week 8", cost: "The biggest departure from Beat in Sync, one reason Victoria and I split: a hard conversation and a new project with very little time.", reward: "Follow me, where the player becomes Reachy’s choreographer, and the whole direction of Reachoreo." },
];

export function Technical() {
  return (
    <Section id="technical" n={4} label="Technical & artistic choices" title="Every limit became a choreographic decision" tone="ink">
      <Count label="Technical & artistic choices" />

      <Q n="4.1" q="What tools, technologies and platforms did you use, and why?" />
      <p className="cs-p rc-lead">I chose every tool for one reason: to get from an idea about dance to something a person could step into and play, fast enough to finish alone.</p>
      <div className="rc-tools">
        {TOOLS.map((g) => (
          <details key={g.t} className="rc-tool" style={css({ "--c": g.c })} open={g.t === "Building the VR game"}>
            <summary><span>{g.t}</span><small>{g.items.length} tools</small></summary>
            <dl>{g.items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </details>
        ))}
      </div>
      <p className="rc-hint" style={{ marginTop: 10 }}><span aria-hidden="true">▲</span>Open a group to see each tool and why I chose it.</p>

      <H shape="sq">The coach’s move library</H>
      <p className="cs-p">Thirty Mixamo dances the coach draws from, chosen from the motion-capture sessions and dance datasets. Each level mixes the moves of its own style.</p>
      <MoveLibrary moves={MOVES} />
      <p className="rc-note">Rendered for this page. The original Mixamo files stay out of the public repository.</p>

      <H shape="tri">Projects I studied. I kept the mechanics of dance games, never their look</H>
      <div className="rc-cards">
        <Card c={RED} n="Commercial" t="Dance and fitness games">Just Dance VR, Les Mills XR Dance, Zumba VR and Persona 5: Dancing in Starlight taught me the core loop: a coach, move cues, ratings, combos and a results screen.</Card>
        <Card c={YEL} n="Open source" t="VR dance games">
          <ul>
            <li>{ext("https://github.com/Takichiii/JustDanceRevolution", "Takichiii/JustDanceRevolution")}: a Unity VR game mixing Just Dance and Dance Dance Revolution;</li>
            <li>{ext("https://github.com/r-Hifumi/new_dance", "r-Hifumi/new_dance")}: a simple VR dance game that scores movement from motion sensors;</li>
            <li>{ext("https://github.com/scoutpred/DMXUVR", "scoutpred/DMXUVR")}: a Unity VR companion for the dance game Dance Maniax.</li>
          </ul>
          <p>These showed me how others structure scoring and timing in Unity.</p>
        </Card>
        <Card c={BLU} n="Reachy and dance" t="Robot choreography">
          <ul>
            <li>{ext("https://github.com/CharlesCNorton/reachy-dance", "CharlesCNorton/reachy-dance")}: beat-synced dancing for Reachy Mini, timing a robot’s moves to music;</li>
            <li>{ext("https://github.com/pollen-robotics/reachy_mini_dances_library", "pollen-robotics/reachy_mini_dances_library")}: Reachy’s own movement vocabulary.</li>
          </ul>
        </Card>
        <Card c={SKY} n="Teleoperation" t="Headset to robot">
          <ul>
            <li>{ext("https://github.com/pollen-robotics/Reachy2Teleoperation", "pollen-robotics/Reachy2Teleoperation")}: Pollen’s Unity app for teleoperating Reachy 2;</li>
            <li>{ext("https://github.com/HRI-EU/reachy-vr-quest", "HRI-EU/reachy-vr-quest")}: the Honda Research Institute’s Quest-to-Reachy Mini work by Chao Wang, the basis of Follow me’s head and hand mapping.</li>
          </ul>
        </Card>
      </div>

      <Q n="4.2" q="What constraints did you work within or against?" />
      <div className="rc-cards" style={css({ "--cols": 3 })}>
        <Card c={RED} n="Time" t="Four days">I built the playable game in the four days before the December 2 showcase, on prototypes from November 10–11. That meant constant choices about what mattered most. Arms-only scoring, for example, was both an accessibility decision and a way to make scoring reliable in the time I had.</Card>
        <Card c={YEL} n="Equipment" t="A borrowed headset">The Quest I developed on belonged to a specific lab that wanted it back, so for much of the project I didn’t have a secure headset to build and test on. Zen helped me get the headset I finally developed the game with. At the showcase the projector didn’t work at first, and the TV had trouble switching channels and sometimes dropped the player’s view.</Card>
        <Card c={BLU} n="My body" t="A mobility disability">I worked against it, mostly alone. Medical appointments and limits on how much I could move took time and energy away from building and setting up. That’s also the deepest reason the project exists: I was designing for bodies like mine while working inside one.</Card>
        <Card c={SKY} n="People" t="Research before code">I ran user studies with Reachy before the sessions started, including recruiting participants, running interviews and analyzing what they told us. That took time I couldn’t spend coding, but it shaped every design choice that followed.</Card>
        <Card c={RED} n="Concept" t="Reachy’s body, and honest limits">Reachy Mini has no legs and no arms: a head, two antennas and a base that turns. Dance usually lives in the hips and feet, so I translated rhythm into head tilts, torso turns and antenna timing. I also moved every robot only within its real joints and speeds, which limited what they could do in VR but kept the promise that what you dance with is what the real robot can do.</Card>
        <Card c={YEL} n="Copyright and ethics" t="Mechanics, never the look">I studied commercial dance games but kept only their mechanics. I kept Mixamo files and licensed songs out of the public repo, and credited every model and track.</Card>
      </div>

      <H shape="sq">Space and logistics: designed for one room, built in another, in a day</H>
      <p className="cs-p">I had designed the experience for the SRC dance studio. Two days before the showcase, I was told it wouldn’t be held there. I had to redesign the whole installation for the glass-walled domestic suite, and my card didn’t give me access until one day before. I designed the setup from scratch, as the wiring plan shows, and improvised with whatever I could find to black out the light and make the room feel like a place to dance, not a lab.</p>
      <p className="rc-hint"><span aria-hidden="true">▲</span>Pick a number on the plan, or from the list, to see what each part of the room is for.</p>
      <Hotspots src={m("r-dorm-corrected-reachy-dorm-wiring-plan")} alt="Top-down wiring plan of the suite: Reachy at the head of a rug, the headset user on the rug, a director's desk with a laptop, water bottles by the sofa, and cables routed along the walls" spots={SPOTS}
        caption="The wiring plan for the suite: 1 Reachy, 2 director, 3 headset user, 4 water." />

      <H>The room, as designed and as built</H>
      <Compare before={{ src: m("r-dorm-compact-robotics-lab-with-glass-corridor-5"), alt: "Design render of the suite seen from the glass corridor" }} after={{ src: m("r-room-3"), alt: "Photo of the real suite seen from the corridor" }}
        beforeLabel="Designed" afterLabel="Built" caption="Drag the handle, or focus it and use the arrow keys, to compare the design render with the real room." />
      <div className="rc-grid" style={css({ "--cols": 2, marginTop: 24 })}>
        <FigLoop k="e-room-setup" alt="An animated walkthrough of setting up the room: rug, desk, Reachy and cables" cap="Setting up the room, in 15 seconds." />
        <Figure caption="The duet session in the suite, as an animated plan: step onto the rug, with the headset cable hanging from above, off the floor.">
          <FullVideo src={m("e-duet")} poster={m("e-duet-poster")} label="Animated plan of a duet session in the suite: a player steps onto the rug facing Reachy" />
        </Figure>
      </div>
      <H shape="tri">Renders, plans and photos</H>
      <Gallery shots={[...DORM, ...ROOM]} groups={["Design", "As built"]} />

      <Q n="4.3" q="What risks did you take? What was the cost and reward of each?" />
      <p className="rc-hint"><span aria-hidden="true">▲</span>Flip all five between what each risk cost and what it gave back.</p>
      <Risks items={RISKS} />

      <Q n="4.4" q="How did technical and artistic concerns interact? Were there moments of tension?" />
      <p className="cs-p">In Reachoreo, technical and artistic concerns were rarely separate. Almost every artistic choice had a technical cause, and almost every technical limit became an artistic decision. Sometimes they worked together; sometimes they pulled against each other.</p>
      <H>Where technical limits became art</H>
      <div className="rc-voices">
        <Voice c={RED} who="Reachy’s body">Reachy has no legs, so it can’t reproduce human footwork. When my first dances looked mechanical, I faced a real tension: abandon dance with Reachy, or redesign what dance means for this body. Following Dr. Cuan’s choreorobotics, I treated the body as a choreographic constraint. The limit became the style, and my answer to Jussi Ängeslevä’s question at the gallery.</Voice>
        <Voice c={RED} who="Real joint limits">Making every robot, virtual or physical, move only within its real joints and speeds meant rebuilding each model from URDFs, scans and published specs. Artistically, it made each robot’s dance honest. Stretch’s dance is a Stretch dance, not a human dance pasted on a robot.</Voice>
        <Voice c={RED} who="Arms-only scoring">It began as a technical decision: arms are what headset body tracking reads most reliably, and it was achievable in four days. It became the game’s most important artistic and ethical choice: seated play is the full game, so a person in a wheelchair and a person standing dance the same levels for the same score.</Voice>
      </div>
      <H shape="sq">Where art pushed the technology</H>
      <div className="rc-voices">
        <Voice c={YEL} who="Removing Reachy’s speech">After November 17, conversation was technically fragile: tool-call gestures split replies, the model put tags around real words, the microphone heard Reachy’s own voice, and latency broke every emotional moment. The artistic lesson, that emotion lives in movement, gave me a reason to remove speech completely. Instead of fixing a broken pipeline, I redesigned the work around what felt alive.</Voice>
        <Voice c={YEL} who="Cultural music">I wanted merengue, samba and salsa at the heart of the game because they’re my family’s dances. That forced me to build a song-analysis tool and choreograph every level to its music. The technology followed the culture.</Voice>
        <Voice c={YEL} who="Real places at Stanford">I wanted players to dance somewhere they know. That meant building four places on one shared stage rig, so every place has the same dance mark, coach, mirror and Reachy spots.</Voice>
      </div>
      <H shape="tri">Moments of real tension</H>
      <div className="rc-voices">
        <Voice c={SKY} who="Ambition against time">Eight dance styles, four ways to play, four places, five kinds of robots and a live physical Reachy, in four days. I made it work with a simulated player and AI-assisted coding. Even so, the robot link was the least tested part of the system, and it’s exactly what failed at the gallery.</Voice>
        <Voice c={SKY} who="Immersion against sharing">The deepest immersion lives in a headset, but a headset is private and dancing is social. The glass room and a live display of the player’s view were the answer, and they depended on a TV and projector that failed in the moment. Projecting onto the curtains kept the dance visible but darkened a room I’d designed to feel open.</Voice>
        <Voice c={SKY} who="The physical robot against reliability">A virtual Reachy always moves when it should; a physical one might not. Artistically, the physical robot is the point: a person’s body moving a real machine. I chose the artistic value and accepted the risk, and I’d make the same choice again, with a sturdier link.</Voice>
        <Voice c={SKY} who="Authenticity in teleoperation">My first idea put a hidden human performer behind Reachy. It worked technically, but raised the question Pendergrast and Lanier warn about: a robot’s “life” being hidden human work. Follow me resolves it by making the player the visible performer: teleoperation in plain sight.</Voice>
      </div>
      <p className="rc-callout">The tension between the technical and the artistic didn’t weaken the work; it shaped it. Reachy’s body, the four days, the borrowed headset, the last-minute room and my own body all shaped Reachoreo into what it argues: you can dance fully with the body you have.</p>
    </Section>
  );
}

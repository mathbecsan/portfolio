import { Section } from "@/components/CaseStudy";
import { Compare, Count, Gallery, MoveLibrary, Risks, type Move, type Shot } from "./Interactive";
import { Hotspots, Loop } from "./Players";
import { Player } from "./Crew";
import { MEDIA } from "./media";
import { ToolBoard, type ToolGroup } from "./Tools";
import { StudiedPanel } from "./Studied";
import { BLU, Card, H, Q, RED, SKY, Voice, YEL, clip, css, m } from "./lib";

/* 4. Technical & Artistic Choices — tools and why, constraints, risks, and where art and engineering met. */

const TOOLS: ToolGroup[] = [
  { title: "The VR game", color: RED, tools: [
    { name: "Unity 6 + URP", g: "cube", href: "https://unity.com", why: "The engine. Standard for Quest, and what Pollen’s own teleoperation app uses." },
    { name: "Meta Quest 3 / 3S", g: "headset", href: "https://developers.meta.com/horizon/", why: "Body and hands tracked with no extra sensors." },
    { name: "Meta Movement SDK", g: "body", href: "https://developers.meta.com/horizon/documentation/unity/move-overview/", why: "Reads arms and torso for scoring and Follow me." },
    { name: "XR Interaction Toolkit", g: "pointer", href: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.0/manual/index.html", why: "Big VR buttons, pointer ray, hand tracking." },
    { name: "ProBuilder", g: "blocks", href: "https://unity.com/features/probuilder", why: "The four Stanford places and the stage rig." },
    { name: "Unity Recorder", g: "record", href: "https://docs.unity3d.com/Packages/com.unity.recorder@5.1/manual/index.html", why: "A simulated player recorded every gameplay video." },
    { name: "Claude Code + Unity MCP", g: "spark", href: "https://github.com/CoplayDev/unity-mcp", why: "Less hand-coding, more time for choreography and feel." },
  ] },
  { title: "Robots", color: YEL, tools: [
    { name: "Reachy Mini SDK", g: "robot", href: "https://github.com/pollen-robotics/reachy_mini", why: "Moves the real robot over its WebSocket API, via USB." },
    { name: "Pollen’s emotions & dances", g: "smile", href: "https://github.com/pollen-robotics", why: "85 expressions and a reference for robot dance." },
    { name: "Stretch 3", g: "arm", href: "https://hello-robot.com", why: "Hello Robot’s official model and speeds." },
    { name: "Sprout + TRELLIS", g: "leaf", href: "https://github.com/microsoft/TRELLIS", why: "Image-to-3D from Fauna Robotics’ views, cut into 15 links." },
    { name: "gitamini + KIRI Engine", g: "wheel", href: "https://www.kiriengine.app", why: "Scanned from my own photos." },
    { name: "Mirokai", g: "shapes", href: "https://enchanted.tools", why: "Built from simple shapes, matched to photos." },
    { name: "Tripo3D", g: "mesh", href: "https://www.tripo3d.ai", why: "Explored for image-to-3D models." },
    { name: "Blender + Python", g: "cube", href: "https://www.blender.org", why: "Light, rigged models the Quest renders smoothly." },
  ] },
  { title: "Dance & music", color: BLU, tools: [
    { name: "Motion capture", g: "mocap", why: "Human Motion Lab sessions with Stephanie Zao, plus Latin couple-dance datasets." },
    { name: "Adobe Mixamo", g: "figure", href: "https://www.mixamo.com", why: "The coach and its dances, sequenced per style." },
    { name: "numpy + ffmpeg", g: "wave", href: "https://numpy.org", why: "Finds each song’s beats, bars and sections." },
    { name: "Kevin MacLeod", g: "note", href: "https://incompetech.com", why: "Free music, CC BY 4.0." },
  ] },
  { title: "The first web app", color: SKY, tools: [
    { name: "Python", g: "code", href: "https://www.python.org", why: "Drives two real Reachy Minis on the beat." },
    { name: "MediaPipe + OpenCV", g: "eye", href: "https://ai.google.dev/edge/mediapipe/solutions/guide", why: "Tracks a dancer through a laptop camera." },
    { name: "three.js + WebXR", g: "globe", href: "https://threejs.org", why: "3D rehearsal that opens in VR or AR." },
    { name: "FastAPI", g: "server", href: "https://fastapi.tiangolo.com", why: "Dashboards and the control room." },
  ] },
  { title: "Earlier studies", color: RED, tools: [
    { name: "Pollen conversation app", g: "chat", href: "https://github.com/pollen-robotics/reachy_mini_conversation_app", why: "The start of Emotional Reachy; I also studied Renka Ma’s talk_with_reachy." },
    { name: "ElevenLabs", g: "mic", href: "https://elevenlabs.io", why: "Reachy’s voice and conversational agent." },
    { name: "Arduino", g: "heart", href: "https://www.arduino.cc", why: "A heart-rate circuit, built with Victoria." },
  ] },
  { title: "Documentation", color: YEL, tools: [
    { name: "DaVinci Resolve", g: "film", href: "https://www.blackmagicdesign.com/products/davinciresolve", why: "Video editing." },
    { name: "Figma", g: "pen", href: "https://www.figma.com", why: "Designed this site (Next.js on GitHub Pages)." },
    { name: "GitHub", g: "branch", href: "https://github.com", why: "Version control and both public repos." },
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
  ["r-dorm-compact-robotics-lab-with-glass-corridor-7", "Corridor: the suite through the glass"],
  ["r-dorm-compact-robotics-lab-from-entrance-8", "Entrance: the suite from the door"],
  ["r-dorm-compact-robotics-lab-interior-9", "Interior: inside the suite"],
  ["r-dorm-compact-robotics-lab-sofa-and-robots-2", "Sofa: the sofa and the robots"],
  ["r-dorm-robotics-lab-entrance-with-articulated-arm-3", "Robot arm: the lab’s arm by the entrance"],
  ["r-dorm-ceiling-view-of-a-compact-robotics-lab-6", "Ceiling: the suite from the ceiling"],
  ["r-dorm-compact-robotics-lab-from-above-4", "Above: the whole suite as a plan"],
  ["r-dorm-clean-cable-routing-behind-sofa-2", "Cables: routed behind the sofa"],
  ["r-dorm-reachy-workspace-cable-routing-1", "Cables: Reachy’s workspace"],
  ["r-env-setup", "Placement: Reachy, the director and the player"],
  ["r-striped-glass", "Glass: the stripes, as people see them from outside"],
  ["r-studio-concept", "First concept: the SRC dance studio, before the room changed"],
].map(([k, c]) => ({ src: m(k), alt: c, caption: c, group: "Design" }));
const ROOM: Shot[] = ["Before: the empty suite", "Glass: a mannequin and the stripes", "Corridor: the glass wall from outside", "Play area: rug, sofa and desk", "TV: the live view for the audience", "Stage: the play area facing Reachy"]
  .map((c, i) => ({ src: m(`r-room-${i + 1}`), alt: `The real installation in the SRC domestic suite. ${c}`, caption: c, group: "As built" }));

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
      <p className="cs-p rc-lead">Every tool had one job: get from an idea about dance to something a person could play, fast enough to finish alone.</p>
      <ToolBoard groups={TOOLS} />

      <H shape="sq">The coach’s move library</H>
      <div className="rc-src">
        <div className="rc-src__txt">
          <p className="rc-src__k"><b>Reference</b> Human Perception Lab · with Stephanie Zao</p>
          <p>Before the coach existed, Stephanie Zao and I recorded partner dances and movement datasets in motion-capture suits at the Human Perception Lab. When I moved from Beat in Sync to Reachoreo, that data set the new direction: I used it to choose and sequence the Mixamo dances below, so the coach moves the way the people we recorded moved.</p>
        </div>
        <ul className="rc-src__clips">
          <li><Loop src={m("p-moving-together")} poster={m("p-moving-together-poster")} fit="cover" label="Two dancers in motion-capture suits dancing a partner duet, with the captured skeletons below" /><span>A mocap duet</span></li>
          <li><Loop src={m("p-mocap")} poster={m("p-mocap-poster")} fit="cover" label="Captured dance data retargeted onto two plain 3D mannequins" /><span>Capture to characters</span></li>
          <li><Loop src={m("p-app-motion")} poster={m("p-app-motion-poster")} fit="cover" label="A dancer in a motion-capture suit with the tracked skeleton below" /><span>One dancer, tracked</span></li>
        </ul>
      </div>
      <p className="cs-p">Thirty Mixamo dances the coach draws from. Each level mixes the moves of its own style.</p>
      <MoveLibrary moves={MOVES} />
      <p className="rc-note">Rendered for this page. The original Mixamo files stay out of the public repository.</p>

      <StudiedPanel
        title={<>Projects I studied. <span>I kept the mechanics of dance games, never their look.</span></>}
        loop={["A coach to copy", "Move cues", "Ratings on the beat", "Combos", "A results screen"]}
        tabs={[
          { id: "games", label: "Dance & fitness games", color: RED,
            note: "Short silent clips from my own research recordings, shown for study and commentary. The games and footage belong to their publishers.",
            games: [
              { name: "Just Dance VR", by: "Ubisoft", kept: "A coach to copy and cues on a track", clip: clip("x-ref-justdance"), alt: "Just Dance VR: dancers on a desert stage with move cues on a curved track" },
              { name: "Les Mills XR Dance", by: "Les Mills · Odders Lab", kept: "Dance as a real workout, at home", clip: clip("x-ref-lesmills"), alt: "Les Mills XR Dance: a coach dancing on a neon stage" },
              { name: "Zumba VR", by: "Zumba", kept: "The coach on a stage beside you", clip: clip("x-ref-zumba"), alt: "Zumba VR: a player in a headset following a coach on a colorful stage" },
              { name: "Persona 5: Dancing in Starlight", by: "ATLUS", kept: "Ratings on every beat, and Will Power", clip: clip("x-ref-persona"), alt: "Persona 5 Dancing in Starlight: a character dancing to Will Power on a lit dance floor" },
            ] },
          { id: "oss", label: "Open-source VR games", color: YEL, repos: [
            { repo: "Takichiii/JustDanceRevolution", href: "https://github.com/Takichiii/JustDanceRevolution", line: "Unity VR game mixing Just Dance and DDR.", kept: "Scoring structure" },
            { repo: "r-Hifumi/new_dance", href: "https://github.com/r-Hifumi/new_dance", line: "Scores movement from motion sensors.", kept: "Movement scoring" },
            { repo: "scoutpred/DMXUVR", href: "https://github.com/scoutpred/DMXUVR", line: "Unity VR companion for Dance Maniax.", kept: "Timing in Unity" },
          ] },
          { id: "robot", label: "Robot choreography", color: BLU, repos: [
            { repo: "CharlesCNorton/reachy-dance", href: "https://github.com/CharlesCNorton/reachy-dance", line: "Beat-synced dancing for Reachy Mini.", kept: "Moves timed to music" },
            { repo: "pollen-robotics/reachy_mini_dances_library", href: "https://github.com/pollen-robotics/reachy_mini_dances_library", line: "Reachy’s own movement vocabulary.", kept: "How Reachy dances" },
          ] },
          { id: "tele", label: "Teleoperation", color: SKY, repos: [
            { repo: "pollen-robotics/Reachy2Teleoperation", href: "https://github.com/pollen-robotics/Reachy2Teleoperation", line: "Pollen’s Unity app for teleoperating Reachy 2.", kept: "Headset to robot in Unity" },
            { repo: "HRI-EU/reachy-vr-quest", href: "https://github.com/HRI-EU/reachy-vr-quest", line: "Honda Research Institute’s Quest-to-Reachy Mini work by Chao Wang.", kept: "Follow me’s head and hand mapping" },
          ] },
        ]}
      />

      <Q n="4.2" q="What constraints did you work within or against?" />
      <div className="rc-cards" style={css({ "--cols": 3 })}>
        <Card c={RED} n="Time" t="Four days">I built the playable game in the four days before the December 2 showcase, on prototypes from November 10–11. That meant constant choices about what mattered most. Arms-only scoring, for example, was both an accessibility decision and a way to make scoring reliable in the time I had.</Card>
        <Card c={YEL} n="Equipment" t="A borrowed headset">The Quest I developed on belonged to a specific lab that wanted it back, so for much of the project I didn’t have a secure headset to build and test on. Zen helped me get the headset I finally developed the game with. At the showcase the projector didn’t work at first, and the TV had trouble switching channels and sometimes dropped the player’s view.</Card>
        <Card c={BLU} n="My body" t="A mobility disability">I worked against it, mostly alone. Medical appointments and limits on how much I could move took time and energy away from building and setting up. That’s also the deepest reason the project exists: I was designing for bodies like mine while working inside one.</Card>
        <Card c={SKY} n="People" t="Research before code">I ran user studies with Reachy before the sessions started, including recruiting participants, running interviews and analyzing what they told us. That took time I couldn’t spend coding, but it shaped every design choice that followed.</Card>
        <Card c={RED} n="Concept" t="Reachy’s body, and honest limits">Reachy Mini has no legs and no arms: a head, two antennas and a base that turns. Dance usually lives in the hips and feet, so I translated rhythm into head tilts, torso turns and antenna timing. I also moved every robot only within its real joints and speeds, which limited what they could do in VR but kept the promise that what you dance with is what the real robot can do.</Card>
        <Card c={YEL} n="Copyright and ethics" t="Mechanics, never the look">I studied commercial dance games but kept only their mechanics. I kept Mixamo files and licensed songs out of the public repo, and credited every model and track.</Card>
      </div>

      <div className="rc-sp">
        <header className="rc-sp__top">
          <p className="rc-sp__k"><b>Space &amp; logistics</b> SRC domestic suite</p>
          <h3>Designed for one room, built in another, in a day</h3>
          <ol className="rc-sp__time" aria-label="How the room changed">
            <li style={css({ "--c": YEL })}><span>Plan</span><b>Designed for the SRC dance studio</b></li>
            <li style={css({ "--c": RED })}><span>2 days before</span><b>Moved to the glass-walled domestic suite</b></li>
            <li style={css({ "--c": BLU })}><span>1 day before</span><b>Card access, then built in a day</b></li>
          </ol>
          <p className="rc-sp__say">I redesigned the whole installation from scratch and improvised with whatever I could find to black out the light, so the room felt like a place to dance, not a lab.</p>
        </header>

        <section className="rc-sp__row" aria-labelledby="sp-plan">
          <h4 className="rc-sp__h" id="sp-plan"><i aria-hidden="true">01</i>The wiring plan<span>Pick a number on the plan or in the list</span></h4>
          <Hotspots src={m("r-dorm-corrected-reachy-dorm-wiring-plan")} alt="Top-down wiring plan of the suite: Reachy at the head of a rug, the headset user on the rug, a director's desk with a laptop, water bottles by the sofa, and cables routed along the walls" spots={SPOTS} />
        </section>

        <section className="rc-sp__row" aria-labelledby="sp-room">
          <h4 className="rc-sp__h" id="sp-room"><i aria-hidden="true">02</i>Designed vs. built<span>Drag the handle, or focus it and use the arrow keys</span></h4>
          <div className="rc-sp__duo">
            <Compare before={{ src: m("r-dorm-compact-robotics-lab-with-glass-corridor-5"), alt: "Design render of the suite seen from the glass corridor" }} after={{ src: m("r-room-3"), alt: "Photo of the real suite seen from the corridor" }}
              beforeLabel="Designed" afterLabel="Built" caption="The suite from the glass corridor: the render, then the real room." />
            <div className="rc-sp__vids">
              <figure className="rc-sp__vid">
                <Loop src={m("e-room-setup")} poster={m("e-room-setup-poster")} label="An animated walkthrough of setting up the room: rug, desk, Reachy and cables" />
                <figcaption><b>Setup</b>The room, built in 15 seconds</figcaption>
              </figure>
              <figure className="rc-sp__vid">
                <Player clip={clip("e-duet")} alt="Animated plan of a duet session in the suite: a player steps onto the rug facing Reachy" sound label="" className="rc-sp__media" />
                <figcaption><b>A duet</b>Step onto the rug; the headset cable hangs from above</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="rc-sp__row" aria-labelledby="sp-gal">
          <h4 className="rc-sp__h" id="sp-gal"><i aria-hidden="true">03</i>Renders, plans and photos<span>Open any image to see it full size</span></h4>
          <Gallery shots={[...DORM, ...ROOM]} cols={3} cards groups={["Design", "As built"]} />
        </section>
      </div>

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

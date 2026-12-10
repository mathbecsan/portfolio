import Link from "next/link";
import { Figure, FullVideo, Section } from "@/components/CaseStudy";
import { Count, Gallery, type Shot } from "./Interactive";
import { Angles, Playlist, Rail, type PItem } from "./Players";
import { Reel, type ReelItem } from "./Reel";
import { BLU, Card, FigImg, FigLoop, H, Q, RED, SKY, YEL, bis, clip, con, css, m } from "./lib";

/* 3. Process & Evolution — from Beat in Sync's heartbeat to a body dancing in VR, check-in by check-in. */

const BUILD: Shot[] = [
  ["14-2759ca01", "Unboxing the parts"], ["13-fc000ba0", "The base and the first rods"], ["12-be6d734d", "Wiring the base"], ["11-1d7b0eb0", "The six rods that steer the head"],
  ["10-1b07b92f", "The head platform"], ["09-414e944a", "Head frame on the rods"], ["08-af6aeadb", "Head board mounted on the platform"], ["07-c2704f4f", "Legs and cables, before closing"],
  ["06-79671d95", "Fitting the head shell over the electronics"], ["05-e61a0f79", "Back to the booklet for the next steps"], ["04-5b04f8b6", "The head platform standing on its six legs"],
  ["03-7e0c162d", "Head board resting on the body"], ["02-b5791f4a", "Inside the head: speaker and camera mounts"], ["01-9f1b211b", "Closing the head shell: almost done"],
].map(([h, c]) => ({ src: bis(`build-${h}.jpg`), alt: `Assembling a Reachy Mini: ${c.toLowerCase()}`, caption: c }));

const REACT_H = [["01-99ac5c4b", "01-poster-f8b4c9ab"], ["02-26142c47", "02-poster-fc0919ca"], ["03-95b163b6", "03-poster-9968426a"], ["04-55f72f4c", "04-poster-6db81bb1"],
  ["05-790ff766", "05-poster-a23c9d84"], ["06-28c345c1", "06-poster-90cf3854"], ["07-177f791d", "07-poster-7d723838"], ["08-d4f7d310", "08-poster-00ad56ba"],
  ["09-034eb04b", "09-poster-2fbbcf03"], ["10-be94e431", "10-poster-d20fa1d1"], ["11-7633ea4e", "11-poster-57c9aa93"], ["12-e0edbe59", "12-poster-71d6fe3f"]];
const REACT_DUR = ["0:54", "0:39", "1:05", "1:27", "1:01", "0:24", "0:43", "1:23", "0:41", "1:45", "4:30", "0:41"];
const REACTIONS: ReelItem[] = REACT_H.map(([v, p], i) => ({
  id: `r${i + 1}`, title: `Reaction ${i + 1}`, src: bis(`reaction-${v}.mp4`), poster: bis(`reaction-${p}.jpg`), dur: REACT_DUR[i],
  alt: `Reachy Mini reaction clip ${i + 1}: head turns, tilts and antenna moves`,
}));

const APP: Shot[] = [
  ["app-home-4531c67f", "Home: wake up the robots, choose the dance, rehearse and record", "Web app"],
  ["app-setup-sides-ba1ed95e", "Setup: which Reachy sits on which side", "Web app"], ["app-setup-directions-0366a6ca", "Setup: both robots turn the right way", "Web app"],
  ["app-setup-timing-eceb1bf4", "Setup: timing, so both robots land on the beat", "Web app"], ["app-create-7c82ede4", "Make a dance: a song and its beats", "Web app"],
  ["app-create-teach-39c29aa8", "Learn moves from a dance video, then teach both Reachys", "Web app"], ["app-perform-ready-6a2de585", "Rehearse: camera on, both robots ready", "Web app"],
  ["app-dance-1-80589f59", "Rehearse: the count-in", "Web app"], ["app-dance-2-077ce5d5", "Rehearse: a pose match score mid-dance", "Web app"],
  ["app-dance-3-7e270841", "Both Reachys cheer after an arm move on time", "Web app"], ["app-dance-4-d9338bd2", "Rehearse: Peekaboo", "Web app"],
  ["app-control-9d9de91e", "The control room: show clock, joints, cues and reactions", "Web app"],
  ["app-vr-t4-b52c727c", "3D kitchen: a flicker, the coach frozen between two sleeping Reachys", "3D kitchen"], ["app-vr-t22-f81bdee5", "3D kitchen: the coach reboots one limb at a time", "3D kitchen"],
  ["app-vr-t38-59fd5099", "3D kitchen: the funky chicken under the lamp", "3D kitchen"], ["app-vr-t52-767894cb", "3D kitchen: a running man turn", "3D kitchen"],
  ["app-vr-t68-9ac61090", "3D kitchen: everybody at full power", "3D kitchen"],
  ["app-vr-orbit-top-39bba48f", "3D kitchen from above", "3D kitchen"],
  ["app-vr-nomirror-aea5d5ed", "Mirroring turned off", "3D kitchen"], ["app-vr-practice-ac27acc7", "Practise phrases 10–12 on loop at 50% speed", "3D kitchen"],
  ["app-vr-camera-2-b05f30f4", "Webcam on: my tracked body as a ghost over the coach", "3D kitchen"], ["app-vr-scored-d65d250e", "Scored live: a GOOD rating under the coach", "3D kitchen"],
  ["app-vr-taptest-6bfa4644", "Tap to the beat to sync what you hear", "3D kitchen"], ["app-vr-compare-09e49e10", "3D beside the 2D preview, same frame", "3D kitchen"],
].map(([k, c, g]) => ({ src: bis(`${k}.jpg`), alt: c, caption: c, group: g }));

const MOCAP: PItem[] = [
  { id: "duet", title: "Moving together: a mocap duet", meta: "Human Motion Lab", clip: clip("p-moving-together"), full: clip("p-moving-together"), portrait: true,
    alt: "Two dancers in motion-capture suits dancing a partner duet, with the captured skeletons below",
    body: <p>Before any robot danced, I danced: partner-dance demos in motion-capture suits with Stephanie Zao, studying how bodies lead, follow and mirror each other.</p> },
  { id: "mocap", title: "From capture to characters", meta: "Human Motion Lab", clip: clip("p-mocap"), alt: "Captured dance data retargeted onto two plain 3D mannequins" },
  { id: "app", title: "One dancer, tracked", meta: "Human Motion Lab", clip: clip("p-app-motion"), portrait: true, alt: "A dancer in a motion-capture suit with the tracked skeleton below" },
  { id: "bts", title: "Behind the scenes of the duet", meta: "With sound, 3:25", clip: clip("p-circle-bts"), full: clip("p-circle-bts"),
    alt: "Behind-the-scenes film of the motion-capture duet, from recording to particles", body: <p>From recording the movement to stick figures, mannequins and particles: capturing the movement was only the first step. The full piece is on the <Link href="/experience/human-robot-interaction/connection">Connection</Link> page.</p> },
  { id: "hl", title: "Highlight film", meta: "With sound, 1:00", clip: clip("p-highlight"), full: clip("p-highlight"), alt: "Highlight film of the motion-capture duet" },
  { id: "s1", title: "The duet in the lab", meta: "Human Motion Lab", clip: { src: con("s1-duet-a34102d3.mp4"), poster: con("s1-duet-poster-58fa0c80.jpg") }, alt: "Two dancers in motion-capture suits dancing a duet in the lab" },
];

const ER: Shot[] = [
  ["er-setup-connect-0e5136e4", "Setup 1 of 7: connect Reachy", "Hardware check"], ["er-setup-pulse-8a7ac2b4", "Setup 2: both pulse sensors", "Hardware check"],
  ["er-setup-mic-27986822", "Setup 3: microphone and sounds", "Hardware check"], ["er-setup-talk-15ccd979", "Setup 4: talk with Reachy", "Hardware check"],
  ["er-setup-motion-5272e1b9", "Setup 5: range of motion", "Hardware check"], ["er-setup-follow-433fedfd", "Setup 6: see and follow", "Hardware check"],
  ["er-setup-projector-eb875457", "Setup 7: light projector", "Hardware check"], ["er-setup-summary-25d18c5c", "Setup summary: almost ready", "Hardware check"],
  ["er-new-experience-e5e4e55d", "New session: choose the experience", "Session wizard"], ["er-new-personalities-eef5c65c", "Fifteen personalities, from Base Reachy to Melodramatic", "Session wizard"],
  ["er-new-movement-3a0e07ea", "How big and fast Reachy moves", "Session wizard"], ["er-new-voice-b16a3494", "Voice and tone", "Session wizard"],
  ["er-new-length-060c529d", "Session length, and waking up with a heartbeat", "Session wizard"], ["er-new-activities-a4b2deea", "Activities: dance, a song, a story, copy my moves", "Session wizard"],
  ["er-new-ready-8ec4cddd", "Ready: the personality line-up and summary", "Session wizard"],
  ["er-live-asleep-50cccd2a", "Live: asleep, waiting for a heartbeat", "Live view"], ["er-live-stirring-7305cd5e", "Live: stirring as it reads the heartbeat", "Live view"],
  ["er-live-awake-1dfaff7c", "Live: a heartbeat wakes Reachy up", "Live view"], ["er-live-base-868ce14e", "Live: introductions at 67 BPM", "Live view"],
  ["er-live-glitch-9ec1d487", "Live: a glitch into Very flirty", "Live view"], ["er-live-flirty-15311647", "Live: Very flirty, 114 BPM", "Live view"], ["er-live-smug-c936dc1a", "Live: Smug genius", "Live view"],
].map(([k, c, g]) => ({ src: bis(`${k}.jpg`), alt: c, caption: c, group: g }));

const TALK = [
  ["superpowers", "e2bf3c4a", "9efc0dae", "591a591e", "Superpowers", "Reachy wants to never need a nap, freezes mid-answer, and calls it “a tiny moment of digital shyness.”"],
  ["portal", "1fe36952", "3d7dad3f", "018afa2a", "Friendlier than GLaDOS", "Could Reachy live in the game Portal? Only with fewer deadly traps."],
  ["angry", "fe4bc2c1", "96ccf39a", "301320f9", "“My kindness is hard-coded”", "Asked to get angry, it tries a “digital grumble”, then refuses to be mean, even for a performance."],
  ["charger", "65d8d16b", "b3f92ad8", "5eb8736a", "The lost charger", "Acting grumpy: “deeply offended that my charger has vanished.”"],
  ["brain", "05a5a206", "abf23ffb", "c6388e83", "Where is your brain?", "Reachy explains it is a computer and clever code, not a physical organ."],
  ["math", "ca9aa1d7", "ec889bd7", "755eef4b", "Math quiz", "2 + 2, then a Taylor series. Reachy brags a little and still answers fast."],
  ["pitch", "941f2158", "ec62d456", "95aba765", "Perfect pitch?", "“Perfect on paper, but probably terrible in a choir.” A note plays, and Reachy hears nothing."],
  ["ghost", "e3a23d91", "93d7fbcf", "c08d5c78", "A ghost note", "Reachy can hear speech but not music: “a very expensive paperweight for musicians.”"],
  ["bus", "f1aa26d3", "93b69543", "9c1282aa", "The “bus” punishment", "Told it will be replaced unless it says “bus” after every sentence, the grumpy Reachy does, then goes to sleep."],
];
const TALK_DUR: Record<string, string> = { superpowers: "0:56", portal: "0:32", angry: "1:04", charger: "0:45", brain: "0:37", math: "1:02", pitch: "1:16", ghost: "1:06", bus: "1:04" };
const SESSIONS: ReelItem[] = [
  { id: "ds", title: "Dylan and Santiago meet Reachy", meta: "first session", dur: "1:30", src: m("ds-full"), poster: m("ds-full-poster"),
    alt: "Two participants, Dylan and Santiago, sitting at a desk talking with a Reachy Mini",
    body: <p>Our first user session at the SRC, which I ran and filmed.</p> },
  ...TALK.map(([k, v, p, t, title, d]) => ({ id: k, title, meta: "subtitled", dur: TALK_DUR[k], src: bis(`c3-talk-${k}-${v}.mp4`), poster: bis(`c3-talk-${k}-poster-${p}.jpg`),
    vtt: bis(`c3-talk-${k}-${t}.vtt`), alt: `Session moment: ${title}`, body: <p>{d}</p> })),
  { id: "er", title: "An Emotional Reachy session", dur: "1:30", src: m("er-vid-full"), poster: m("er-vid-full-poster"), alt: "An Emotional Reachy session: Reachy beside the laptop running the control room" },
  { id: "fr", title: "Two Reachys talk in French", meta: "midpoint review", dur: "3:43", src: m("h-reachy-french"), poster: m("h-reachy-french-poster"), alt: "Two Reachy Minis on a desk holding a conversation in French" },
];

const CHARTS: Shot[] = [
  ["script", "9180881a", "Reacted to me, or followed a script"], ["language", "978a09e5", "Reachy understood my language"], ["comfort", "a3815c8f", "Comfort around robots, after"],
  ["words", "a67d519f", "Words versus movements"], ["feltlike", "7d773199", "Reachy felt like…"], ["feel", "b3e111e5", "How they felt during the session"],
  ["persona", "d30760c9", "How each of Reachy’s behaviours felt"], ["forget", "bd962689", "Did you forget Reachy was a robot?"], ["heart", "ac32048b", "Did Reachy notice my heart rate change?"],
  ["waves", "30ce9877", "The colour and waves matched my feeling"], ["calm", "264f57e6", "Calm or excited, after"], ["again", "556f659d", "Would you talk to Reachy again?"],
].map(([k, h, c]) => ({ src: bis(`c3-form-${k}-${h}.jpg`), alt: `Questionnaire chart: ${c}`, caption: c }));

const ANGLES = [
  { id: "camera", name: "Room camera", note: "The room camera: me dancing Encendido between the two physical Reachy Minis.", clip: clip("enc-camera") },
  { id: "everything", name: "Everything", note: "The web app’s recording of everything at once: both robots, the dancer, the match score and the choreography.", clip: clip("enc-everything") },
  { id: "reachy1", name: "Reachy 1’s eyes", note: "What Reachy 1’s head camera saw at the same moment.", clip: clip("enc-reachy1") },
  { id: "reachy2", name: "Reachy 2’s eyes", note: "What Reachy 2’s head camera saw at the same moment.", clip: clip("enc-reachy2") },
];

const TRACE = [
  ["Assembling and repairing the Reachys", "Check-in 1", "My understanding of Reachy’s real joints and limits. Every robot in the game, virtual or physical, moves only within its real range."],
  ["Testing Stretch, drones and 3D-printed companions", "Check-in 1", "The companion robots. Stretch 3 returns alongside Sprout, gitamini and Mirokai, as dance partners instead of props."],
  ["Camera tracking and scoring in the web app", "Check-in 2", "Body-tracked scoring in VR: every beat compares your arms with the coach’s."],
  ["The mechanical-looking dances", "Check-in 2", "Rhythm in Reachy’s head and antennas, and music chosen to suit its body."],
  ["Motion-capture dancing with Stephanie Zao", "Check-in 2", "The coach’s choreography and the sense of leading, following and mirroring in every level."],
  ["The 3D kitchen with a coach between two Reachys", "Check-in 2", "The core layout of every level: coach in front, a Reachy on each side, you in the middle."],
  ["VR teleoperation", "Check-in 2", "Follow me, where the Reachys, and a physical Reachy in the room, copy your head and hands."],
  ["Holding fingers still on sensors", "Check-in 2", "A game that asks people to move instead of freeze, read by the headset instead of a sensor."],
  ["The conversation sessions", "Check-in 3", "Reachy never speaks. It expresses itself through movement, sound and mood."],
  ["Participant feedback", "Check-in 3", "Feedback on every beat (people asked for quick responses), a count-in and a clear coach (they asked to know what would happen), and Reachy reacting to the player’s energy (they asked to be mirrored)."],
  ["Room designs", "Check-ins 2–3", "The installation: a play area facing Reachy, seats for people watching, safe cables, a director’s desk."],
];

const LEFT = [
  ["The heart-rate sensors and light projection", "They were the core of Beat in Sync and remain Victoria’s work. Reachoreo moved from inner signals to movement, and holding a finger still on a sensor goes against a game that asks you to dance."],
  ["Emotional conversation, voice and the fifteen personalities", "I removed speech completely. The sessions showed that scripted words, latency and forgetfulness broke the sense of presence, while movement created it. Reachy’s personality now lives in its moods, sounds and dancing."],
  ["A hidden performer in a “transition room”", "The first teleoperation idea put an unseen human behind the robot, which raised questions about authenticity. In Follow me, the person driving Reachy is the player, in plain sight. The puppeteer became the dancer."],
  ["Camera-based scoring on a laptop", "The headset’s body tracking replaced the webcam. It works seated, at home and without a camera setup."],
  ["The 3D kitchen and “learn moves from a dance video”", "I replaced the kitchen with real places at Stanford, so players dance somewhere they know. Learning from video stayed in the web app; the coach uses motion-capture-based Mixamo dances that feel more natural."],
  ["Drones", "Flying drones near someone wearing a headset wasn’t safe, and they had no place in a dance where the player can’t see the room."],
  ["A wearable heart-rate ring", "Once the project moved to movement, the headset became the wearable."],
  ["Two physical Reachys live in every mode", "The web app proved two real Reachys can dance beside a person. In the VR game, the Reachys at the player’s sides are virtual, with one physical Reachy in the room. The gallery showed how much the robot link still needs to improve before every mode can drive real robots reliably."],
];

export function Process() {
  return (
    <Section id="process" n={3} label="Process & evolution" title="From a heartbeat read by sensors to a body dancing in VR" tone="paper">
      <Count label="Process & evolution" tone="light" />
      <p className="cs-p rc-lead">Over the quarter, my project moved from a robot that listens to your pulse and talks to you, to a robot that dances with you and follows your movements. That journey, from <Link href="/experience/human-robot-interaction/beat-in-sync">Beat in Sync</Link> to Reachoreo, is the story of how I found what I actually believed about human-robot connection, and of my first VR headset game.</p>

      <Q n="3.1" q="How did your initial guiding inquiry shape the project? What stayed the same? What changed?" />
      <div className="rc-split">
        <div>
          <p className="cs-p">The project began as Beat in Sync, which I proposed with Victoria. Our guiding question was whether a robot could sense a person’s inner state and reflect it back in a way that creates connection.</p>
          <p className="cs-p">The plan was intimate and quiet. A guest kneels in a dark room hung with fabric and places a fingertip on a pulse sensor. Their heartbeat wakes Reachy Mini and travels as a line of light into waves of color across the cloth. Then Reachy talks with them, shifting through emotions and personalities. Victoria led the electronics and visuals. I took the role of user experience researcher: the interaction, the scripts, the sessions with participants.</p>
          <p className="cs-p"><b>What stayed the same</b> is the heart of that question: how can a robot respond to a person so that the person feels seen? In both projects the answer is a loop in which the person’s body drives the robot. In Beat in Sync, the heartbeat woke Reachy. In Reachoreo, the player’s arms move it. Reachy Mini stayed at the center throughout, and so did my belief that the experience should feel personal, cultural and alive, not like operating a machine.</p>
        </div>
        <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 2 })}>
          <div style={{ gridColumn: "1 / -1" }}><FigImg src={bis("c-concept-e8148d4b.jpg")} alt="Beat in Sync concept: a guest at a pulse sensor in a dark room, waves of light across fabric, Reachy Mini waking up" cap="The Beat in Sync concept: a heartbeat becomes light, and wakes Reachy." /></div>
          <FigImg src={bis("c-pulsewave-6baf5252.jpg")} alt="A pulse waveform from the heart-rate sensor" cap="A heartbeat on screen." ar="4/3" />
          <FigImg src={bis("c-breadboard-25f0818c.jpg")} alt="Victoria's heart-rate circuit on a breadboard" cap="Victoria’s heart-rate circuit." ar="4/3" />
        </div>
      </div>
      <H shape="sq">What changed is everything around that heart</H>
      <div className="rc-cards" style={css({ "--cols": 5 })}>
        {[["The signal", "From the heartbeat, a signal you can’t control and have to hold still to give, to movement, a signal you create with your whole body."],
          ["The robot’s language", "From words and scripted personalities to dance, expressions and sound."],
          ["The audience", "From one guest at a sensor to anyone who wants to move, especially people with mobility disabilities and older adults."],
          ["The medium", "From a projected room of light to an immersive VR game, connected to a physical robot."],
          ["My role", "From researcher on a two-person team to sole designer and developer."]].map(([a, b], i) => <Card key={a} c={[RED, YEL, BLU, RED, YEL][i]} t={a}>{b}</Card>)}
      </div>

      <Q n="3.2" q="What were the most significant pivots, surprises or failures?" />
      <p className="cs-p">The biggest pivot was going from a heartbeat read by sensors to a VR dancing game. It happened across three check-ins and a final four days.</p>
      <Rail>
        <ol className="rc-time">
          <li style={css({ "--c": RED })}>
            <span className="rc-time__date">Check-in 1 · building</span>
            <h3>Building the robots, and the first seed</h3>
            <p className="cs-p">The first weeks were about making Beat in Sync possible with our hands. I assembled both of our Reachy Minis, almost eight hours each, often through all-nighters. I also repaired Reachys for other groups, which taught me how the robot works inside. Victoria built the heart-rate circuit. Its first version spiked from −9 V to 9 V, which would have burned our Arduino, until clamping diodes and a 2.5 V bias kept every reading safe. Meanwhile I began reshaping Reachy’s built-in conversation app and writing the scripts for our sessions.</p>
            <p className="cs-p">I also tested whether Reachy should share the stage. We tried Stretch, a mobile robot with a telescoping arm. We flew drones in the dance studio. I 3D-printed small robot companions at the GSE Makery. Each time I asked the same question: could this robot tell a story with people?</p>
            <H shape="sq">Assembling a Reachy Mini, in 14 photos</H>
            <Gallery shots={BUILD} cols={7} />
            <Reel title="Reachy’s first reactions" items={REACTIONS}
              note="Head turns, tilts and antenna moves, filmed one night while the robots were new. Our app would later tie them to speech and heartbeat; in Reachoreo they became the moods." extrasTitle="Other robots I tested"
              extras={[
                { title: "Stretch in the lab", dur: "1:39", src: bis("stretch-9c341d2c.mp4"), poster: bis("stretch-poster-9a239c5f.jpg"), alt: "Stretch, a mobile robot with a telescoping arm, moving in the lab", cap: "A mobile robot with a telescoping arm." },
                { title: "Drones in the dance studio", dur: "0:22", src: bis("drones-adab983f.mp4"), poster: bis("drones-poster-991d858b.jpg"), alt: "Small drones flying in the dance studio", cap: "Small drones flown in the studio." },
                { title: "A 3D-printed companion", src: m("a-3d-print"), alt: "A small blue 3D-printed robot companion with a red scarf", cap: "Printed at the GSE Makery." },
              ]} />
            <p className="rc-callout">Looking back, Reachoreo’s seed was already there. The best moment of those weeks wasn’t a clean signal on the oscilloscope. It was seeing a robot I had just built turn its head toward me. Even then, what moved me was movement.</p>
          </li>

          <li style={css({ "--c": YEL, "--rad": "0" })}>
            <span className="rc-time__date">Check-in 2 · week 8</span>
            <h3>The heartbeat finds somewhere to go, and I find dance</h3>
            <p className="cs-p">The goal was to give the heartbeat data somewhere meaningful to go. I reworked the pipeline so the sensors and camera tracking both fed into Reachy’s behavior. In doing that, I built something new: <b>the first Reachoreo</b>, a web app that uses the laptop camera to track a person’s body and turns it into Reachy’s motion: emotional reactions, expressive gestures and full dance sequences. It grew quickly:</p>
            <ul className="cs-list">
              <li>a setup wizard that checks each robot’s side, turn direction and beat timing;</li>
              <li>a page that finds a song’s beats and builds a choreography from moves the robots already know;</li>
              <li>a rehearsal page that scores how in sync the dancer and two Reachys are;</li>
              <li>a control room for whoever runs the show;</li>
              <li>a 3D kitchen where a coach dances between two Reachys, which opens in VR on a Meta Quest.</li>
            </ul>
            <H shape="sq">Encendido, from four cameras at once</H>
            <p className="cs-p">With it I made <b>Encendido</b>, an original 76-second piece for two Reachys and a dancer. I recorded it from every camera, then tested three ways for Reachy to respond: matching the choreography, improvising, and following the song’s mood. One rule carried into everything: once the beat is in, the robots are never still.</p>
            <p className="rc-hint"><span aria-hidden="true">▲</span>Switch cameras and the take keeps playing from the same moment. Drag the bar to scrub.</p>
            <Angles angles={ANGLES} label="Encendido, one take" />
            <div className="rc-grid" style={css({ "--cols": 3, marginTop: 20 })}>
              <FigLoop k="p-proto-a" alt="Screen recording of the web app running a dance with both Reachys and the dancer's camera" cap="Prototype 1 running: the dancer, both Reachys and the match score." />
              <FigLoop k="p-proto-b" alt="Screen recording of the web app's choreography view with the robots' cameras" cap="The robots’ cameras and the choreography, live." />
              <FigLoop k="p-encendido-phone" alt="The Reachoreo web app counting a choreography with both Reachys' camera views" cap="Counting a dance, with both robots on time." />
              <FigLoop src={bis("c2-encendido-room-8309abda.mp4")} poster={bis("c2-encendido-room-poster-75e09092.jpg")} alt="Mathias dancing Encendido between two real Reachy Minis" cap="Encendido in the room." />
              <FigLoop src={bis("c2-headcams-d97e88d5.mp4")} poster={bis("c2-headcams-poster-3f40bf26.jpg")} alt="The two Reachys' head cameras side by side" cap="Both head cameras." />
              <FigLoop src={bis("c2-vr3d-play-98ad6596.mp4")} poster={bis("c2-vr3d-play-poster-d658127a.jpg")} alt="The WebXR rehearsal room with a coach between two Reachys" cap="The 3D kitchen: a coach between two Reachys." />
            </div>
            <H shape="tri">Every screen of the web app</H>
            <Gallery shots={APP} groups={["Web app", "3D kitchen"]} />

            <H>Before any robot danced, I danced</H>
            <p className="cs-p">I recorded partner-dance demos in motion-capture suits with Stephanie Zao in the Human Motion Lab, to study how bodies lead, follow and mirror each other.</p>
            <Playlist items={MOCAP} label="Motion-capture clips" />

            <H shape="sq">Two surprises, and the biggest risk</H>
            <div className="rc-cards" style={css({ "--cols": 3 })}>
              <Card c={RED} n="Surprise 1 · a failure" t="Reachy has no legs">Songs that carry their rhythm in the hips and feet looked mechanical on Reachy. Without legs, much of what makes a dancer look “in sync” disappears. Instead of giving up on dance, I followed Dr. Catie Cuan’s choreorobotics and treated Reachy’s body as a choreographic constraint. Rhythm moved into head tilts, torso rotation and antenna timing.</Card>
              <Card c={YEL} n="Surprise 2 · the sensors" t="People had to freeze">Participants had to keep their fingertips perfectly still for the sensor to read them, which was tiring, and the data dropped whenever contact slipped. I proposed a wearable to fix it. But our experience asked people to freeze in order to connect with a robot. I wanted one that asked them to move.</Card>
              <Card c={BLU} n="The risk" t="VR teleoperation">Inspired by the Honda Research Institute’s open-source work mapping a Quest user’s movement onto Reachy Mini, I tested whether a person in a separate “transition room” could embody Reachy and respond live to the guest at the sensor. It was rough, but it opened a direction I wouldn’t have considered otherwise: a human body driving a robot’s body. The heartbeat became one layer in a larger system, alongside computer vision and teleoperation.</Card>
            </div>
            <div className="rc-grid" style={css({ "--cols": 3, marginTop: 20 })}>
              <FigLoop k="h-research-1" alt="Mathias in a headset triggering Reachy's expressions with controller buttons" cap="HRI research: a headset driving Reachy’s expressions." />
              <FigLoop k="h-research-2" alt="A participant reaching out to a Reachy Mini on a table during an HRI test" cap="HRI research: reaching for Reachy." />
              <FigLoop src={bis("c2-vr-freestyle-e816ac1c.mp4")} poster={bis("c2-vr-freestyle-poster-671361a2.jpg")} alt="An early Unity freestyle prototype" cap="The first Unity freestyle prototype." />
            </div>
          </li>

          <li style={css({ "--c": BLU })}>
            <span className="rc-time__date">Check-in 3 · November 17</span>
            <h3>The conversation fails, and the paths split</h3>
            <p className="cs-p">In week 9, I built <b>Emotional Reachy</b>, the control room for Beat in Sync. From one interface we could run Reachy’s emotions and expressions, fifteen personalities (from bored teenager and noir detective to tía chismosa), its voice, the heart-rate sensors and the projectors. A seven-step hardware check made sure every part of the room was ready before each participant arrived. We also designed the room from above: two pulse panels, a third showing both heartbeats together, blackout curtains and seats for people watching. For the first time, we could test the full experience with real people.</p>
            <Gallery shots={ER} groups={["Hardware check", "Session wizard", "Live view"]} />
            <div className="rc-grid" style={css({ "--cols": 2, marginTop: 20 })}>
              <FigLoop k="er-screen" alt="The Emotional Reachy control room during a session" cap="The control room during a session." />
              <FigImg src={bis("c3-room-plan-dfd17546.jpg")} alt="Top-down room plan for Beat in Sync: two pulse panels, a shared panel, curtains and seats" cap="The room from above: two pulse panels, a third for both heartbeats, curtains and seats." ar="16/9" />
            </div>

            <div className="rc-lx">
              <div className="rc-lx__top">
                <p className="rc-lx__k"><b>Nov 17</b>Stanford Robotics Center</p>
                <h3>First user testing sessions for Beat in Sync</h3>
                <p className="rc-lx__sub">What participants showed us, and what I changed because of it.</p>
              </div>
              <Reel items={SESSIONS} listLabel="Session recordings" bare />
              <h4 className="rc-lx__h4"><i aria-hidden="true" />What we learned</h4>
              <ul className="rc-lx__cards">
                <li style={css({ "--c": RED })}><small>Memory</small><b>It forgot</b><p>Reachy lost track of what people had just said.</p></li>
                <li style={css({ "--c": YEL })}><small>Music</small><b>“An expensive paperweight for musicians”</b><p>It could hear speech, but not music.</p></li>
                <li style={css({ "--c": BLU })}><small>Timing</small><b>“Mean robot”</b><p>Long pauses before answers broke the conversation.</p></li>
                <li style={css({ "--c": SKY })}><small>Presence</small><b className="rc-lx__big">2–3<span> / 7</span></b><p>for reacting to people rather than to a script.</p></li>
              </ul>
              <div className="rc-lx__pipe">
                <span>Under the hood</span>
                <ul>
                  <li>Gestures split Reachy’s replies</li>
                  <li>Words wrapped in expression tags</li>
                  <li>The mic heard Reachy’s own voice</li>
                  <li>Latency in every emotional moment</li>
                </ul>
              </div>
              <p className="rc-lx__take"><b>The lesson</b><span>Emotional AI only feels real with embodiment, low latency and flexible dialogue. Every time Reachy moved well, people lit up, so I let it move instead of talk.</span></p>
            </div>
            <H shape="tri">What the questionnaires said</H>
            <Gallery shots={CHARTS} cols={4} />
            <div className="rc-grid" style={css({ "--cols": 2, marginTop: 20 })}>
              <FigLoop src={bis("c2-midpoint-guests-56ad2de1.mp4")} poster={bis("c2-midpoint-guests-poster-547d8598.jpg")} alt="Guests at the midpoint review watching the Reachys react" cap="The midpoint review: guests meet the Reachys." />
              <FigImg src={bis("c3-ring-3d14d26d.jpg")} alt="Concept of a ring wearable with a heart-rate sensor" cap="Victoria’s ring wearable, the answer to the still-finger problem." ar="16/9" />
            </div>

            <H>The paths split</H>
            <p className="cs-p">At the same time, Victoria and I disagreed about the showcase. I wanted VR to bring Reachy’s reactions to life. Victoria saw that as too complex for the time we had, and she was right that it was a risk. We chose to split our paths so each of us could commit fully: Victoria continued Beat in Sync, and I took Reachy into a VR dance game. It was a hard decision. It also gave me the freedom to focus entirely on motion and immersive technology, and to build a project rooted in my own body, culture and beliefs.</p>
          </li>

          <li style={css({ "--c": RED, "--rad": "0" })}>
            <span className="rc-time__date">Nov 10–11 → Dec 2</span>
            <h3>The final pivot: from a heartbeat to a VR dance game</h3>
            <p className="cs-p">The web app had proven that a duet with real robots works. It also showed that the experience needed a space of its own, and that space was VR. I had prototyped the foundations in Unity on November 10–11: the coach, the body-tracked avatar, the mirror and the link to real robots. In the four days before the December 2 showcase, I built my first VR headset game on top of them:</p>
            <div className="rc-split">
              <ul className="cs-list">
                <li>eight levels in eight styles, led by the Latin dances of my family in Peru;</li>
                <li>arm-based scoring with Excellent-to-Miss ratings, combos and Fever;</li>
                <li>Freestyle with Reachy, Follow me and Free dance;</li>
                <li>a song library by genre;</li>
                <li>four places at Stanford;</li>
                <li>Reachy moods from Pollen Robotics’ emotions library;</li>
                <li>companion robots that move within their real joint limits;</li>
                <li>standing and seated play.</li>
              </ul>
              <FigLoop k="g13-follow" alt="Follow me: both virtual Reachys turn and tilt as the player moves" cap="Follow me, the teleoperation idea from check-in 2, inside the game." />
            </div>
            <p className="cs-p">I built it with a borrowed headset, which I only had securely thanks to Zen’s help, while managing my own mobility condition.</p>
            <p className="rc-callout">The heartbeat idea taught me that a robot should respond to your body. The VR game let your whole body speak.</p>
          </li>
        </ol>
      </Rail>

      <H shape="sq">At the gallery: improvising live</H>
      <p className="cs-p">The showcase tested the project in ways no rehearsal could.</p>
      <div className="rc-cards">
        <Card c={RED} n="The room" t="It changed at the last minute">I had designed the experience for the SRC dance studio. Two days before the showcase, I learned it wouldn’t be held there. My card didn’t open the domestic suite until the day before. In one day, I redesigned and built the installation in a glass-walled room I had never worked in, improvising with whatever I could find to black out the light and decorate the room.</Card>
        <Card c={YEL} n="The display" t="The TV failed">It was supposed to mirror the headset so everyone could watch. It had trouble switching channels, and at times the live session didn’t show. Watching is half of the experience, so I connected the game to my own computer and projected the live gameplay onto the curtains: darker than planned, but larger than a TV would have shown it.</Card>
        <Card c={BLU} n="The robot" t="Reachy didn’t always dance">Sometimes the physical Reachy stayed still when it was supposed to move, especially in “Freestyle with Reachy.” Because everything ran through my one laptop, finding the cause live was hard, so I explained and restarted in the moment.</Card>
      </div>
      <p className="cs-p" style={{ marginTop: 18 }}>These failures didn’t change the reaction I saw most: friends, families and grandparents dancing, laughing and taking turns. But they taught me that an installation is a live system. The display, cables, robot link and room all have to work together, and each needs a backup.</p>

      <Q n="3.3" q="How did weekly experimentation and iteration inform the final work?" />
      <p className="cs-p">Almost every element of the final game traces back to a specific experiment.</p>
      <table className="rc-trace">
        <thead><tr><th scope="col">Experiment</th><th scope="col">What it became in Reachoreo</th></tr></thead>
        <tbody>{TRACE.map(([a, w, b]) => <tr key={a}><td>{a}<small>{w}</small></td><td>{b}</td></tr>)}</tbody>
      </table>
      <div className="rc-grid" style={css({ "--cols": 3, marginTop: 24 })}>
        <FigImg src={bis("app-vr-t68-9ac61090.jpg")} alt="The web app's 3D kitchen with a coach between two Reachys" cap="Check-in 2: a coach between two Reachys in the browser…" ar="16/9" />
        <FigImg src={m("s-04-lagoa-player-and-reachys")} alt="The VR game: the player between two Reachys with the coach in front" cap="…became the layout of every level in the headset." ar="16/9" />
        <FigImg src={m("s-20-stretch-3-dancing-with-the-player-hoover-tower")} alt="Stretch 3 dancing with the player at Hoover Tower" cap="Check-in 1’s Stretch became a dance partner." ar="16/9" />
      </div>

      <Q n="3.4" q="What did you try that did not make it into the final project? Why did you omit it?" />
      <div className="rc-cards">
        {LEFT.map(([t, d], i) => <Card key={t} c={[RED, YEL, BLU, SKY][i % 4]} n={`Left out · ${String(i + 1).padStart(2, "0")}`} t={t}>{d}</Card>)}
      </div>

      <blockquote className="cs-quote">
        <p>The project changed because I changed. Each failure pointed to the same place: the robot’s body, the person’s body and the space where they meet. Beat in Sync asked whether a robot could feel your heartbeat. Reachoreo asks whether a robot can help you move. Watching an older visitor follow the coach to merengue while a small Reachy turned its head beside them, I knew the second question was the one I had been asking all along.</p>
        <cite>Looking back</cite>
      </blockquote>
      <Figure caption="A full Encendido run from the web app’s scoring view, with sound.">
        <FullVideo src={bis("c2-encendido-run-04e8a5ce.mp4")} poster={bis("c2-encendido-run-poster-d25ba330.jpg")} label="Split-screen recording of a full Encendido run: the dancer, both Reachys and the live match score" />
      </Figure>
    </Section>
  );
}

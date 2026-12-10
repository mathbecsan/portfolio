import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { Shelf, type Reading } from "./Boards";
import { BLU, Card, FigImg, H, Q, RED, SKY, YEL, css, m } from "./lib";

const pic = (k: string, alt: string) => ({ src: m(k), alt });
const vid = (k: string, alt: string) => ({ src: m(k), poster: m(`${k}-poster`), alt });

const READINGS: Reading[] = [
  { id: "cuan", color: RED, author: "Dr. Catie Cuan", title: "Choreorobotics", media: pic("s-14-reachy-dance", "Reachy Mini dancing with a head tilt and raised antennas"),
    source: <>“Dancing with Robots,” <i>Scientific American</i> (2021) · <i>Breathless</i> (Cuan, Qiu, Ganti &amp; Goldberg, ISRR 2024) · AXIS Dance Company · Ken Goldberg’s lecture, Oct 28</>,
    why: "The main inspiration. She began after her father’s stroke, wanting machines that make people feel empowered, not afraid.",
    points: ["People notice how a robot moves before anything else.", "The whole robot can be the interface: gesture, teleoperate, puppet.", "Turning human motion into robot input is a choreographic problem.", <span key="axis">With AXIS, choreorobotics is also about <b>who gets to dance</b>.</span>],
    quote: "If emotion can’t come through the face, it has to live in timing, posture, and the quality of movement.", quoteBy: "My second check-in",
    mediaCap: "Reachy’s rhythm lives in head tilts, torso turns and antenna timing." },
  { id: "flow", color: YEL, author: "Banfield & Burgess", title: "Flow as Embodied Knowing", media: pic("n-exo-seated", "Illustration of a dancer in a wheelchair, then standing with support at a barre"),
    source: <>2013 · abstract and pp. 60–61, 64–65, 77–78, 84</>,
    why: "The theory behind my pivot: flow is built in activity, through the body, not by ordering the mind.",
    points: ["Tools become part of the body, like a pencil or a gouge.", "Every artist’s flow is limited by the body: pain, tiredness, allergies.", "So flow must be designed around the body’s limits."],
    mediaCap: "Seated play and calibration: flow designed for the body you have." },
  { id: "sontag", color: BLU, author: "Susan Sontag", title: "On Style", media: pic("s-01-how-to-play", "The How to play screen, teaching counts and moves"),
    source: <>1965 · p. 2 ¶2 and ¶5; p. 4, Merce Cunningham’s <i>Winterbranch</i></>,
    why: "Why the Beat in Sync conversations fell flat: emotion in art comes from form, not from saying emotional things.",
    points: ["Art is an experience, not a statement.", "Art can’t seduce without the viewer’s complicity.", "A work becomes clear through repetition and redundancy."],
    mediaCap: "The game teaches the way dance does: counts, phrases and repeated moves." },
  { id: "lanier", color: SKY, author: "Jaron Lanier", title: "Tools, not creatures", media: pic("s-14-reachy-happy", "Reachy Mini reacting happily to the player’s dancing"),
    source: <>“Mindless Thought Experiments” · “Your A.I. Lover Will Change You,” <i>New Yorker</i> (Mar 2025, pp. 17–18) · NYT op-ed (Nov 9, 2026, pp. 4, 8) · guest lecture, Nov 11</>,
    why: "A warning against robots that pretend to be people, and a case for keeping the human in charge.",
    points: ["If you can’t tell human from machine, maybe the human became more machine-like.", "Calling software “intelligent” adds nothing functional.", "The best moment in VR is taking the headset off.", "Build “tools not creatures,” with the human “in the driver’s seat.”"],
    mediaCap: "Reachy is a dance partner that reacts to you, not a creature that pretends to understand you." },
  { id: "abumrad", color: RED, author: "Jad Abumrad", title: "Gut Wrench & Gut Churn", media: vid("g13-follow", "Follow me: both Reachys copy the player’s head and hands"),
    source: <>Transom, sec. 1 · TED talk</>,
    why: "Words for the weeks around the split: direction comes from small, unplanned signals.",
    points: ["The dread of not knowing has a name: gut churn.", "Change can be recognized, not planned."],
    quote: "A pointing arrow; placed there by your future self, that says, ‘Follow me.’", quoteBy: "Jad Abumrad, Transom",
    mediaCap: "Follow me became the name of Reachoreo’s teleoperation mode." },
];

/* 5. Intellectual & Artistic Context — readings, projects responded to, the argument and why now, course themes. */

export function Context() {
  return (
    <Section id="context" n={5} label="Intellectual & artistic context" title="What if the robot didn’t pretend to understand you, and followed you instead?" tone="cream">
      <Count label="Intellectual & artistic context" tone="light" />

      <Q n="5.1" q="Which course readings, artworks or research most significantly shaped your thinking?" />
      <p className="rc-hint"><span aria-hidden="true">▲</span>Pick a reading from the shelf to see what I took from it, and where it shows up in the game.</p>
      <Shelf items={READINGS} />

      <Q n="5.2" q="What existing artistic, research or industry projects does your work respond to?" />
      <H>Explicitly</H>
      <div className="rc-cards">
        <Card c={RED} t="Dr. Catie Cuan’s choreorobotics: Breathless and AXIS">Reachoreo does at home and in VR what those pieces do on stage: a human and robots share one choreography, and the human body is the expressive source.</Card>
        <Card c={YEL} t="Wallace, Glette & Szorkovszky (2025)">“How can we make robot dance expressive and responsive?” (<i>Frontiers in Computer Science</i>). Our mentor Yalcin Tur gave us this survey before we pivoted. It was already in the Beat in Sync proposal, which shows dance was in my thinking from the start.</Card>
        <Card c={BLU} t="My own Encendido and the Reachoreo web app">A 76-second dance for two Reachy Minis and a human. The web app analyzes any song, tracks its real beats and generates robot choreography in the reachoreo.dance/1 format the game plays. One rule carried into everything: once the beat is in, the robots are never still.</Card>
        <Card c={SKY} t="HRI-EU’s reachy-vr-quest, by Chao Wang">Follow me is built on its mapping: your shoulder line turns Reachy’s body, your head moves its head, and your hand tilt moves its antennas. I extended it for dance, so crouching lowers the robot’s head.</Card>
        <Card c={RED} t="Pollen Robotics’ Reachy Mini and emotions library">85 recorded expressions in seven moods. Reachoreo uses them as reactions to how the player is dancing, never sad or grumpy at the player.</Card>
        <Card c={YEL} t="VR dance and fitness games such as Just Dance VR">I studied the mechanics: calibration, standing or seated play, hit feedback and a replayable tutorial. I copied none of the content.</Card>
      </div>
      <H shape="sq">Implicitly</H>
      <div className="rc-split">
        <div className="rc-cards" style={css({ "--cols": 1 })}>
          <Card c={BLU} t="Kelly Pendergrast, “Performing Automation” (e-flux, 2022)">Her Wilbur the Coyote is a “robot” secretly steered by a teenager behind a one-way mirror (p. 2, ¶2). She argues robots are often puppets performing automation for an audience that wants to believe, and ends with a reversal: in automated workplaces, we perform for the robot (p. 5). Follow me is puppetry, but the puppeteer is the player, in plain view, and the puppet is real. Reachoreo reverses Pendergrast’s reversal: the robot performs for you, because of you.</Card>
          <Card c={SKY} t="Today’s AI-companion products">The wave Lanier warns about in “Your A.I. Lover”: bots with long memories that simulate personhood and are built to keep you engaged. Beat in Sync was partly inside that frame, a robot that would talk to you emotionally. Reachoreo leaves it.</Card>
        </div>
        <FigImg src={m("s-13-follow-me-wide")} alt="Follow me: both Reachys copy the player's head and hands" cap="Follow me: puppetry in plain sight. The Reachys move because you did." ar="16/9" />
      </div>

      <Q n="5.3" q="What argument, question or provocation does your project make, and why now?" />
      <div className="rc-argue">
        <small>The argument</small>
        <p>A robot doesn’t need to talk to you to connect with you. It needs to move with you. What if, instead of the robot pretending to understand you, it followed you?</p>
      </div>
      <H>I didn’t start here</H>
      <p className="cs-p">Beat in Sync, with Victoria, asked whether a robot could meet your heartbeat before it heard your name. Participants rested a fingertip on a pulse sensor, Reachy “woke up,” and they talked with it in their own language through an ElevenLabs speech pipeline. Reachy layered gaze, breathing, gestures and a lub-dub pulse in its antennas. I built that conversational layer, and it kept breaking in ways that taught me what emotional AI actually needs:</p>
      <div className="rc-cards">
        <Card c={RED} t="Gestures broke the speech">When the language model triggered gestures as tool calls, the call split its reply in two, and it often repeated the same sentence after each gesture. I switched to audio tags.</Card>
        <Card c={YEL} t="Tags ate real words">Left to choose its own tags, the model wrapped real words in brackets, like a Japanese greeting, and the voice skipped them. I had to fix the tag set by hand.</Card>
        <Card c={BLU} t="Reachy heard itself">The microphone picked up Reachy’s own voice, so the agent could interrupt or answer itself.</Card>
      </div>
      <p className="cs-p" style={{ marginTop: 18 }}>In the user sessions (Nov 12–20), it failed in more human ways. In my week-3 notes I wrote that Reachy “didn’t answer, went off track or ignored people, came across as a ‘mean robot,’ couldn’t make sense of music, and forgot what users had just talked about.” My conclusion was that “emotional AI only feels real with embodiment, low latency and flexible dialogue.” Scripted expressions couldn’t carry that. Each gesture was a fixed clip triggered by a word the model guessed at, so the emotion felt pasted on. In Sontag’s terms, it was stylization rather than style: emotion displayed at a distance instead of lived.</p>
      <p className="cs-p">The split followed. I wanted a VR headset to “simulate” Reachy’s reactions from the heartbeat data; Victoria judged that too complex for our time, so we took separate paths. The VR dance work had actually started on Nov 10, alongside Beat in Sync, and the split let me follow what had been pulling at me all along. I come from a family of dancers in Peru. In a past winter quarter I lost mobility, couldn’t move around my dorm room, and took medical leave. Reachoreo is the project I would have wanted then: a way to move in a way that works for your body, with robots that move with you.</p>
      <H shape="sq">Why the argument matters now</H>
      <div className="rc-cards">
        <Card c={RED} n="01" t="The industry is going the other way">Lanier’s November 2026 op-ed argues that wrapping AI in “agents” and lifelike packaging serves a quasi-religious story, and that most real harms trace back to it. Putting LLMs in robot bodies extends that story into physical space. Reachoreo stands for the opposite: the robot is a tool and a dance partner, and the meaning comes from the human body. Lanier also warns that people make themselves “stupid” to make software look smart. In Beat in Sync, participants were adapting to Reachy’s failures. In Reachoreo, Reachy adapts to them.</Card>
        <Card c={YEL} n="02" t="Robots and headsets are arriving in homes">Reachy Mini is a desktop robot, and Quest 3 has body tracking. They can be combined into something for the people least served by fitness culture: people with limited mobility, people who can’t stand for long, and older adults who need a reason to move every day.</Card>
        <Card c={BLU} n="03" t="Embodiment has become the scarce thing">In Lanier’s <i>New Yorker</i> piece (pp. 7–8), neuroscientist David Eagleman argues that touch, smell and social life keep humans wanting each other. Lanier answers that technology changes what people value. Reachoreo’s answer: use the technology to send you back into your body and toward real robots in your real room. Then take the headset off, as Lanier suggests.</Card>
      </div>

      <Q n="5.4" q="How does your work engage the themes of the course, including readings, lectures and more?" />
      <div className="rc-cols">
        <div>
          <H>Choreorobotics as method</H>
          <p className="cs-p">I followed Dr. Catie Cuan’s lead and treated every emotion and every song as a movement pattern. As I wrote in week 2: “Without legs, much of what makes a dancer look ‘in sync’ disappears.” So the rhythm had to live in head tilts, torso turns and antenna timing. Every robot in the game moves only within its real joint ranges and speeds: Stretch 3’s lift rises over a whole phrase instead of bouncing on every beat, because its real motors can’t do more, and a hidden coach plays slightly ahead so the companion robots land on the beat with the Reachys. Respect the machine’s body and its expressiveness follows.</p>
        </div>
        <div>
          <H shape="sq">HRI through VR</H>
          <p className="cs-p">The game is built around three relationships between the human and the robot:</p>
          <ul className="cs-list">
            <li><b>Coach mode:</b> your arm directions are compared with the coach’s on every count, and you get Excellent / Great / Nice / OK / Miss.</li>
            <li><b>Follow me:</b> you teleoperate the Reachys with your own body, virtual or real, over a USB link to the headset.</li>
            <li><b>Freestyle:</b> you invent moves and are scored on movement, variety, size, the beat, and how much the Reachys move because of you.</li>
          </ul>
          <p className="cs-p">That last score is the thesis turned into a number: connection measured as the effect one body has on another. It is Abumrad’s “third” from his TED talk (~11:50–12:33), the new thing two parties create when they truly commit to seeing each other. Dillard’s “The Chase” (par. 14) describes the same loop: the man pushes the children forward while they choose the route he must follow. That is teleoperation as dance.</p>
        </div>
        <div>
          <H shape="tri">Creativity as combination</H>
          <p className="cs-p">Koestler’s bisociation (Popova, <i>The Marginalian</i>, pp. 1–2) says original work joins two frames that don’t usually meet, and that originality grows with how far apart they were. Reachoreo joins Peruvian dance and a robotics lab; a rehabilitation goal and a rhythm game; Lanier’s tools-not-creatures stance and the expressive robot. Koestler says art juxtaposes planes for their sensory and emotional potential. That is what the mirror, the coach and the dancing Reachys do in Stanford places like the SRC studio and Hoover Tower.</p>
        </div>
        <div>
          <H>Process, failure and pivoting</H>
          <ul className="cs-list">
            <li><b>Zadie Smith, “Fail Better”:</b> her writer Clive sees a perfect novel and ends up with a shadow of it (¶1–2). That was my perfect emotional-conversation Reachy.</li>
            <li><b>Smith, “Read Better”:</b> throw away other people’s maps and make your own (~¶7). That was the split.</li>
            <li><b>Abumrad:</b> he names the dread of not knowing “gut churn” and says change can only be recognized, not planned (Transom, sec. 1). I recognized mine in the user sessions.</li>
            <li><b>Sol LeWitt to Eva Hesse:</b> stop “grinding away” and just DO. His own “Agonizing Reappraisal” of his work is how I rebuilt the project in the last weeks.</li>
            <li><b>The National Theatre’s “Process”:</b> the playwrights say process can discover structure (0:35). Follow me, freestyle and the companion robots weren’t in any plan. They came out of building.</li>
            <li><b>Rilke:</b> “live the questions” (fourth letter), and ask whether you must make this work (first letter). Dancing with robots was the answer that rang true for me. Mary Oliver’s “third self,” loyal to the inner vision (<i>Upstream</i>, pp. 2–4), is the self that chose it.</li>
          </ul>
        </div>
        <div>
          <H shape="sq">Attention to other bodies</H>
          <p className="cs-p">David Foster Wallace’s “This is Water” describes a “default setting” in which you are the center of the universe, and real freedom as the work of noticing other people’s lives. Smith, quoting Iris Murdoch, calls personal fantasy the enemy of good art. Both pushed me to design for bodies other than the one I imagined:</p>
          <ul className="cs-list">
            <li>a calibration step;</li>
            <li>a seated setting, with scoring that compares only the arms, so a seated player is judged the same way as a standing one;</li>
            <li>Reachy reactions that encourage and never scold;</li>
            <li>real robots that stay still in menus so they never move unexpectedly.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

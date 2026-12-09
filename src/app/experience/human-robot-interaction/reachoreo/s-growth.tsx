import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { BLU, FigImg, H, Q, RED, SKY, YEL, bis, css } from "./lib";

/* 8. Personal growth — have I changed, and was Jaron Lanier right that the work changes as you do? */

const LOOP = [
  { c: RED, k: "Beat in Sync", t: "A robot that reads you", d: "Meet your heartbeat, talk in your language, turn emotions into light." },
  { c: YEL, k: "Assembling", t: "A robot that moves", d: "Building the robots made me care about how they move." },
  { c: BLU, k: "The web app", t: "A robot that dances", d: "I was happiest when Reachy was dancing, not talking." },
  { c: SKY, k: "Reachoreo", t: "A robot that follows you", d: "A VR game where Reachy follows your body." },
];

export function Growth() {
  return (
    <Section id="growth" n={8} label="Personal growth" title="From supporting someone’s vision to leading my own" tone="cream">
      <Count label="Personal growth" tone="light" />

      <Q n="8.1" q="Have you changed since the beginning of this class? Since the beginning of this project?" />
      <p className="cs-p rc-lead">Yes, and the biggest change is in how I see my own role.</p>
      <div className="rc-split">
        <div>
          <p className="cs-p">At the start of the class, I thought of myself as the person who supports the work, not the person who leads it. I came from Symbolic Systems, with a background in language, music and interaction design. In our Beat in Sync proposal, I took the role of user experience researcher: run the sessions with Reachy, write the scripts and collect the data. Victoria led the electronics and the visuals.</p>
          <p className="cs-p">I’ll be honest: when the final project began, I wanted an even more passive role. I believed Victoria’s ideas were great, and I wanted to lean toward the electronics, even though that wasn’t my expertise. Part of that was wanting to learn something new. Part of it, I think, was not yet trusting that my own idea deserved to be the center of a project. That isn’t how it turned out. I never ended up working on the electronics. Instead, I ended up leading an entire project of my own.</p>
          <p className="cs-p">Over the quarter, I learned by building with my hands. I assembled both of our Reachy Minis, almost eight hours each, often overnight, and repaired Reachys for other groups. Seeing a robot I had just built turn its head toward me was the first moment I felt like a maker in this class, not just an observer.</p>
          <p className="cs-p">Then I built tools: the Reachoreo web app, where two Reachys dance with you on the beat, and Emotional Reachy, the control room for our user sessions. I recruited participants and ran the sessions at the SRC. I learned that my confident ideas could be wrong. In our Nov 17 session, Reachy came across as scripted and even “mean”: it forgot what people had just said and paused too long to feel present. I had believed emotional conversation was the heart of human-robot connection. The sessions showed me that, for me, emotion lives in the body: in timing, posture and movement.</p>
        </div>
        <div>
          <FigImg src={bis("build-06-79671d95.jpg")} alt="A Reachy Mini with its head shell lowered over the electronics" cap="Building with my hands: the first time I felt like a maker in this class." ar="4/3" />
          <p className="cs-p" style={{ marginTop: 18 }}>Since the beginning of this project, the deepest change has been learning to trust myself and to take a real risk. When Victoria and I saw that our visions had diverged, I could have stayed in the safer, shared plan. Instead I chose to build a whole new project, with only days left before the Dec 2 gallery. I had already prototyped the foundations on Nov 10–11, but the full game came together in the last four days: eight levels, scoring with combos and Fever, freestyle and Follow me, song selection by genre, four places at Stanford, companion robots, and a demo room I set up myself. That taught me the power of risk-taking, and how much willpower it takes to carry a project from first idea to finished work alone.</p>
        </div>
      </div>
      <p className="cs-p">What made that possible was that I believed in the idea with my whole body and mind. I come from a family of dancers in Peru. In a past winter quarter I lost my mobility, couldn’t move in my own dorm room, and took medical leave. Reachoreo isn’t a topic I chose from outside. It’s something I lived. Dr. Catie Cuan’s PhD research in choreorobotics gave me a framework for that motivation: designing how robots move so that people enjoy being around them, and treating a robot’s limits as a choreographic constraint, not a failure. Her work made me realize that the things I love, dance and motion, could be rigorous research, not just a side passion.</p>
      <p className="cs-p">I’ve also changed in how I relate to failure. Earlier in the quarter, a broken prototype felt like a verdict on me. Now I read it as information. The early dances looked mechanical because Reachy has no legs, and the sessions felt scripted. Each failure showed me the next step: move rhythm into head tilts and antennas, replace scripted talk with real-time movement, and let the robot follow the person.</p>

      <Q n="8.2" q="Jaron Lanier said that as you approach your vision and build your work, you change, so your work changes. Was this true for you?" />
      <p className="rc-title">Completely.</p>
      <p className="cs-p">My project is almost a case study of it. Once I had changed, the old vision no longer fit me, so the work changed too:</p>
      <ol className="rc-flow" aria-label="How the vision changed">
        {LOOP.map((l, i) => <li key={l.k} style={css({ "--c": l.c })}><b>{i + 1} · {l.k}</b><span>{l.t}</span><small>{l.d}</small></li>)}
      </ol>
      <p className="cs-p">Running the user sessions showed me what I actually believe about emotional AI: it only feels real with embodiment, low latency and flexible dialogue. Lanier’s writing for our course describes the same loop. In his <i>New York Times</i> op-ed, he argues for keeping a human “in the driver’s seat” of AI, exploring possibilities with the technology so that his act of discovery “reflects a changing and growing me” rather than everyone else’s. In “Your A.I. Lover Will Change You,” he warns that technology changes the people who use it. Reachoreo is my answer to that warning: if technology is going to change us, I want it to change us toward our bodies, toward movement and toward each other.</p>
      <H>The change ran in both directions</H>
      <ul className="rc-refs">
        <li style={css({ "--c": RED })}><p>Designing for bodies unlike the one I imagined made me confront my own: the medical leave, the months without moving, and the joy of dancing again.</p></li>
        <li style={css({ "--c": YEL })}><p>Programming every robot to move only within its real joints and speeds taught me to respect limits as a source of design, not a reason to stop. I now try to see my own limits the same way.</p></li>
        <li style={css({ "--c": BLU })}><p>Directing a project alone changed how I see myself in a team. I went from wanting a passive role to understanding that I can lead, and that leading means committing fully, as Annie Dillard writes in “The Chase.”</p></li>
        <li style={css({ "--c": SKY })}><p>Following the evidence instead of my plan taught me what Jad Abumrad calls recognizing change rather than planning it. The direction was always in the work. I just had to notice it.</p></li>
      </ul>
      <blockquote className="cs-quote">
        <p>The person who started Beat in Sync wanted to support someone else’s vision from the side. The person who finished Reachoreo built a vision of his own, rooted in his family, his body and his belief in dance, and saw it through to the end.</p>
        <cite>So yes, Jaron’s statement was true for me</cite>
      </blockquote>
    </Section>
  );
}

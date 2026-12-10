import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { Loop } from "./Players";
import { BLU, Card, FigImg, H, Q, RED, SKY, YEL, bis, css, m } from "./lib";

/* 6. Collaboration & Contribution — who did what, how I grew, norms, tensions, what I'd change, evaluation. */

export function Collaboration() {
  return (
    <Section id="collaboration" n={6} label="Collaboration & contribution" title="Two committed visions instead of two half-committed ones" tone="paper">
      <Count label="Collaboration & contribution" tone="light" />

      <Q n="6.1" q="What did you personally contribute?" />
      <p className="cs-p">Victoria and I started as Beat in Sync. Victoria led the electronics: the heart-rate circuit, including the safety fix that kept the Arduino’s input between 0 and 5 V; expanding it to read two people at once; the pulse-wave visuals; the top-down room plan and mock-up; and the ring wearable concept. I led the robots, the interaction design, the user research and, after we split, the whole of Reachoreo.</p>

      <div className="rc-cards" style={css({ "--cols": 2 })}>
        <Card c={RED} n="Check-in 1 · mid-point" t="Building the robots and the first interactions">
          <ul>
            <li><b>Assembly.</b> Both of our Reachy Minis, almost eight hours each: the base, the six rods that steer the head, a head packed with electronics, the camera, speaker and microphones. I pulled all-nighters to finish in time.</li>
            <li><b>Other groups’ robots.</b> I repaired Reachys for other groups, which taught me more about how Reachy works inside than any tutorial.</li>
            <li><b>First reactions.</b> Twelve reaction clips filmed one night: head turns, tilts and antenna moves our app would later tie to speech and heartbeat.</li>
            <li><b>Conversation.</b> I started reshaping Reachy’s built-in conversation app into our own multilingual one.</li>
            <li><b>Other robots.</b> Stretch, the drones in the dance studio, and small companions I 3D-printed at the GSE Makery.</li>
            <li><b>Session scripts.</b> The first scripts and questions for our pre-performance sessions.</li>
          </ul>
        </Card>
        <Card c={YEL} n="Check-in 2" t="Reachoreo, the web app">
          <ul>
            <li><b>The web app:</b> a six-step setup wizard for the two robots; a song analyzer that finds beats and sections and builds a dance from any track; a rehearsal page that scores how in sync you are; a control room; a 3D/WebXR rehearsal room with a coach, practice loops at half speed, and AR or VR on a Quest.</li>
            <li><b>Encendido.</b> An original 76-second piece for two Reachys and a dancer, recorded from every camera, testing three ways for Reachy to respond: matching the choreography, improvising, and following the song’s mood.</li>
            <li><b>Combined pipeline.</b> Sensor data and camera tracking both drive Reachy’s motion, reactions and early “personalities.”</li>
            <li><b>The legs problem.</b> Rhythm has to live in head tilts, torso turns and antenna timing.</li>
            <li><b>The riskiest idea.</b> VR teleoperation, building on the Honda Research Institute’s open-source Reachy-and-Quest work, plus the first Unity freestyle prototype.</li>
          </ul>
        </Card>
        <Card c={BLU} n="Check-in 3" t="Emotional Reachy, user research and the split">
          <ul>
            <li><b>The control room.</b> A seven-step hardware checklist (robot, both pulse sensors, microphone, voice, range of motion, camera tracking, projector); a session wizard with fifteen personalities, movement size, voice and tone, session length and activities; a live facilitator view with the stage of the visit, the current personality, heart rate and the transcript.</li>
            <li><b>Personas and protocols.</b> The Reachy persona and behavior document, the Off-Brand Reachy persona spec, the participant interaction protocol, and a pre/post interview guide with matched 1–7 scales and a debrief.</li>
            <li><b>Sessions and data.</b> I ran and filmed our first user session at the SRC with Santiago and Dylan on Nov 17, subtitled nine moments from it, and turned the questionnaire into charts, with names and emails kept private.</li>
            <li><b>The rework.</b> I used the findings to rework the experience around setting expectations, latency, matching the user’s tone, and giving the sensor a purpose.</li>
          </ul>
        </Card>
        <Card c={SKY} n="After the split" t="Reachoreo VR, in just a few days">
          <p>I started the Unity game on Nov 10. The full game came together mostly between Nov 29 and Dec 9, across 40 commits:</p>
          <ul>
            <li><b>Levels:</b> eight levels in eight styles, each with a coach cut to the song’s beats.</li>
            <li><b>Scoring:</b> every beat rated Excellent to Miss, with combos, Fever and body calibration.</li>
            <li><b>Modes:</b> Freestyle with Reachy, free dance, and Follow me.</li>
            <li><b>Reachy reactions:</b> moods and sounds from Pollen’s emotions library, on controller buttons and tied to how you dance.</li>
            <li><b>Places:</b> four Stanford places sharing one rig. <b>Companions:</b> Stretch 3, Sprout, gitamini (which I photo-scanned) and Mirokai.</li>
            <li><b>Real robots:</b> a USB link from the headset to the real Reachy Minis.</li>
            <li><b>Interface:</b> VR menus with big buttons, a pointer ray and menu sounds; songs by genre with favorites; settings; pause with a 3-2-1 resume; results.</li>
            <li><b>Docs and tests:</b> README, architecture and contributor docs, automated project checks and a companion sync test.</li>
            <li><b>Media:</b> a simulated-player capture system that produced 23 videos and 86 screenshots, plus footage of the real Reachy Minis and a real-headset playtest.</li>
            <li><b>The room:</b> the demo space, its wiring plan, and the final presentation and this case study.</li>
          </ul>
        </Card>
      </div>

      <H shape="sq">Recruiting for languages, and what participants told us</H>
      <div className="rc-split">
        <div>
          <p className="cs-p">I recruited for languages as much as for people, for sessions on Nov 12–20.</p>
          <div className="rc-stat">
            <div style={css({ "--c": RED })}><b>37</b><span>languages on our list</span></div>
            <div style={css({ "--c": YEL })}><b>35</b><span>speakers found</span></div>
            <div style={css({ "--c": BLU })}><b>5</b><span>sign-ups for sessions</span></div>
          </div>
          <div className="rc-stat">
            <div style={css({ "--c": RED })}><b>2–3/7</b><span>“reacted to me” vs “followed a script”</span></div>
            <div style={css({ "--c": YEL })}><b>5–7/7</b><span>understood their language</span></div>
            <div style={css({ "--c": BLU })}><b>6–7/7</b><span>comfort around robots afterwards</span></div>
          </div>
          <p className="cs-p">Their words for Reachy included “grumpy” and “ignoring.”</p>
        </div>
        <FigImg src={bis("c3-recruit-form-e2cf3dd6.jpg")} alt="The recruitment form for Beat in Sync sessions, asking which languages participants speak" cap="The recruitment form. All the questionnaire charts are in 3.2." />
      </div>

      <H shape="tri">Beyond our group</H>
      <p className="cs-p">I made the first prototype of an origami crane for the Thousand Folded Wishes group and encouraged them to pursue the idea. It grew from my family’s craft: I come from a family of ceramists, origami folders and dancers. Together with repairing other groups’ Reachys, it was one of my favorite parts of the quarter: the class worked as a studio, not as separate teams.</p>

      <Q n="6.2" q="How did you personally grow over the course of this project?" />
      <div className="rc-split">
        <div>
          <p className="cs-p"><b>I learned to let evidence change my mind.</b> I came in sure that emotional conversation was the heart of human-robot connection. The Nov 17 session showed me Reachy came across as scripted and sometimes “mean,” because of latency, lost context and gestures that broke its replies. Changing course on that basis, instead of polishing the scripts, was the most important growth of the quarter.</p>
          <p className="cs-p">I learned to design for bodies unlike my imagined player, with calibration, standing or seated play, and robots that never move unexpectedly. And I followed what is closest to me: dance, my family in Peru, and the quarter I lost mobility and took medical leave. Personal motivation made the work sharper, not less rigorous.</p>
        </div>
        <div>
          <p className="cs-p"><b>I also grew as a builder under pressure.</b> I learned to:</p>
          <ul className="cs-list">
            <li>scope a whole VR game into days;</li>
            <li>design around a robot’s real limits instead of fighting them;</li>
            <li>document as I went, so the work could be shown and handed on.</li>
          </ul>
        </div>
      </div>

      <Q n="6.3" q="How well did your established norms serve you?" />
      <div className="rc-split">
        <div className="rc-cards" style={css({ "--cols": 1 })}>
          <Card c={BLU} n="Served us well" t="">
            <ul>
              <li><b>GitHub and learning from failure.</b> Every experiment, failed or not, was saved and shown in the check-ins.</li>
              <li><b>Flexibility and resilience.</b> Broken cameras and microphones, a heart circuit spiking to ±9 V, and the split itself didn’t stop us.</li>
              <li><b>“Challenge ideas, not people.”</b> It helped most when it counted: we disagreed about direction without it becoming personal.</li>
              <li><b>Asking Yalcin for help.</b> Constantly, from replacement parts to the dance-robotics survey that seeded Reachoreo.</li>
            </ul>
          </Card>
        </div>
        <div className="rc-cards" style={css({ "--cols": 1 })}>
          <Card c={RED} n="Strained" t="">
            <ul>
              <li><b>Clear deliverables.</b> These worked while our roles were separate (electronics vs. interaction) but blurred as the two halves had to merge into one room.</li>
              <li><b>Daily check-ins.</b> These became less regular as each of us went deep into our own part.</li>
              <li><b>Shared ownership.</b> This only works when people share a vision. Once our visions diverged, the honest version of shared ownership was to let each of us fully own one project.</li>
            </ul>
          </Card>
        </div>
      </div>

      <Q n="6.4" q="What disagreements or tensions arose, and how did you navigate them?" />
      <p className="cs-p">The first tension was disciplinary. Victoria comes from electrical engineering and I come from language, music and interaction design. As I wrote at the mid-point, we were “still finding our own sync”: how to join electronics with the psychology of language and music in one piece.</p>
      <p className="cs-p">The main tension came at check-in 3. For the final showcase, I wanted VR glasses that simulated Reachy’s reactions from the heartbeat data. Victoria judged that too complex for the time we had. She was being realistic about scope, and I was pulled toward movement and VR. We had already written a joint proposal, Reachy as an embodied social activity coach, that held both ideas. Instead of forcing a compromise, we agreed to split: Victoria would lead Beat in Sync and carry forward the heartbeat, the room and the emotional conversation, and I would build a separate VR dance game. Two half-committed visions would make a weaker piece than two fully committed ones. It was the riskiest decision of the quarter, with only days left, but we made it openly and kept supporting each other’s work.</p>

      <Q n="6.5" q="What would you do differently if you were starting again?" />
      <ol className="rc-refs">
        <li style={css({ "--c": RED })}><b>Test with people in week 5, not week 8.</b><p>One early session with real participants would have shown the limits of scripted emotional conversation weeks sooner.</p></li>
        <li style={css({ "--c": YEL })}><b>Prototype the riskiest pieces first.</b><p>Latency, echo and gesture timing in the speech pipeline, and access to a developer-mode Quest headset. I lost time to both, and had to record my presentation media in the simulator.</p></li>
        <li style={css({ "--c": BLU })}><b>Agree on how to decide direction, not just who builds what.</b><p>So the divergence would have surfaced as a planned decision rather than a late one.</p></li>
        <li style={css({ "--c": SKY })}><b>Recruit playtesters from the people it’s for.</b><p>People with mobility disabilities, seated players and older adults. I’d also make seated mode adapt the choreography and the robots’ cues, not just the setup.</p></li>
        <li style={css({ "--c": RED })}><b>Pace myself.</b><p>Fewer all-nighters, and more time to step back and recognize what to carry forward.</p></li>
      </ol>

      <Q n="6.6" q="How would you evaluate your team members’ work?" />
      <div className="rc-ev">
        <section className="rc-ev__vic" aria-labelledby="ev-vic">
          <div className="rc-ev__vtxt">
            <p className="rc-ev__k"><b>Teammate</b> Beat in Sync</p>
            <h3 id="ev-vic">Victoria Virgen, a generous and careful partner</h3>
            <p>Working with Victoria was a real pleasure. She was thoughtful, kind and precise, and Beat in Sync is better because of her:</p>
            <ul className="rc-ev__chips">
              <li><b>Circuit fix</b>Clamping diodes and a 2.5 V bias kept our hardware safe.</li>
              <li><b>Two-person pipeline</b>From fingertip to projection: guests saw their heartbeats as waves.</li>
              <li><b>Room design</b>Three light panels, blackout curtains and seats in the middle.</li>
              <li><b>Ring wearable</b>A direct answer to our participants’ feedback.</li>
            </ul>
            <p>Her call that VR was too ambitious for Beat in Sync was a sound scope judgment, and she went on to lead it. Our mentor, Yalcin Tur, was generous throughout, from replacement parts to the research that shaped the dance direction.</p>
          </div>
          <div className="rc-ev__vimg">
            <FigImg src={bis("c-waves-d78463ca.jpg")} alt="Victoria's pulse-wave visuals projected as waves of color" cap="Victoria’s pulse-wave visuals." ar="4/3" />
            <FigImg src={bis("c-sketch-56dcc81c.jpg")} alt="Early sketch of the Beat in Sync room" cap="An early Beat in Sync sketch." ar="4/3" />
          </div>
        </section>

        <section className="rc-ev__me" aria-labelledby="ev-me">
          <p className="rc-ev__k"><b>Self-evaluation</b> Mathias, on Reachoreo</p>
          <h3 id="ev-me">A quarter of prototypes, then a whole game in four days, alone</h3>
          <p className="rc-ev__lead">Reachoreo didn’t come from nowhere. Every prototype I built over the quarter fed it, and after the split I carried all of it into one piece for the showcase.</p>
          <ol className="rc-ev__path">
            <li style={css({ "--c": YEL })}><div className="rc-ev__m"><Loop src={m("enc-everything")} poster={m("enc-everything-poster")} fit="cover" label="Encendido: a dance for two Reachy Minis and a human, with both robots' cameras" /></div><span>Prototype 1</span><b>Encendido and the web app</b><p>A dance for two Reachys, and a tool that turns any song into robot choreography.</p></li>
            <li style={css({ "--c": RED })}><div className="rc-ev__m"><Loop src={m("er-vid")} poster={m("er-vid-poster")} fit="cover" label="The Emotional Reachy control room running a session" /></div><span>Prototype 2</span><b>Emotional Reachy</b><p>The Beat in Sync control room: personalities, voice, sensors and a hardware check.</p></li>
            <li style={css({ "--c": BLU })}><div className="rc-ev__m"><Loop src={bis("c2-vr-freestyle-e816ac1c.mp4")} poster={bis("c2-vr-freestyle-poster-671361a2.jpg")} fit="cover" label="The first Unity freestyle prototype" /></div><span>Prototype 3</span><b>The first VR freestyle</b><p>A rough Unity test of a body driving a robot’s body.</p></li>
            <li style={css({ "--c": SKY })}><div className="rc-ev__m"><Loop src={m("g18-crew")} poster={m("g18-crew-poster")} fit="cover" label="Reachoreo: the player dancing with Reachys and companion robots" /></div><span>Showcase</span><b>Reachoreo</b><p>A full VR dance game with a real Reachy, built and installed in four days.</p></li>
          </ol>
          <div className="rc-ev__grid">
            <div className="rc-ev__roles">
              <h4>Every role, one person</h4>
              <ul>{["Designer", "Developer", "Choreographer", "Researcher", "Set designer", "Technician", "Host"].map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <ul className="rc-ev__nums" aria-label="What I built for the showcase">
              <li><b>8</b>dance styles</li><li><b>4</b>ways to play</li><li><b>4</b>Stanford places</li>
              <li><b>5</b>kinds of robots</li><li><b>30</b>coach dances</li><li><b>4</b>days</li>
            </ul>
          </div>
          <div className="rc-ev__grade">
            <p className="rc-ev__gk">How I’d grade myself</p>
            <p>I’m proud of this. I designed, built, choreographed, installed and hosted Reachoreo by myself, while managing a mobility disability and medical appointments that limited how much I could work each day. The room changed two days before, the robot link was fragile, and some nights were very short, and I still pulled it off: Reachoreo was there at the showcase, and people danced. Well done, Mathias.</p>
            <p className="rc-ev__fix"><b>Next time</b> Test the robot link earlier, ask for help sooner, and pace myself.</p>
          </div>
        </section>
      </div>
    </Section>
  );
}

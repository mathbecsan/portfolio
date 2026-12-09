import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { BLU, Card, FigImg, FigLoop, H, Q, RED, SKY, YEL, css, m } from "./lib";

/* 7. Reflection & Future Directions. */

export function Reflection() {
  return (
    <Section id="reflection" n={7} label="Reflection & future directions" title="Out of the headset, into the room" tone="ink">
      <Count label="Reflection & future directions" />

      <Q n="7.1" q="By your own definition of success, did you succeed?" />
      <div className="rc-split">
        <div>
          <p className="rc-title" style={{ color: "var(--bauhaus-yellow)" }}>Yes, and further than I expected.</p>
          <p className="cs-p">My guiding question asked how a robot could respond to a person so that they feel seen and want to move. When Victoria and I split, I honestly thought my final output would be this report: a documented prototype and a description of what Reachoreo could become. Instead, I presented a complete, playable game at the final showcase, with eight levels, four ways to play, four places at Stanford, companion robots, standing and seated play, and a physical Reachy Mini moving in the room.</p>
          <p className="cs-p">Success wasn’t only the software. I showed up. I defended my project in front of artists, roboticists and visiting scholars, including Jussi Ängeslevä’s hard question about why a robot with almost no body should be a dance partner. I guided visitors through the headset, often in Spanish. I watched friends, families and grandparents dance to merengue and salsa, and I met people I never would have met otherwise. I did all of this while managing my own health. For someone who once couldn’t move in his own dorm room, standing in a room full of people dancing to a game I built is the clearest answer to my question I could have asked for.</p>
        </div>
        <FigLoop k="t2-h" alt="A playtester dancing through to the end of a song in the suite" cap="A playtester dancing to the end of the song, the day before the showcase." />
      </div>

      <Q n="7.2" q="What does the project accomplish? What does it fall short of?" />
      <div className="rc-split">
        <div>
          <H>What it accomplishes</H>
          <ul className="rc-refs">
            <li style={css({ "--c": RED })}><b>It joins three things that are usually separate</b><p>Human dance, VR and robot teleoperation. A player dances with a coach, is scored on every beat, and can lead Reachy with their own body. In Follow me, the virtual Reachys and a physical Reachy copy the player’s head and hands.</p></li>
            <li style={css({ "--c": YEL })}><b>It makes dance accessible by design</b><p>Scoring reads only the arms, so seated play is the full game, not a lesser version, with the same levels and the same score.</p></li>
            <li style={css({ "--c": BLU })}><b>It turns a solo headset into a shared event</b><p>The glass walls, the live projection and families taking turns made dancing social. The audience that responded most was the one my title named: older adults, including Dr. Cuan’s mother, who came back three times.</p></li>
            <li style={css({ "--c": SKY })}><b>It treats robots’ limits as choreography</b><p>Every robot moves only within its real joints and speeds, so what you dance with in VR is what the real robot could do.</p></li>
            <li style={css({ "--c": RED })}><b>It works as an installation, not just an app</b><p>I learned I couldn’t hold my session in the SRC dance studio, rethought the space overnight and moved it into the glass-walled suite. When the TV failed to mirror the headset, I projected the live gameplay onto the curtains. Despite everything, people danced, laughed and stayed.</p></li>
          </ul>
        </div>
        <div>
          <H shape="sq">Where it falls short</H>
          <ul className="rc-refs">
            <li style={css({ "--c": RED })}><b>The link to the physical robot isn’t reliable yet</b><p>At times the real Reachy stood still when it should have danced, especially in “Freestyle with Reachy.” For a piece about a robot responding to you, that’s the most important thing to fix.</p></li>
            <li style={css({ "--c": YEL })}><b>The display setup was fragile</b><p>The TV dropped the live view, and the projection fix darkened the room. An installation needs backups for every screen and cable.</p></li>
            <li style={css({ "--c": BLU })}><b>It hasn’t been tested with its intended players</b><p>My observations of older visitors are encouraging, but they come from one event, not a study. I haven’t yet run sessions with people with mobility disabilities, measured whether the game improves reach or dexterity, or worked with physical therapists. The accessibility is in the design, not yet in the evidence.</p></li>
            <li style={css({ "--c": SKY })}><b>Two of the three Reachys are virtual</b><p>The web app proved that two real Reachys can dance live beside a person. In the VR game only one physical Reachy moved in the room.</p></li>
            <li style={css({ "--c": RED })}><b>Reachy’s small body is still an open question</b><p>I believe its limits are a choreographic strength, but Jussi’s question deserves a deeper answer than one game can give.</p></li>
          </ul>
        </div>
      </div>

      <Q n="7.3" q="What did you learn that you couldn’t have learned any other way?" />
      <p className="cs-p">How to take a project from my laptop into a room full of people. It was the first time I had set up an artistic showcase, a gallery for my own work: I was the developer, curator, set designer, technician, host and performer at once.</p>
      <div className="rc-cards" style={css({ "--cols": 4 })}>
        <Card c={RED} t="An installation is a living system">Code that runs perfectly in Unity can fail in a room, through a TV that drops the signal, a cable, a robot link or a space that changes the day before. I learned to plan for failure, carry backups and improvise calmly while visitors are watching.</Card>
        <Card c={YEL} t="People teach you what your work is">I didn’t know how older visitors would respond until I watched grandparents trying their best to follow every move. I didn’t know dancing in a headset could bring a family together until a daughter told me how much she loved watching her dad dance.</Card>
        <Card c={BLU} t="Defending a project is part of making it">Answering Jussi’s question in person forced me to articulate why Reachy’s small body matters. I understand my own argument better because someone challenged it.</Card>
        <Card c={SKY} t="I can lead">I started this class wanting a passive role, leaning toward the electronics. I ended it having conceived, built, installed and presented a whole project rooted in my body, my culture and my beliefs.</Card>
      </div>

      <Q n="7.4" q="If you had another quarter, what would you build next?" />
      <p className="cs-p rc-lead"><b>A full live performance:</b> a choreography for people and a whole ensemble of robots. Four Reachy Minis, Stretch, Mirokai, Sprout, gitamini and, if possible, a humanoid robot, led by a human dancer or a player in VR. The game already includes these companions, each moving within its real joints. The next step is to bring them out of the headset and into the room, so the audience sees real robots dancing together, on the beat, in response to a person.</p>
      <div className="rc-grid" style={css({ "--cols": 3 })}>
        <FigImg src={m("s-18-src-dance-studio-companions-wide")} alt="The whole crew of companion robots dancing with the coach in the SRC studio" cap="The ensemble already exists in the headset…" ar="16/9" />
        <FigImg src={m("s-19-mirokai-dancing-with-the-player-src-dance-studio")} alt="Mirokai dancing with the player in the SRC studio" cap="…Mirokai, dancing with the player…" ar="16/9" />
        <FigImg src={m("s-21-sprout-dancing-with-the-player-memorial-church")} alt="Sprout dancing with the player at Memorial Church" cap="…and Sprout. Next: real robots in the room." ar="16/9" />
      </div>
      <H>Three references for that vision</H>
      <div className="rc-cards">
        <Card c={RED} t="Mirokaï and Merritt Moore">Enchanted Tools’ Mirokaï robot dancing with physicist and ballerina Merritt Moore in “Quantum Ballerina” shows that a duet between a dancer and a non-humanoid robot can feel like real partnership. <a href="https://www.youtube.com/shorts/V2uf8k1pGyY" target="_blank" rel="noreferrer">Watch ↗</a></Card>
        <Card c={YEL} t="Fauna Robotics’ Sprout">Shows how a friendly, expressive robot can join a social space. <a href="https://www.youtube.com/shorts/sgHDC5s9Py4" target="_blank" rel="noreferrer">Watch ↗</a></Card>
        <Card c={BLU} t="The Unitree G1’s dance moves">How far full-body robot dance has come, and an interesting contrast with Reachy’s small, expressive body. <a href="https://www.youtube.com/shorts/lkkNM-76Ioo" target="_blank" rel="noreferrer">Watch ↗</a></Card>
      </div>
      <H shape="sq">What Reachoreo needs to fulfill its title</H>
      <div className="rc-cards">
        <Card c={RED} n="01" t="Real robots in every mode">A robust headset-to-robot link, so physical Reachys dance live in coach levels, Freestyle and Follow me, with no frozen moments.</Card>
        <Card c={YEL} n="02" t="Testing with the people it’s for">Sessions with players with mobility disabilities and older adults, ideally with physical therapists. Measure reach, range of motion and enjoyment over several weeks, and design new levels from their feedback.</Card>
        <Card c={BLU} n="03" t="Dancing at home">Package the game so people can play in their own rooms: the heart of my argument that exercise should come to you.</Card>
        <Card c={SKY} n="04" t="More places and more culture">Places beyond Stanford and dances from more communities, including the Peruvian dances I grew up with.</Card>
        <Card c={RED} n="05" t="Beyond the headset">An adaptive dance exoskeleton that supports a person from seated to standing. A robot could literally help someone dance who otherwise couldn’t: robots should help us move more, not less.</Card>
      </div>
      <div className="rc-grid" style={css({ "--cols": 4, marginTop: 24 })}>
        <FigImg src={m("n-exo-sketch")} alt="Hand-drawn sketch titled Robotic exoskeleton for assisted dancing, showing seated dance and supported standing" cap="The first sketch: an exoskeleton for assisted dancing." />
        <FigImg src={m("n-exo-seated")} alt="Illustration: a dancer in a wheelchair with an adjustable cuff, and the same dancer standing with exoskeleton support at a barre" cap="From seated dance to supported standing." />
        <FigImg src={m("n-exo-floating")} alt="Illustration of a lightweight exoskeleton frame for the arms, torso and legs" cap="A lightweight, floating design." />
        <FigImg src={m("n-mirror-duet")} alt="Sketch of two players dancing a mirrored choreography with robots beside them and an In sync score" cap="A two-player mirror dance." />
      </div>
    </Section>
  );
}

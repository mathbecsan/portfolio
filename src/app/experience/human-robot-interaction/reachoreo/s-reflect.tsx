import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { Loop } from "./Players";
import { TensionBoard, type Med, type TGroup } from "./Boards";
import { BLU, FigImg, Q, RED, SKY, YEL, bis, css, m } from "./lib";

/* 7. Reflection & Future Directions. */

const vid = (k: string, alt: string): Med => ({ src: m(k), poster: m(`${k}-poster`), alt });
const pic = (k: string, alt: string): Med => ({ src: m(k), alt });

const LEDGER: TGroup[] = [
  { title: "What it accomplishes", short: "Accomplished", color: BLU, arrow: "→", cards: [
    { who: "Dance, VR and teleoperation, together", from: "Three fields, one game", media: vid("g13-follow", "Follow me: both Reachys copy the player’s head and hands"),
      text: "A coach to copy, scoring on every beat, and Follow me, where virtual Reachys and a physical one copy your head and hands." },
    { who: "Accessible by design", from: "Seated = standing", media: pic("s-03-notanico-merengue-first-person", "First-person view of a merengue level: the coach and two Reachys"),
      text: "Scoring reads only the arms, so seated play is the full game, with the same levels and the same score." },
    { who: "A solo headset, a shared event", from: "Families took turns", media: pic("r-room-6", "The play area in the suite, facing Reachy"),
      text: "Glass walls, a live projection and families taking turns made dancing social. Older adults kept coming back." },
    { who: "Robot limits as choreography", from: "Real joints only", media: pic("s-20-stretch-3-close-hoover-tower", "Close-up of Stretch 3 at Hoover Tower"),
      text: "Every robot moves only within its real joints and speeds, so what you dance with in VR is what the real robot could do." },
    { who: "An installation, not just an app", from: "Rebuilt overnight", media: pic("r-room-2", "A mannequin and the striped glass in the suite"),
      text: "The room moved, the TV failed, and I projected onto the curtains instead. People still danced, laughed and stayed." },
  ] },
  { title: "Where it falls short", short: "To fix", color: RED, arrow: "→", cards: [
    { who: "The robot link isn’t reliable yet", from: "Most important fix", media: vid("x-real-reachy", "A real Reachy Mini on a table next to the headset"),
      text: "At times the real Reachy stood still when it should have danced, especially in Freestyle with Reachy." },
    { who: "The display setup was fragile", from: "Backups for every screen", media: pic("r-room-5", "The live headset view on the TV in the suite"),
      text: "The TV dropped the live view, and the projection fix darkened the room." },
    { who: "Not yet tested with its intended players", from: "Design, not evidence", media: pic("i-playtest-art", "Illustration of a playtest session with Reachy"),
      text: "Encouraging moments from one event, but no sessions yet with people with mobility disabilities, no measures of reach, no physical therapists." },
    { who: "Two of the three Reachys are virtual", from: "One real Reachy", media: pic("s-03-notanico-merengue-player-and-reachys", "The player between two virtual Reachys"),
      text: "The web app proved two real Reachys can dance live with a person. In the VR game, only one physical Reachy moved." },
    { who: "Reachy’s small body is an open question", from: "Jussi’s question", media: pic("s-14-reachy-surprised", "Reachy Mini looking surprised"),
      text: "I believe its limits are a choreographic strength, but that deserves a deeper answer than one game can give." },
  ] },
];

const LEARNED = [
  { c: RED, t: "An installation is a living system", d: "A TV, a cable, a robot link or a room can fail. Plan for it, carry backups, improvise calmly.", media: vid("e-room-setup", "Animated walkthrough of setting up the suite") },
  { c: YEL, t: "People teach you what your work is", d: "Grandparents following every move. A daughter who loved watching her dad dance.", media: vid("t2-h", "A playtester dancing to the end of a song in the suite") },
  { c: BLU, t: "Defending it is part of making it", d: "Answering Jussi in person made me say why Reachy’s small body matters.", media: pic("deck-03", "Presentation slide: what is Reachoreo?") },
  { c: SKY, t: "I can lead", d: "I came in wanting a passive role, and left having led a whole project of my own.", media: { src: bis("build-06-79671d95.jpg"), alt: "A Reachy Mini I assembled, with its head shell lowered over the electronics" } as Med },
];

const ROADMAP = [
  { c: RED, t: "Real robots in every mode", d: "A sturdy headset-to-robot link: live Reachys in coach levels, Freestyle and Follow me." },
  { c: YEL, t: "Test with the people it’s for", d: "Players with mobility disabilities and older adults, with physical therapists, over several weeks." },
  { c: BLU, t: "Dancing at home", d: "Package the game for people’s own rooms: exercise should come to you." },
  { c: SKY, t: "More places, more culture", d: "Places beyond Stanford, and the Peruvian dances I grew up with." },
  { c: RED, t: "Beyond the headset", d: "An adaptive exoskeleton that supports a dancer from seated to standing." },
];

const REFS = [
  { c: RED, t: "Mirokaï × Merritt Moore", d: "“Quantum Ballerina”: a dancer and a non-humanoid robot as real partners.", href: "https://www.youtube.com/shorts/V2uf8k1pGyY" },
  { c: YEL, t: "Fauna Robotics’ Sprout", d: "A friendly, expressive robot joining a social space.", href: "https://www.youtube.com/shorts/sgHDC5s9Py4" },
  { c: BLU, t: "Unitree G1 dance", d: "How far full-body robot dance has come, against Reachy’s small body.", href: "https://www.youtube.com/shorts/lkkNM-76Ioo" },
];

export function Reflection() {
  return (
    <Section id="reflection" n={7} label="Reflection & future directions" title="Out of the headset, into the room" tone="ink">
      <Count label="Reflection & future directions" />
      <nav className="rc-jump" aria-label="Reflection, in four questions">
        <a href="#r-71"><b>7.1</b>Did I succeed?</a>
        <a href="#r-72"><b>7.2</b>Done, and to fix</a>
        <a href="#r-73"><b>7.3</b>What I learned</a>
        <a href="#r-74"><b>7.4</b>What’s next</a>
      </nav>

      <Q n="7.1" id="r-71" q="By your own definition of success, did you succeed?" />
      <div className="rc-vd">
        <div className="rc-vd__txt">
          <p className="rc-vd__yes">Yes, and further than I expected.</p>
          <p className="rc-vd__q">My question: how could a robot respond to a person so that they feel seen and want to move?</p>
          <div className="rc-vd__ba">
            <div><span>After the split, I expected</span><p>A documented prototype and this report.</p></div>
            <i aria-hidden="true">→</i>
            <div className="on"><span>At the showcase, I presented</span><p>A complete, playable game, with a real Reachy Mini moving in the room.</p></div>
          </div>
          <ul className="rc-vd__nums" aria-label="What the game had at the showcase">
            <li><b>8</b>levels</li><li><b>4</b>ways to play</li><li><b>4</b>Stanford places</li><li><b>2</b>standing or seated</li>
          </ul>
          <h4>And I showed up</h4>
          <ul className="rc-vd__did">
            <li style={css({ "--c": RED })}>Defended it to artists, roboticists and visiting scholars, including Jussi Ängeslevä’s hard question.</li>
            <li style={css({ "--c": YEL })}>Guided visitors through the headset, often in Spanish.</li>
            <li style={css({ "--c": BLU })}>Watched friends, families and grandparents dance merengue and salsa.</li>
            <li style={css({ "--c": SKY })}>Did all of it while managing my own health.</li>
          </ul>
        </div>
        <figure className="rc-vd__fig">
          <div className="rc-vd__m"><Loop src={m("t2-d")} poster={m("t2-d-poster")} fit="cover" label="A playtester dancing in the headset in the suite" /></div>
          <figcaption>I once couldn’t move around my own dorm room. A room full of people dancing to a game I built is the clearest answer I could have asked for.</figcaption>
        </figure>
      </div>

      <Q n="7.2" id="r-72" q="What does the project accomplish? What does it fall short of?" />
      <p className="rc-hint"><span aria-hidden="true">▲</span>Switch between what Reachoreo does well and what it still needs.</p>
      <TensionBoard groups={LEDGER} label="What Reachoreo accomplishes and where it falls short" />

      <Q n="7.3" id="r-73" q="What did you learn that you couldn’t have learned any other way?" />
      <p className="cs-p rc-lead">How to take a project from my laptop into a room full of people: my first gallery, where I was developer, curator, set designer, technician, host and performer at once.</p>
      <ul className="rc-lc">
        {LEARNED.map((x, n) => (
          <li key={x.t} style={css({ "--c": x.c })}>
            <div className="rc-lc__m">{x.media.poster ? <Loop src={x.media.src} poster={x.media.poster} fit="cover" label={x.media.alt} /> : <img src={x.media.src} alt={x.media.alt} loading="lazy" decoding="async" />}</div>
            <b>{String(n + 1).padStart(2, "0")}</b><h4>{x.t}</h4><p>{x.d}</p>
          </li>
        ))}
      </ul>

      <Q n="7.4" id="r-74" q="If you had another quarter, what would you build next?" />
      <div className="rc-nx">
        <div className="rc-nx__hero">
          <p className="rc-nx__k"><b>Next</b> A full live performance</p>
          <h3>Bring the ensemble out of the headset and into the room</h3>
          <p>A choreography for a human dancer, or a player in VR, and a whole ensemble of real robots: four Reachy Minis, Stretch, Mirokai, Sprout, gitamini and, if possible, a humanoid, all on the beat.</p>
        </div>
        <ol className="rc-nx__strip" aria-label="The ensemble that already exists in the game">
          <li><FigImg src={m("s-18-src-dance-studio-companions-wide")} alt="The whole crew of companion robots dancing with the coach in the SRC studio" cap="1 · The ensemble, already in the headset" ar="16/9" /></li>
          <li><FigImg src={m("s-19-mirokai-dancing-with-the-player-src-dance-studio")} alt="Mirokai dancing with the player in the SRC studio" cap="2 · Mirokai, dancing with the player" ar="16/9" /></li>
          <li><FigImg src={m("s-21-sprout-dancing-with-the-player-memorial-church")} alt="Sprout dancing with the player at Memorial Church" cap="3 · Sprout. Next: real robots in the room" ar="16/9" /></li>
        </ol>
        <div className="rc-nx__cols">
          <div>
            <h4 className="rc-nx__h">What Reachoreo needs to fulfill its title</h4>
            <ol className="rc-nx__road">
              {ROADMAP.map((x, n) => <li key={x.t} style={css({ "--c": x.c })}><b>{String(n + 1).padStart(2, "0")}</b><div><h5>{x.t}</h5><p>{x.d}</p></div></li>)}
            </ol>
          </div>
          <div>
            <h4 className="rc-nx__h">Three references for that vision</h4>
            <ul className="rc-nx__refs">
              {REFS.map((x) => (
                <li key={x.t} style={css({ "--c": x.c })}>
                  <a href={x.href} target="_blank" rel="noreferrer"><i aria-hidden="true">▶</i><span><b>{x.t}</b>{x.d}</span><em>Watch ↗<span className="rc-sr"> (opens YouTube)</span></em></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h4 className="rc-nx__h">05 · Beyond the headset, in sketches</h4>
        <ul className="rc-nx__sk">
          <li><FigImg src={m("n-exo-sketch")} alt="Hand-drawn sketch titled Robotic exoskeleton for assisted dancing, showing seated dance and supported standing" cap="The first exoskeleton sketch." ar="4/3" /></li>
          <li><FigImg src={m("n-exo-seated")} alt="Illustration: a dancer in a wheelchair with an adjustable cuff, and the same dancer standing with exoskeleton support at a barre" cap="Seated dance to supported standing." ar="4/3" /></li>
          <li><FigImg src={m("n-exo-floating")} alt="Illustration of a lightweight exoskeleton frame for the arms, torso and legs" cap="A lightweight, floating frame." ar="4/3" /></li>
          <li><FigImg src={m("n-mirror-duet")} alt="Sketch of two players dancing a mirrored choreography with robots beside them and an In sync score" cap="A two-player mirror dance." ar="4/3" /></li>
        </ul>
      </div>
    </Section>
  );
}

import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { Loop } from "./Players";
import { BLU, Q, RED, SKY, YEL, bis, css, m } from "./lib";

/* 8. Personal growth — have I changed, and was Jaron Lanier right that the work changes as you do? */

type M = { src: string; alt: string; poster?: string };
const Media = ({ x }: { x: M }) => x.poster
  ? <Loop src={x.src} poster={x.poster} fit="cover" label={x.alt} />
  : <img src={x.src} alt={x.alt} loading="lazy" decoding="async" />;

const STEPS: { c: string; k: string; t: string; d: string; media: M }[] = [
  { c: YEL, k: "Building", t: "I built with my hands", d: "I assembled both of our Reachy Minis, almost eight hours each and often overnight, and repaired Reachys for other groups. When one turned its head toward me, I felt like a maker for the first time.",
    media: { src: bis("build-06-79671d95.jpg"), alt: "A Reachy Mini with its head shell lowered over the electronics" } },
  { c: RED, k: "Tools", t: "I built tools", d: "The Reachoreo web app, where two Reachys dance with you on the beat, and Emotional Reachy, the control room for our user sessions.",
    media: { src: m("enc-everything"), poster: m("enc-everything-poster"), alt: "Encendido running in the web app with both Reachys and the dancer's camera" } },
  { c: BLU, k: "Nov 17", t: "I learned I could be wrong", d: "Reachy came across as scripted, even “mean”: it forgot what people said and paused too long. For me, emotion lives in the body: in timing, posture and movement.",
    media: { src: m("er-vid"), poster: m("er-vid-poster"), alt: "The Emotional Reachy control room during a session" } },
  { c: SKY, k: "Last 4 days", t: "I took a real risk", d: "Instead of the safer shared plan, I built a new game before the Dec 2 gallery: eight levels, combos and Fever, Freestyle and Follow me, four places, companion robots and a room I set up myself.",
    media: { src: m("g18-crew"), poster: m("g18-crew-poster"), alt: "The player dancing with the Reachys and the companion robots" } },
];

const FAILS = [
  ["Dances looked mechanical, because Reachy has no legs", "Rhythm moved into head tilts and antennas"],
  ["The sessions felt scripted", "Scripted talk became real-time movement"],
  ["The robot tried to lead", "The robot follows the person"],
];

const LOOP = [
  { c: RED, k: "Beat in Sync", t: "A robot that reads you", d: "Meet your heartbeat, talk in your language, turn emotions into light.", img: bis("c-waves-d78463ca.jpg"), alt: "Victoria's pulse-wave visuals" },
  { c: YEL, k: "Assembling", t: "A robot that moves", d: "Building the robots made me care about how they move.", img: bis("build-03-7e0c162d.jpg"), alt: "Assembling a Reachy Mini" },
  { c: BLU, k: "The web app", t: "A robot that dances", d: "I was happiest when Reachy was dancing, not talking.", img: m("enc-reachy1-poster"), alt: "A Reachy Mini dancing Encendido" },
  { c: SKY, k: "Reachoreo", t: "A robot that follows you", d: "A VR game where Reachy follows your body.", img: m("s-13-follow-me-wide"), alt: "Follow me: both Reachys copy the player" },
];

const BOTH = [
  { c: RED, t: "My body", d: "Designing for bodies unlike the one I imagined made me face my own: the medical leave, the months without moving, and the joy of dancing again." },
  { c: YEL, t: "Limits", d: "Making every robot move only within its real joints taught me to see limits as a source of design, and my own limits the same way." },
  { c: BLU, t: "Leading", d: "I went from wanting a passive role to knowing I can lead, and that leading means committing fully, as Annie Dillard writes in “The Chase.”" },
  { c: SKY, t: "Evidence", d: "Following the evidence instead of my plan is what Jad Abumrad calls recognizing change. The direction was in the work; I had to notice it." },
];

export function Growth() {
  return (
    <Section id="growth" n={8} label="Personal growth" title="From supporting someone’s vision to leading my own" tone="cream">
      <Count label="Personal growth" tone="light" />
      <nav className="rc-jump rc-jump--light" aria-label="Personal growth, in two questions">
        <a href="#g-81"><b>8.1</b>Have I changed?</a>
        <a href="#g-82"><b>8.2</b>Did the work change with me?</a>
      </nav>

      <Q n="8.1" id="g-81" q="Have you changed since the beginning of this class? Since the beginning of this project?" />
      <div className="rc-gw">
        <div className="rc-gw__ba">
          <div>
            <span>At the start</span>
            <h4>The person who supports the work</h4>
            <p>From Symbolic Systems, with a background in language, music and interaction design. In Beat in Sync I was the UX researcher: sessions, scripts and data. I even wanted a more passive role, leaning toward electronics, not yet trusting that my own idea deserved the center.</p>
          </div>
          <i aria-hidden="true">→</i>
          <div className="on">
            <span>At the end</span>
            <h4>The person who leads it</h4>
            <p>I never worked on the electronics. I conceived, built, installed and presented a whole project of my own, rooted in my body, my culture and my beliefs.</p>
          </div>
        </div>

        <h4 className="rc-gw__h">How it happened</h4>
        <ol className="rc-gw__steps">
          {STEPS.map((s, n) => (
            <li key={s.t} style={css({ "--c": s.c })}>
              <div className="rc-gw__m"><Media x={s.media} /></div>
              <p className="rc-gw__k"><b>{n + 1}</b>{s.k}</p>
              <h5>{s.t}</h5>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="rc-gw__roots">
          <img src={m("i-dance-marinera")} alt="A couple dancing marinera, a Peruvian dance" loading="lazy" decoding="async" />
          <div>
            <p className="rc-gw__rk">Why I could do it</p>
            <p className="rc-gw__big">I believed in the idea with my whole body and mind.</p>
            <p>I come from a family of dancers in Peru. In a past winter quarter I lost my mobility, couldn’t move in my own dorm room, and took medical leave. Reachoreo isn’t a topic I chose from outside; I lived it. Dr. Catie Cuan’s choreorobotics showed me that dance and motion could be rigorous research, not just a side passion.</p>
          </div>
        </div>

        <h4 className="rc-gw__h">Failure became information</h4>
        <ul className="rc-gw__fail">
          {FAILS.map(([a, b]) => <li key={a}><span>{a}</span><i aria-label="led to">→</i><b>{b}</b></li>)}
        </ul>
      </div>

      <Q n="8.2" id="g-82" q="Jaron Lanier said that as you approach your vision and build your work, you change, so your work changes. Was this true for you?" />
      <p className="rc-title">Completely. Once I changed, the old vision no longer fit me, so the work changed too.</p>
      <ol className="rc-gl" aria-label="How the vision changed">
        {LOOP.map((l, i) => (
          <li key={l.k} style={css({ "--c": l.c })}>
            <img src={l.img} alt={l.alt} loading="lazy" decoding="async" />
            <b>{i + 1} · {l.k}</b><span>{l.t}</span><small>{l.d}</small>
          </li>
        ))}
      </ol>
      <div className="rc-gq">
        <p className="rc-gq__k">Lanier, and my answer</p>
        <p>In his <i>New York Times</i> op-ed, Lanier keeps a human “in the driver’s seat,” so discovery “reflects a changing and growing me.” In “Your A.I. Lover Will Change You,” he warns that technology changes the people who use it.</p>
        <p className="rc-gq__a">If technology is going to change us, I want it to change us toward our bodies, toward movement and toward each other.</p>
      </div>
      <h4 className="rc-gw__h">The change ran in both directions</h4>
      <ul className="rc-gb">
        {BOTH.map((x) => <li key={x.t} style={css({ "--c": x.c })}><b>{x.t}</b><p>{x.d}</p></li>)}
      </ul>
      <blockquote className="cs-quote">
        <p>The person who started Beat in Sync wanted to support someone else’s vision from the side. The person who finished Reachoreo built a vision of his own, rooted in his family, his body and his belief in dance, and saw it through to the end.</p>
        <cite>So yes, Jaron’s statement was true for me</cite>
      </blockquote>
    </Section>
  );
}

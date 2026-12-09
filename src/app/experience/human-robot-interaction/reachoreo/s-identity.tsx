import Link from "next/link";
import { Section } from "@/components/CaseStudy";
import { Count } from "./Interactive";
import { BLU, FigImg, H, Q, RED, SKY, YEL, css, m } from "./lib";

/* 1. Project Identity — title, team and roles, abstract, and where the project comes from. */

const TEAM = [
  { c: RED, who: "Mathias Becerra Sanchez", role: "Sole designer and developer of Reachoreo: game design, code, choreography, user research, set design, installation and hosting. Co-creator of Beat in Sync (user experience research, robots, interaction)." },
  { c: YEL, who: "Victoria Virgen", role: "Co-creator of Beat in Sync, the project Reachoreo grew out of: electronics, heart-rate circuit, pulse visuals, room plan and ring wearable." },
  { c: BLU, who: "Yalcin Tur", role: "Mentor: replacement parts, constant help, and the dance-robotics survey that seeded the dance direction." },
  { c: SKY, who: "Stephanie Zao", role: "Motion-capture partner in the Human Motion Lab: the partner-dance demos behind the coach." },
  { c: RED, who: "Zen Yaskawa", role: "Helped me secure the Quest headset the game was built on, and playtested it." },
];

export function Identity() {
  return (
    <Section id="identity" n={1} label="Project identity" title="A dance game for the body I came back with" tone="cream">
      <Count label="Project identity" tone="light" />

      <Q n="1.1" q="Project title" />
      <p className="rc-title">Reachoreo: The Art of Gamified “Choreobotics”</p>
      <p className="cs-p rc-lead">Improving dexterity for people with mobility disabilities and encouraging physical activity in older adults through gamified VR teleoperation of Reachy Mini.</p>

      <Q n="1.2" q="Team members and roles" />
      <ul className="rc-team">
        {TEAM.map((t) => <li key={t.who} style={css({ "--c": t.c })}><b>{t.who}</b><span>{t.role}</span></li>)}
      </ul>
      <p className="rc-note">Reachoreo began inside <Link href="/experience/human-robot-interaction/beat-in-sync">Beat in Sync</Link>, a two-person project. After check-in 3 we split so each of us could commit fully: Victoria continued Beat in Sync, and I built Reachoreo alone (see 3.2 and 6).</p>

      <Q n="1.3" q="Abstract" />
      <div className="rc-abstract">
        <p>Reachoreo is a virtual reality dance game in which people dance with Reachy Mini, a small and expressive robot. Wearing a Meta Quest headset, players follow a virtual dance coach through eight levels, from merengue and samba to hip-hop and swing. They earn points for matching the coach’s arm movements on the beat, building combos and “Fever” streaks along the way. In “Follow me” mode, a real Reachy Mini on the table copies the player’s head and arm movements in real time, so the player becomes the robot’s choreographer. Players can also freestyle, or dance with other companion robots that each move only within their real physical limits. The game can be played standing or seated, and it scores the arms rather than the legs. That means people who use wheelchairs or have limited lower-body mobility can play the whole game. Inspired by Dr. Catie Cuan’s work in choreorobotics, the project treats dance as a shared language between people and machines. For people with mobility disabilities and for older adults, exercise is often repetitive, hard to get to, or not designed for their bodies. A playful game with a robot partner that responds to players’ movements in virtual reality could make physical activity feel more like play, and give players a reason to keep moving, stay in shape and recover.</p>
      </div>

      <H shape="sq">Where it comes from</H>
      <div className="rc-split">
        <div>
          <p className="cs-p">Growing up in Peru, I heard a wide range of rhythms, from Andean huayno and Afro-Peruvian festejo to bachata, cumbia and rumba from across Latin America. Each had its own way of making me want to move. When I signed up for this class, I had a simple idea: take some of the music I grew up with, put it on in the classroom, and see if I could dance to it with a humanoid robot.</p>
          <p className="cs-p">I come from a family of artists in Peru, including ceramicists, origami artists and dancers. After experiencing paralysis and losing mobility, I took medical leave from Stanford. When I think back to it, I picture the wires around me in the hospital, one appointment after another, and feeling overwhelmed by all the medications. So much of my life revolved around what my body could do and what it couldn’t. Somewhere in all of that, I realized how much I missed moving just because it felt good.</p>
          <p className="cs-p">When I returned, I kept coming back to the music and dances I grew up with. A familiar song could still make me want to move, even when I wasn’t sure what that movement would look like now. Bringing dance into the classroom was a way to give myself room to find out.</p>
          <p className="cs-p">I’d seen only a few examples of robots dancing rumba, and while looking for more, I learned that a PhD student in Stanford’s Movement Lab had taught a humanoid robot to dance rumba. Could I translate the rhythms I grew up with into a robot’s movements and share a piece of my culture? And what would it feel like to be the person making the robot dance? I imagined a VR game where a robot dance partner could pick up on the movements I was able to make and respond, so I could feel a partner follow my lead, even if all I had to offer at first was a small movement.</p>
        </div>
        <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 2 })}>
          <FigImg src={m("i-peru-kid-2")} alt="Mathias as a small child in Peru, smiling outdoors" cap="Me as a child in Peru." ar="3/4" />
          <FigImg src={m("i-peru-kid-3")} alt="Mathias as a child wearing a traditional Andean chullo and woven poncho" cap="In traditional Andean wear." ar="3/4" />
          <div style={{ gridColumn: "1 / -1" }}>
            <FigImg src={m("i-peru-flag")} alt="Mathias holding the Peruvian flag in front of Huayna Picchu" cap="Back in Peru, at Machu Picchu, with the flag." ar="4/3" />
          </div>
        </div>
      </div>
    </Section>
  );
}

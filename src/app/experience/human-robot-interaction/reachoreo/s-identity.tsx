import { Section } from "@/components/CaseStudy";
import { FigImg, H, css, m } from "./lib";

/* 1. Project Identity — the title lives in the hero; this section opens with the abstract, then where the project comes from. */

const PERU = [
  { k: "i-dance-andean", cap: "Andean dance in the highlands.", alt: "Dancers in bright layered skirts and feathered hats dancing in a plaza below snowy Andean peaks" },
  { k: "i-dance-marinera", cap: "Marinera.", alt: "A marinera dancer swirling a wide teal skirt while her partner waves a white handkerchief" },
  { k: "i-dance-afroperu", cap: "Afro-Peruvian dance, with cajón.", alt: "A couple in red and white dancing barefoot while two musicians play cajón behind them" },
];
const LATIN = [
  { k: "i-dance-bachata", cap: "Bachata.", alt: "Couples dancing bachata on a sandy beach under palm trees" },
  { k: "i-dance-merengue", cap: "Merengue.", alt: "A couple in red costumes dancing, her skirt flaring against a dark red background" },
  { k: "i-dance-rumba", cap: "Rumba.", alt: "A ballroom couple in black striking a rumba pose under a spotlight" },
  { k: "i-dance-salsa", cap: "Salsa.", alt: "A couple in a deep salsa step against a grey studio wall" },
];

export function Identity() {
  return (
    <Section id="identity" n={1} label="Project identity" title="Abstract" tone="cream">
      <div className="rc-split rc-split--abstract">
        <div className="rc-abstract">
          <p>Reachoreo is a virtual reality dance game in which people dance with Reachy Mini, a small and expressive robot. Wearing a Meta Quest headset, players follow a virtual dance coach through eight levels, from merengue and samba to hip-hop and swing. They earn points for matching the coach’s arm movements on the beat, building combos and “Fever” streaks along the way. In “Follow me” mode, a real Reachy Mini on the table copies the player’s head and arm movements in real time, so the player becomes the robot’s choreographer. Players can also freestyle, or dance with other companion robots that each move only within their real physical limits. The game can be played standing or seated, and it scores the arms rather than the legs. That means people who use wheelchairs or have limited lower-body mobility can play the whole game. Inspired by Dr. Catie Cuan’s work in choreorobotics, the project treats dance as a shared language between people and machines. For people with mobility disabilities and for older adults, exercise is often repetitive, hard to get to, or not designed for their bodies. A playful game with a robot partner that responds to players’ movements in virtual reality could make physical activity feel more like play, and give players a reason to keep moving, stay in shape and recover.</p>
        </div>
        <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 2 })}>
          <FigImg src={m("i-peru-kid-2")} alt="Mathias as a small child in Peru, smiling outdoors" cap="Me as a child in Peru." ar="3/4" />
          <FigImg src={m("i-peru-kid-3")} alt="Mathias as a child wearing a traditional Andean chullo and woven poncho" cap="In traditional Andean wear." ar="3/4" />
          <div style={{ gridColumn: "1 / -1" }}>
            <FigImg src={m("i-peru-flag")} alt="Mathias holding the Peruvian flag in front of Huayna Picchu" cap="Back in Peru, at Machu Picchu, with the flag." ar="4/3" />
          </div>
        </div>
      </div>

      <H shape="sq">Where it comes from</H>
      <div className="rc-split">
        <div>
          <p className="cs-p">Growing up in Peru, I heard a wide range of rhythms, from Andean huayno and Afro-Peruvian festejo to bachata, cumbia and rumba from across Latin America. When I signed up for this class, I had a simple idea: put on the music I grew up with and see if I could dance to it with a humanoid robot.</p>
          <p className="cs-p">I come from a family of artists in Peru: ceramicists, origami artists and dancers. After experiencing paralysis and losing mobility, I took medical leave from Stanford. I remember the hospital wires, one appointment after another, and too many medications. Somewhere in all of that, I realized how much I missed moving just because it felt good.</p>
          <p className="cs-p">When I returned, a familiar song could still make me want to move, even when I wasn’t sure what that movement would look like now. Bringing dance into the classroom gave me room to find out.</p>
          <p className="cs-p">Then I learned that a PhD student in Stanford’s Movement Lab had taught a humanoid robot to dance rumba. Could I translate my rhythms into a robot’s movements? I imagined a VR game where a robot partner picks up on whatever movements I can make and follows my lead, even if all I can offer at first is a small one.</p>
        </div>
        <div className="rc-dances">
          <p className="rc-dances__k">Peruvian dances</p>
          <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 3 })}>
            {PERU.map((d) => <FigImg key={d.k} src={m(d.k)} alt={d.alt} cap={d.cap} ar="4/3" />)}
          </div>
          <p className="rc-dances__k">From across Latin America</p>
          <div className="rc-grid rc-grid--keep2" style={css({ "--cols": 2 })}>
            {LATIN.map((d) => <FigImg key={d.k} src={m(d.k)} alt={d.alt} cap={d.cap} ar="4/3" />)}
          </div>
        </div>
      </div>
    </Section>
  );
}

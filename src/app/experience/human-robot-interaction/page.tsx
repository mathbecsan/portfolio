import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { MosaicTile } from "../filmmaking/FilmMedia";
import styles from "../filmmaking/film.module.css";
import hri from "./hri.module.css";

export const metadata: Metadata = {
  title: "Human-Robot Interaction — Mathias Becerra",
  description: "Case studies in human-robot interaction by Mathias Becerra: Connection, Reachy × Polyglot Science and Gitandem.",
};

/* Same reel layout as /experience/filmmaking: one looping tile per case study,
 * staggered left/right. Hover reveals the title; click opens the case study.
 * To add a project: put its loop + poster in /public/case-studies/<slug>/ and add an entry. */
const PROJECTS = [
  {
    slug: "connection",
    title: "Connection",
    meta: "2026 · Motion capture · Film",
    logline: "A motion-captured duet, followed from dance to data, a Claude-made film and Blender.",
    blurb: "Stephanie Zhao and I danced a short duet in motion-capture suits, about two strangers finding a shared rhythm. Then we followed the data out of the room: into TinyPilot, a particle film made with Claude, and Blender animation driven through MCP.",
    loop: "/case-studies/connection/thumb-96eb3667.mp4",
    poster: "/case-studies/connection/thumb-poster-ff467b0c.jpg",
  },
  {
    slug: "reachy-polyglot-science",
    title: "Reachy × Polyglot Science",
    meta: "2026 · Embodied AI · Multilingual STEM",
    logline: "A robot that answers in your language, on its way to rural schools in Junín, Peru.",
    blurb: "Teaching science in every language with a Reachy Mini robot. Conversations, experiments and reactions from our first user sessions, on the way to rural schools in Junín, Peru.",
    loop: "/case-studies/reachy-polyglot/hero-conversation-28a95774.mp4",
    poster: "/case-studies/reachy-polyglot/hero-conversation-poster-a90c1206.jpg",
  },
  {
    slug: "gita",
    title: "Gitandem",
    meta: "2026 · Robot following · Game design",
    logline: "Where a following robot loses you, and a pixel-art game where you lead it.",
    blurb: "Gita follows one person at walking pace. I filmed where it loses track or runs into things, turned each moment into a rule, and built a six-room maze game where you have to walk a route it can follow.",
    loop: "/case-studies/gita/thumb-27362657.mp4",
    poster: "/case-studies/gita/thumb-poster-717d5834.jpg",
  },
];

export default function HumanRobotInteractionPage() {
  return (
    <main className={styles.dark}>
      <SiteNav current="Projects" />

      <header className={`below-site-nav ${styles.reelHead}`}>
        <div className={styles.heroCrumbs}>
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "Human-Robot Interaction" }]} />
        </div>
        <div className={styles.reelHeadRow}>
          <h1 className={styles.reelTitle}>Human-Robot Interaction</h1>
          <p className={styles.reelIntro}>
            From motion-capture data to a robot in the room. Start with Connection, where we turned a dance into
            movement data, then see Reachy talk, react and teach, and Gita follow, or not.
          </p>
        </div>
      </header>

      <section className={hri.list} aria-label="Case studies">
        {PROJECTS.map((p, i) => (
          <article key={p.slug} className={`${hri.row} ${i % 2 ? hri.flip : ""}`}>
            <div className={hri.media}>
              <MosaicTile
                href={`/experience/human-robot-interaction/${p.slug}`}
                src={p.loop}
                poster={p.poster}
                title={p.title}
                label={p.logline}
                cta="View case study →"
                noun="case study"
              />
            </div>
            <div className={hri.text}>
              <span className={hri.num}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className={hri.name}><Link href={`/experience/human-robot-interaction/${p.slug}`}>{p.title}</Link></h2>
              <p className={hri.meta}>{p.meta}</p>
              <p className={hri.blurb}>{p.blurb}</p>
              <Link className={hri.go} href={`/experience/human-robot-interaction/${p.slug}`}>View case study <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

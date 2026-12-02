import type { Metadata } from "next";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { MosaicTile } from "../filmmaking/FilmMedia";
import styles from "../filmmaking/film.module.css";

export const metadata: Metadata = {
  title: "Human-Robot Interaction — Mathias Becerra",
  description: "Case studies in human-robot interaction by Mathias Becerra: Connection, Reachy × Polyglot Science and Following or Chasing? (Gita).",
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
    loop: "/case-studies/connection/hero-dance-dafb9352.mp4",
    poster: "/case-studies/connection/hero-dance-poster-56b7bd40.jpg",
  },
  {
    slug: "reachy-polyglot-science",
    title: "Reachy × Polyglot Science",
    meta: "2026 · Embodied AI · Multilingual STEM",
    logline: "A robot that answers in your language, on its way to rural schools in Junín, Peru.",
    loop: "/case-studies/reachy-polyglot/hero-conversation-28a95774.mp4",
    poster: "/case-studies/reachy-polyglot/hero-conversation-poster-a90c1206.jpg",
  },
  {
    slug: "gita",
    title: "Following or Chasing?",
    meta: "2026 · Robot following · Sound design",
    logline: "The same robot, the same shot, four soundtracks: companion, comedy or pursuit?",
    loop: "/case-studies/gita/e-night-c6770c95.mp4",
    poster: "/case-studies/gita/hero-still-81daff9c.jpg",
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
            movement data, then see Reachy talk, react and teach, and Gita follow.
          </p>
        </div>
      </header>

      <section className={styles.reel} aria-label="Case studies">
        {PROJECTS.map((p, i) => (
          <figure key={p.slug} className={i % 2 ? styles.reelRight : styles.reelLeft}>
            <MosaicTile
              href={`/experience/human-robot-interaction/${p.slug}`}
              src={p.loop}
              poster={p.poster}
              title={p.title}
              label={p.logline}
              cta="View case study →"
              noun="case study"
            />
            <figcaption className={styles.reelCap}>
              <span className={styles.reelNum}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.reelName}>{p.title}</span>
              <span className={styles.reelMeta}>{p.meta}</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}

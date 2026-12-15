import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import type { CSSProperties } from "react";
import { LoopVideo } from "../filmmaking/FilmMedia";
import styles from "../filmmaking/film.module.css";
import hri from "./hri.module.css";
import { otherFields, projectsIn } from "@/data/projects";

export const metadata: Metadata = {
  title: "Human-Robot Interaction — Mathias Becerra",
  description: "Case studies in human-robot interaction by Mathias Becerra: Connection, Human-Centered Robotics (Reachy Mini × Polyglot Science), Gitandem, Beat in Sync, Reachoreo and Bit by Bit.",
};

/* One row per case study: a 16:9 looping tile and a short paragraph, alternating sides. Every tile is the same width,
 * and hovering or focusing anywhere on a row lifts its tile in the project's accent colour.
 * Projects come from src/data/projects.ts: anything tagged "human-robot-interaction" shows here. */
const FIELD = "human-robot-interaction";
const ROWS = projectsIn(FIELD);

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
            movement data, then see Reachy talk, react and teach, Gita follow, or not, a heartbeat turn a room into light in Beat in Sync, and design a marker a robot can read in Bit by Bit.
          </p>
        </div>
      </header>

      <section className={hri.list} aria-label="Case studies">
        {ROWS.map((p, i) => (
          <article key={p.slug} className={`${hri.row} ${i % 2 ? hri.flip : ""}`} style={{ "--accent": p.accent } as CSSProperties}>
            <Link href={p.href} className={hri.tile} tabIndex={-1} aria-hidden="true">
              {p.video
                ? <LoopVideo src={p.video} poster={p.image} alt="" />
                : <img className={styles.loop} src={p.image} alt="" loading="lazy" decoding="async" />}
              <span className={hri.chip}>View case study →</span>
            </Link>
            <div className={hri.text}>
              <span className={hri.num}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className={hri.name}><Link href={p.href}>{p.title}</Link></h2>
              <p className={hri.meta}>{p.meta}</p>
              {otherFields(p, FIELD).length > 0 && (
                <p className={hri.also}>
                  <span>Also in</span>
                  {otherFields(p, FIELD).map((f) => <Link key={f.slug} href={f.href} className={hri.tag}>{f.name}</Link>)}
                </p>
              )}
              <p className={hri.blurb}>{p.blurb}</p>
              <Link className={hri.go} href={p.href}>View case study <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

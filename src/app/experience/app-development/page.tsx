import type { Metadata } from "next";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import type { CSSProperties } from "react";
import { LoopVideo } from "../filmmaking/FilmMedia";
import styles from "../filmmaking/film.module.css";
import hri from "../human-robot-interaction/hri.module.css";
import { otherFields, projectsIn } from "@/data/projects";

export const metadata: Metadata = {
  title: "App Development — Mathias Becerra",
  description: "Case studies in app development by Mathias Becerra, starting with Speak.io, an AI language-learning app.",
};

/* Same layout as the Human-Robot Interaction index: one row per case study, alternating sides.
 * Projects come from src/data/projects.ts: anything tagged "app-development" shows here. */
const FIELD = "app-development";
const ROWS = projectsIn(FIELD);

export default function AppDevelopmentPage() {
  return (
    <main className={styles.dark}>
      <SiteNav current="Projects" />

      <header className={`below-site-nav ${styles.reelHead}`}>
        <div className={styles.heroCrumbs}>
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "App Development" }]} />
        </div>
        <div className={styles.reelHeadRow}>
          <h1 className={styles.reelTitle}>App Development</h1>
          <p className={styles.reelIntro}>
            Mobile and web apps, taken from research to a build people use. Start with Speak.io, an AI language-learning
            app we tested with 62 learners over 14 days, from the first interviews to the numbers.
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

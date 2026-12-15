import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { FILMS } from "./films";
import { LoopVideo } from "./FilmMedia";
import styles from "./film.module.css";
import rows from "../human-robot-interaction/hri.module.css";

export const metadata: Metadata = {
  title: "Filmmaking — Mathias Becerra",
  description: "Short films by Mathias Becerra: Overthinking and Playback, made in Stanford's Arts Intensive Program, each with a case study from the shot list to the final cut.",
};

/* One row per film, same layout as the Human-Robot Interaction index: a 16:9 looping tile and a short
 * paragraph, alternating sides. Hovering or focusing anywhere on a row lifts its tile in the film's accent.
 * Films come from films.ts. */
export default function FilmmakingPage() {
  return (
    <main className={styles.dark}>
      <SiteNav current="Projects" />

      <header className={`below-site-nav ${styles.reelHead}`}>
        <div className={styles.heroCrumbs}>
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "Filmmaking" }]} />
        </div>
        <div className={styles.reelHeadRow}>
          <h1 className={styles.reelTitle}>Filmmaking</h1>
          <p className={styles.reelIntro}>
            Two short films from Stanford&rsquo;s 2026 Arts Intensive in narrative filmmaking. Each case study follows
            the work from the shot list to the final cut in DaVinci Resolve, with the stills, the set and the takes
            that didn&rsquo;t make it.
          </p>
        </div>
      </header>

      <section className={rows.list} aria-label="Films">
        {FILMS.map((f, i) => {
          const href = `/experience/filmmaking/${f.slug}`;
          return (
            <article key={f.slug} className={`${rows.row} ${i % 2 ? rows.flip : ""}`} style={{ "--accent": f.accent } as CSSProperties}>
              <Link href={href} className={rows.tile} tabIndex={-1} aria-hidden="true">
                <LoopVideo src={f.loop} poster={f.poster} alt="" />
                <span className={rows.chip}>View case study →</span>
              </Link>
              <div className={rows.text}>
                <span className={rows.num}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className={rows.name}><Link href={href}>{f.title}</Link></h2>
                <p className={rows.meta}>{f.year} · Short film · {f.runtime}</p>
                <p className={rows.also}>
                  <span>My role</span>
                  {f.role.map((r) => <span key={r} className={styles.roleTag}>{r}</span>)}
                </p>
                <p className={rows.blurb}>{f.blurb}</p>
                <Link className={rows.go} href={href}>View case study <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

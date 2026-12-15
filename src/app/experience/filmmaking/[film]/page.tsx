import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section, SectionNav, YouTubeFacade } from "@/components/CaseStudy";
import { FILMS, getFilm } from "../films";
import { Outtakes, StillsGallery } from "../FilmMedia";
import { CutTimelines, SceneMap, ScoreWaves, ShotList, TitleDesign } from "../EditViz";
import styles from "../film.module.css";

/* Film case study. Both films share one structure, so they read as a pair:
 * hero (film + facts) → 01 Overview → 02 Approach → 03 In the edit → 04 Stills → 05 Behind the scenes → 06 Credits.
 * Content comes from films.ts; the film-specific "In the edit" visuals come from EditViz.tsx. */

export const dynamicParams = false;

export function generateStaticParams() {
  return FILMS.map((f) => ({ film: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ film: string }> }): Promise<Metadata> {
  const f = getFilm((await params).film);
  return f ? { title: `${f.title} (${f.year}) — Mathias Becerra`, description: f.logline } : {};
}

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "approach", label: "Approach" },
  { id: "edit", label: "In the edit" },
  { id: "stills", label: "Stills" },
  { id: "bts", label: "Behind the scenes" },
  { id: "credits", label: "Credits" },
];
const STAT_COLORS = ["var(--bauhaus-red)", "var(--bauhaus-yellow)", "var(--bauhaus-blue)"];

export default async function FilmPage({ params }: { params: Promise<{ film: string }> }) {
  const { film } = await params;
  const f = getFilm(film);
  if (!f) notFound();
  const i = FILMS.indexOf(f);
  const next = FILMS[(i + 1) % FILMS.length];

  return (
    <main className="cs" style={{ "--accent": f.accent } as CSSProperties}>
      <CaseStudyStyles />
      <SiteNav current="Projects" />

      {/* ── Hero: the film and the facts ── */}
      <header className="cs-hero">
        <div className="cs-hero__inner">
          <div className={styles.heroCrumbs}>
            <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: "Filmmaking", href: "/experience/filmmaking" }, { label: f.title }]} />
          </div>
          <p className={`cs-hero__eyebrow ${styles.heroEyebrow}`}>Short film {String(i + 1).padStart(2, "0")} · {f.year} · Stanford Arts Intensive</p>
          <h1>{f.title}</h1>
          <p className="cs-lede">{f.logline}</p>
          <dl className="cs-meta">
            <div><dt>My role</dt><dd>{f.role.join(", ")}</dd></div>
            <div><dt>Made with</dt><dd>{f.team}</dd></div>
            <div><dt>Format</dt><dd>{f.format}</dd></div>
            <div><dt>Runtime</dt><dd>{f.runtime}</dd></div>
          </dl>
          <div className="cs-hero__media">
            <YouTubeFacade id={f.youtubeId} title={`${f.title} (full film, ${f.runtime})`} poster={f.poster} />
          </div>
          <div className="cs-stats">
            {f.stats.map((s, k) => (
              <div key={s.label} className="cs-stat" style={{ "--c": STAT_COLORS[k] } as CSSProperties}><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      {/* ── 01 Overview: synopsis + project details ── */}
      <Section id="overview" n={1} label="Overview" title="The story">
        <div className={styles.twoCol}>
          <p className={styles.synopsis}>{f.synopsis}</p>
          <dl className={styles.details}>
            {f.details.map((d) => (
              <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ── 02 Approach: three decisions, plus (Playback) the shot list next to the frames it became ── */}
      <Section id="approach" n={2} label="Approach" title="Three decisions that shaped it" tone="cream">
        <ol className={styles.approach}>
          {f.approach.map((a, k) => (
            <li key={a.title} className="cs-card" style={{ "--c": STAT_COLORS[k] } as CSSProperties}>
              <span className={styles.approachNum}>{String(k + 1).padStart(2, "0")}</span>
              <h3 className={styles.h3}>{a.title}</h3>
              <p className="cs-p">{a.body}</p>
            </li>
          ))}
        </ol>
        {f.shotList && (
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>From the shot list to the screen</h3>
            <p className="cs-p">
              Before the shoot we wrote a shot list under a working title, &ldquo;Title (tbd)&rdquo;. A few of its rows,
              next to the frames they became in the final cut:
            </p>
            <ShotList shots={f.shotList} />
          </div>
        )}
      </Section>

      {/* ── 03 In the edit: film-specific DaVinci Resolve work ── */}
      <Section id="edit" n={3} label="In the edit" title={f.slug === "overthinking" ? "Four cuts in DaVinci Resolve" : "How the four minutes are built"} tone="ink">
        {f.slug === "overthinking" ? (
          <>
            <p className="cs-p">
              I edited Overthinking in DaVinci Resolve, and the project still holds every version of the timeline.
              Here are all four, redrawn to one time scale: each block is a shot. The film came down from a 4:14
              assembly to 2:54 of picture, and the two clips that keep coming back are what make the elevator loop.
            </p>
            <CutTimelines />
            <div className={styles.block}>
              <h3 className={styles.blockTitleInk}>The score, in four passes</h3>
              <p className="cs-p">
                The music is built from two licensed tracks, &ldquo;Slow Life&rdquo; by Benjamin Lazzarus and &ldquo;Dawn of
                Change&rdquo; by Roman Senyk, laid under the cut in Resolve and exported four times. The first two match the
                picture; the last two grow to carry the credits. Each bar is one second of loudness.
              </p>
              <ScoreWaves />
            </div>
          </>
        ) : (
          <>
            <p className="cs-p">
              Playback was finished in DaVinci Resolve: edit, grade, sound mix and the title card. Its four minutes
              move through six parts, from the too-clean world of the ad to the most human footage we could find.
            </p>
            {f.scenes && <SceneMap scenes={f.scenes} />}
            <div className={styles.block}>
              <TitleDesign src="/films/playback/title.mp4" poster="/films/playback/title-poster.jpg" />
            </div>
          </>
        )}
      </Section>

      {/* ── 04 Stills ── */}
      <Section id="stills" n={4} label="Stills" title="Frames from the film">
        <StillsGallery stills={f.stills} />
      </Section>

      {/* ── 05 Behind the scenes: the set, then the cutting-room floor ── */}
      <Section id="bts" n={5} label="Behind the scenes" title="On set and off the cut" tone="cream">
        {f.bts.length === 1 ? (
          <div className={styles.btsFeature}>
            <figure className={styles.btsPhoto}>
              <img src={f.bts[0].src} alt={f.bts[0].caption} loading="lazy" decoding="async" />
              <figcaption>{f.bts[0].caption}</figcaption>
            </figure>
            <p className={styles.featureText}>{f.btsNote}</p>
          </div>
        ) : (
          <>
            <p className="cs-p">{f.btsNote}</p>
            <ul className={styles.btsRow}>
              {f.bts.map((b) => (
                <li key={b.src} style={{ "--ar": b.src.endsWith("bts-4.jpg") ? 4 / 3 : 3 / 4 } as CSSProperties}>
                  <figure>
                    <img src={b.src} alt={b.caption} loading="lazy" decoding="async" />
                    <figcaption>{b.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </>
        )}
        {f.outtakes.length === 1 ? (
          <div className={`${styles.block} ${styles.btsFeature}`}>
            <Outtakes clips={f.outtakes} />
            <div>
              <h3 className={styles.blockTitle}>From the cutting-room floor</h3>
              <p className={styles.featureText}>One take that went sideways and stayed out of the film. Hover to preview, click to watch it with sound.</p>
            </div>
          </div>
        ) : (
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>From the cutting-room floor</h3>
            <p className="cs-p">Bloopers and takes we left out. Hover to preview, click to watch with sound.</p>
            <Outtakes clips={f.outtakes} />
          </div>
        )}
      </Section>

      {/* ── 06 Credits + next film ── */}
      <Section id="credits" n={6} label="Credits" title="Credits" tone="ink">
        <div className="cs-credits">
          {f.credits.map((c) => (
            <div key={c.role}><h3>{c.role}</h3><p>{c.names.join(", ")}</p></div>
          ))}
        </div>
        {f.dedication && <p className={styles.dedication}>{f.dedication}</p>}
        <div className="cs-next">
          {next.slug !== f.slug && (
            <Link href={`/experience/filmmaking/${next.slug}`} className="cs-btn cs-btn--solid">Next film: {next.title} <span aria-hidden="true">→</span></Link>
          )}
          <Link href="/experience/filmmaking" className="cs-btn">All films</Link>
          <a href={`https://www.youtube.com/watch?v=${f.youtubeId}`} className="cs-btn" target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
        </div>
      </Section>
    </main>
  );
}

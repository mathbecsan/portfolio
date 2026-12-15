import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Section } from "@/components/CaseStudy";
import MediaLabWorks from "./MediaLabWorks";

/* A curated portfolio for MIT Media Lab faculty: who I am, how to read the work, six projects
 * with role / built / studied / outcome and why each matters to Personal Robots (PR) or the
 * Center for Constructive Communication (CCC), my community and communication work, and
 * publications & talks. Every fact here also appears on the project pages it links to. */

export const metadata: Metadata = {
  title: "Portfolio for the MIT Media Lab — Mathias Becerra",
  description:
    "Embodied and conversational AI for learning, built with the communities who use it: a curated selection for MIT Media Lab's Personal Robots group and Center for Constructive Communication.",
};

const COMMUNITY = [
  {
    title: "A periodic table in Southern Quechua",
    what: "Focus groups with Quechua speakers and educators produced 200+ scientific terms and a periodic table of the elements in Southern Quechua, presented at Perú con Ciencia.",
    why: "Co-design and shared sensemaking with a language community.",
    href: "https://es.ird.fr/peru-con-ciencia", c: "var(--bauhaus-red)",
  },
  {
    title: "Mapping Quechua organizations",
    what: "For The Quechua Alliance, a database of 1,000+ Quechua organizations across 10+ dialect communities, so translators, digital initiatives and networks can find each other.",
    why: "Mapping a community's conversation network.",
    href: "https://thequechua.org/", c: "var(--bauhaus-yellow)",
  },
  {
    title: "Polyglot Science",
    what: "A youth-led nonprofit I founded in 2022. With the Municipality of Lima, 12 volunteers ran free multilingual STEM programs for 167 students across 18 countries in 8 languages.",
    why: "Field programs with a city partner, from prototype to practice.",
    href: "/about", c: "var(--bauhaus-blue)",
  },
  {
    title: "Quechuactivism in social media",
    what: "A co-authored study of digital content and Indigenous-language awareness, and how Quechua speakers use social media to keep their language visible.",
    why: "Media understanding: how Indigenous-language content travels online.",
    href: "https://scholar.google.com/citations?user=bP9qBVUAAAAJ&hl=en", c: "#F472B6",
  },
];

const PUBS = [
  { year: "2023", kind: "Paper", text: <>A. Mendoza-Mori and M. Becerra Sanchez. <em>Quechuactivism in social media: Digital content and Indigenous language awareness.</em> Indigenous Voices.</>, href: "https://scholar.google.com/citations?user=bP9qBVUAAAAJ&hl=en" },
  { year: "2025", kind: "Talk", text: <><em>Quechua and Community-Led Transcreation.</em> Session host, Unicode Technology Workshop.</>, href: "https://www.unicode.org/events/utw/2025/speakers/mathias-becerra-sanchez/" },
  { year: "2026", kind: "Award", text: <>Best Generative Research Award and Best Project in Class (CS377U, Understanding Users), judged by an industry panel.</>, href: "/experience/app-development/speakio" },
  { year: "2026", kind: "Grant", text: <>Learning Futures grant, Stanford Accelerator for Learning, for Speak.io.</>, href: "/experience/app-development/speakio" },
  { year: "", kind: "Talk", text: <>The periodic table of the elements in Southern Quechua, Perú con Ciencia.</>, href: "https://es.ird.fr/peru-con-ciencia" },
  { year: "", kind: "Talk", text: <>Polyglot Science, presented as part of a TEDxBarriosAltos project.</>, href: "https://youtu.be/ejLeOqRVCW0" },
];

const LINKS = [
  { label: "Email", href: "mailto:mathbecsan@gmail.com" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=bP9qBVUAAAAJ&hl=en" },
  { label: "GitHub", href: "https://github.com/mathbecsan" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mathiasbecerrasanchez" },
  { label: "My story", href: "/about" },
  { label: "All projects", href: "/projects" },
];

const ext = (href: string) => href.startsWith("http") || href.startsWith("mailto:");

export default function MediaLabPage() {
  return (
    <main className="cs ml">
      <CaseStudyStyles />
      <style>{ML_CSS}</style>
      <SiteNav />

      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "MIT Media Lab" }]} />
          <p className="cs-hero__eyebrow">Portfolio for the MIT Media Lab · Personal Robots · Center for Constructive Communication</p>
          <h1>Robots, language and learning, built with communities</h1>
          <p className="cs-lede">
            I&apos;m Mathias Becerra Sanchez, a senior in Symbolic Systems (HCI) at Stanford, from Lambayeque, Peru, and a
            first-generation student who grew up among Quechua-speaking family. I build embodied and conversational AI for
            learning with the people who will use it: a robot that teaches science in a child&apos;s own language, games that
            make movement accessible, and tools co-designed with Indigenous-language speakers.
          </p>
          <div className="ml-groups">
            <div style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
              <b>Personal Robots</b>
              <p>Embodied conversational agents, social robots, user studies, K-12 AI literacy, aging and wellbeing.</p>
            </div>
            <div style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
              <b>Constructive Communication</b>
              <p>Community co-design, field deployments with partners, language networks and media understanding.</p>
            </div>
          </div>
        </div>
      </header>

      <Section id="read" n={1} label="How to read this" title="Six projects, four facts each, and why they matter to you" tone="cream">
        <ul className="ml-read">
          <li><b>My role</b> says what I did; teammates are credited on each project page.</li>
          <li><b>Built · Studied · Outcome</b> separate the system, how we tested it with people, and what came out.</li>
          <li><b className="ml-tag" style={{ "--g": "var(--bauhaus-red)" } as CSSProperties}>PR</b> and <b className="ml-tag" style={{ "--g": "var(--bauhaus-blue)" } as CSSProperties}>CCC</b> notes say why a project matters to each group. Use the filter to see only one.</li>
          <li>Every title opens the full case study, with the real session footage, transcripts and findings.</li>
        </ul>
      </Section>

      <Section id="work" n={2} label="Selected work" title="What I've built and studied">
        <MediaLabWorks />
      </Section>

      <Section id="community" n={3} label="Community & communication" title="Work with language communities" tone="cream">
        <p className="cs-p">
          Before robots, my work was with people: Quechua speakers, teachers, students and organizers. These projects are
          the closest to the Center for Constructive Communication&apos;s questions of listening, sensemaking and community
          engagement.
        </p>
        <ul className="ml-comm">
          {COMMUNITY.map((c) => (
            <li key={c.title} style={{ "--c": c.c } as CSSProperties}>
              <h3>
                {ext(c.href)
                  ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.title} <span aria-hidden="true">↗</span></a>
                  : <Link href={c.href}>{c.title} <span aria-hidden="true">→</span></Link>}
              </h3>
              <p>{c.what}</p>
              <p className="ml-comm__why"><b className="ml-tag" style={{ "--g": "var(--bauhaus-blue)" } as CSSProperties}>CCC</b>{c.why}</p>
            </li>
          ))}
        </ul>
        <p className="cs-p ml-also">
          I also serve as an ad hoc member of{" "}
          <a href="https://unesdoc.unesco.org/ark:/48223/pf0000389644" target="_blank" rel="noopener noreferrer">UNESCO&apos;s IDIL 2022–2032 Global Task Force</a>{" "}
          on Indigenous languages.
        </p>
      </Section>

      <Section id="pubs" n={4} label="Publications & talks" title="Writing, talks and recognition">
        <ol className="ml-pubs">
          {PUBS.map((p, i) => (
            <li key={i}>
              <span className="ml-pubs__year">{p.year || "—"}</span>
              <span className="ml-pubs__kind">{p.kind}</span>
              <p>
                {p.text}{" "}
                {ext(p.href)
                  ? <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label="Source">↗</a>
                  : <Link href={p.href} aria-label="Project">→</Link>}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="cs-sec cs-sec--ink" aria-label="Contact">
        <div className="cs-sec__inner ml-end">
          <h2>Thank you for reading.</h2>
          <ul>
            {LINKS.map((l) => (
              <li key={l.label}>
                {ext(l.href)
                  ? <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a>
                  : <Link href={l.href}>{l.label} <span aria-hidden="true">→</span></Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

const ML_CSS = `
  .ml .cs-hero h1 { font-size: clamp(44px, 7vw, 104px); max-width: 14ch; }
  .ml-groups { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: clamp(24px, 3vw, 36px); max-width: 860px; }
  .ml-groups > div { border: 2px solid currentColor; border-left: 8px solid var(--c); padding: 14px 18px; }
  .ml-groups b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2.2vw, 28px); letter-spacing: 0.03em; text-transform: uppercase; }
  .ml-groups p { margin: 4px 0 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; opacity: 0.85; }
  @media (max-width: 680px) { .ml-groups { grid-template-columns: 1fr; } }

  .ml-tag { display: inline-block; min-width: 38px; padding: 2px 7px; margin-right: 10px; background: var(--g); color: #fff; text-align: center;
    font-family: var(--font-geist-mono), monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; vertical-align: 2px; }
  .ml-read { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 28px; }
  .ml-read li { font-family: var(--font-body); font-size: 16.5px; line-height: 1.55; padding: 12px 0; border-top: 2px solid var(--ink); }
  @media (max-width: 680px) { .ml-read { grid-template-columns: 1fr; } }

  /* works */
  .mlw__filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: clamp(22px, 3vw, 34px); }
  .mlw__filters button { font-family: var(--font-body); font-weight: 800; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; padding: 10px 16px;
    border: 2px solid var(--ink); background: transparent; color: var(--ink); cursor: pointer; transition: background 0.25s, color 0.25s, transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s; }
  .mlw__filters button:hover { transform: translate(-2px, -2px); box-shadow: 3px 3px 0 var(--ink); }
  .mlw__filters button[aria-pressed="true"] { background: var(--c); border-color: var(--c); color: #fff; }
  .mlw__filters button:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 2px; }

  .mlw__list { list-style: none; padding: 0; margin: 0; display: grid; gap: clamp(26px, 3.6vw, 44px); }
  .mlw__card { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(18px, 3vw, 40px); align-items: start;
    padding-top: clamp(22px, 3vw, 34px); border-top: 2px solid var(--ink);
    opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1), filter 0.4s; }
  .mlw__card[data-in] { opacity: 1; transform: none; }
  .mlw__card[data-in][data-dim] { opacity: 0.28; filter: grayscale(1); }
  .mlw__media { position: relative; display: block; aspect-ratio: 16 / 10; overflow: hidden; border: 3px solid var(--ink); border-radius: 12px; background: var(--ink);
    box-shadow: 7px 7px 0 var(--c); transition: transform 0.45s cubic-bezier(.22,1,.36,1), box-shadow 0.45s cubic-bezier(.22,1,.36,1); }
  .mlw__card:hover .mlw__media { transform: translate(-4px, -4px) rotate(-1deg); box-shadow: 12px 12px 0 var(--c); }
  .mlw__media img, .mlw__media video { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.2s cubic-bezier(.22,1,.36,1); }
  .mlw__card:hover .mlw__media img, .mlw__card:hover .mlw__media video { transform: scale(1.05); }
  .mlw__num { position: absolute; top: 10px; left: 10px; padding: 4px 8px; background: var(--ink); color: var(--cream); font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.12em; }
  .mlw__meta { margin: 0 0 6px; font-family: var(--font-geist-mono), monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.65; }
  .mlw__body h3 { margin: 0 0 14px; font-family: var(--font-display); font-weight: 400; font-size: clamp(32px, 3.4vw, 48px); line-height: 0.95; text-transform: uppercase; letter-spacing: 0.02em; }
  .mlw__body h3 a { color: var(--ink); text-decoration: none; background: linear-gradient(var(--c), var(--c)) 0 100% / 0 6px no-repeat; transition: background-size 0.35s; }
  .mlw__body h3 a:hover, .mlw__card:hover .mlw__body h3 a { background-size: 100% 6px; }
  .mlw__body h3 span { display: inline-block; transition: transform 0.3s; }
  .mlw__card:hover .mlw__body h3 span { transform: translateX(6px); }
  .mlw__facts { margin: 0; display: grid; gap: 10px; }
  .mlw__facts div { display: grid; grid-template-columns: 86px 1fr; gap: 12px; }
  .mlw__facts dt { font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; padding-top: 3px; opacity: 0.6; }
  .mlw__facts dd { margin: 0; font-family: var(--font-body); font-size: 15.5px; line-height: 1.55; color: var(--charcoal); }
  .mlw__why { display: grid; gap: 8px; margin-top: 16px; }
  .mlw__why p { margin: 0; padding: 10px 12px; border: 2px solid var(--ink); font-family: var(--font-body); font-size: 15px; font-weight: 600; line-height: 1.45;
    background: transparent; transition: background 0.35s, transform 0.35s cubic-bezier(.22,1,.36,1); }
  .mlw__why p b { display: inline-block; min-width: 38px; padding: 2px 7px; margin-right: 10px; background: var(--g); color: #fff; text-align: center;
    font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.1em; vertical-align: 1px; }
  .mlw__why p[data-hl] { background: #FFFDF7; transform: translateX(6px); box-shadow: -6px 0 0 var(--g); }
  @media (max-width: 760px) {
    .mlw__card { grid-template-columns: 1fr; }
    .mlw__facts div { grid-template-columns: 1fr; gap: 2px; }
  }

  /* community */
  .ml-comm { list-style: none; padding: 0; margin: clamp(20px, 3vw, 32px) 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ml-comm li { border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #FFFDF7; padding: 18px 20px; transition: transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s; }
  .ml-comm li:hover { transform: translate(-3px, -3px); box-shadow: 6px 6px 0 var(--ink); }
  .ml-comm h3 { margin: 0 0 8px; font-family: var(--font-body); font-size: 18px; font-weight: 800; }
  .ml-comm h3 a { color: var(--ink); text-decoration: none; }
  .ml-comm h3 a:hover { text-decoration: underline; text-decoration-thickness: 3px; text-decoration-color: var(--c); }
  .ml-comm p { margin: 0; font-family: var(--font-body); font-size: 15.5px; line-height: 1.55; color: var(--charcoal); }
  .ml-comm .ml-comm__why { margin-top: 12px; font-weight: 600; }
  .ml-also a { color: var(--ink); font-weight: 700; }
  @media (max-width: 760px) { .ml-comm { grid-template-columns: 1fr; } }

  /* publications */
  .ml-pubs { list-style: none; padding: 0; margin: 0; border-top: 2px solid var(--ink); }
  .ml-pubs li { display: grid; grid-template-columns: 70px 80px 1fr; gap: 14px; align-items: baseline; padding: 14px 0; border-bottom: 1px solid rgba(13,13,13,0.25); }
  .ml-pubs__year { font-family: var(--font-display); font-size: 26px; line-height: 1; }
  .ml-pubs__kind { font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.65; }
  .ml-pubs p { margin: 0; font-family: var(--font-body); font-size: 16px; line-height: 1.55; color: var(--charcoal); }
  .ml-pubs p a { color: var(--bauhaus-red); font-weight: 800; text-decoration: none; }
  @media (max-width: 600px) { .ml-pubs li { grid-template-columns: 56px 1fr; } .ml-pubs__kind { grid-column: 2; } .ml-pubs p { grid-column: 1 / -1; } }

  /* end */
  .ml-end h2 { margin: 0 0 18px; font-family: var(--font-display); font-weight: 400; font-size: clamp(36px, 5vw, 64px); text-transform: uppercase; }
  .ml-end ul { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 10px; }
  .ml-end a { display: inline-block; padding: 10px 16px; border: 2px solid var(--cream); color: var(--cream); text-decoration: none; font-family: var(--font-body); font-weight: 800; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase;
    transition: background 0.25s, color 0.25s, transform 0.3s cubic-bezier(.22,1,.36,1); }
  .ml-end a:hover { background: var(--bauhaus-yellow); border-color: var(--bauhaus-yellow); color: var(--ink); transform: translateY(-3px); }

  @media (prefers-reduced-motion: reduce) {
    .mlw__card { opacity: 1; transform: none; transition: none; }
    .mlw__media, .mlw__media img, .mlw__media video, .mlw__why p, .ml-comm li, .ml-end a, .mlw__filters button { transition: none; }
  }
`;

import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import BauhausScrollOrnament from "@/components/BauhausScrollOrnament";
import SiteNav from "@/components/SiteNav";
import { LoopVideo } from "../experience/filmmaking/FilmMedia";
import PortraitMorph from "./PortraitMorph";
import Postcards from "./Postcards";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "About — Mathias Becerra",
  description:
    "From Lambayeque, Cusco and Tacna to Stanford: Mathias Becerra Sanchez on multilingual education, Quechua, and human-centered AI.",
};

/* External link with the site's underline sweep. */
function A({ href, children }: { href: string; children: ReactNode }) {
  return <a className={s.link} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

const HELLO = "HOLA, I'M MATHIAS";

const STATS = [
  { n: "167",    label: "students reached by Polyglot Science", c: "var(--bauhaus-red)" },
  { n: "18",     label: "countries",                            c: "var(--bauhaus-yellow)" },
  { n: "8",      label: "languages",                            c: "var(--bauhaus-blue)" },
  { n: "200+",   label: "scientific terms in Southern Quechua", c: "var(--cream)" },
  { n: "1,000+", label: "Quechua organizations mapped",         c: "var(--bauhaus-red)" },
  { n: "~$400K", label: "in scholarships for students I mentored", c: "var(--bauhaus-yellow)" },
];

const ROUTE = [
  { place: "Lambayeque", note: "Born",                  shape: "circle" },
  { place: "Cusco",      note: "Childhood, with my Quechua-speaking family", shape: "triangle" },
  { place: "Tacna",      note: "Finished school",       shape: "square" },
  { place: "Trujillo",   note: "Home today, La Libertad", shape: "circle" },
  { place: "Stanford",   note: "Symbolic Systems, Human-Centered AI", shape: "triangle" },
];

const LABS = [
  { name: "VHIL",                        full: "Virtual Human Interaction Lab", href: "https://vhil.stanford.edu/" },
  { name: "Stanford HAI",                full: "Human-Centered Artificial Intelligence", href: "https://hai.stanford.edu/" },
  { name: "GSE",                         full: "Graduate School of Education", href: "https://ed.stanford.edu/" },
  { name: "Stanford HCI Group",          full: "Human-Computer Interaction", href: "https://hci.stanford.edu/" },
  { name: "McCoy Center",                full: "Family Center for Ethics in Society", href: "https://ethicsinsociety.stanford.edu/" },
  { name: "CTL",                         full: "Center for Teaching and Learning", href: "https://ctl.stanford.edu/" },
  { name: "UNESCO IDIL GTF",             full: "Global Task Force, ad hoc member", href: "https://unesdoc.unesco.org/ark:/48223/pf0000389644" },
  { name: "Stanford Peru",               full: "Technology & Professional Development Chair", href: "https://cardinalengage.stanford.edu/events?group_ids=44746" },
];

const CLIPS = [
  { name: "connection", title: "Connection",  href: "/experience/human-robot-interaction/connection" },
  { name: "reachoreo",  title: "Reachoreo",   href: "/experience/human-robot-interaction/reachoreo" },
  { name: "polyglot",   title: "Polyglot",    href: "/experience/human-robot-interaction/reachy-polyglot-science" },
];

export default function AboutPage() {
  return (
    <main className={s.page}>
      <SiteNav current="About" />

      {/* ── Hello: collage + bio ─────────────────────────────────────── */}
      <section className={`below-site-nav ${s.hello}`}>
        <div className={s.collage}>
          <div className={s.collageSticky}>
            <div className={s.cMain}><PortraitMorph /></div>
            <figure className={`${s.snap} ${s.cHead}`}>
              <img src="/about/headshot.webp" alt="Mathias on the Stanford Main Quad" width={1600} height={1065} />
              <figcaption>Stanford, today</figcaption>
            </figure>
            <figure className={`${s.snap} ${s.cDraw}`}>
              <img src="/about/illustrated.webp" alt="An illustrated portrait of Mathias" width={900} height={893} />
            </figure>
            <figure className={`${s.snap} ${s.cOld}`}>
              <img src="/about/young.webp" alt="An older photo of Mathias" width={898} height={898} />
              <figcaption>Throwback</figcaption>
            </figure>
            <span className={`${s.blob} ${s.blobA}`} aria-hidden="true" />
            <span className={`${s.blob} ${s.blobB}`} aria-hidden="true" />
          </div>
        </div>

        <div className={s.bio}>
          <p className={s.eyebrow}>About me</p>
          <h1 className={s.hi} aria-label="Hola, I'm Mathias">
            {/* Letters pop in one by one; words stay whole so the line can wrap between them. */}
            {HELLO.split(" ").map((word, w, words) => {
              const start = words.slice(0, w).join(" ").length + (w ? 1 : 0);
              return (
                <span key={word} className={s.hiWord} aria-hidden="true">
                  {word.split("").map((ch, i) => (
                    <span key={i} style={{ "--i": start + i } as CSSProperties}>{ch}</span>
                  ))}
                </span>
              );
            })}
          </h1>
          <p className={s.greet} aria-label="Hello in Quechua, Spanish and English">
            <span lang="qu">Allillanchu</span><i aria-hidden="true" /><span lang="es">Hola</span><i aria-hidden="true" /><span>Hello</span>
          </p>

          <div className={s.prose}>
            <p className={s.lead}>
              Born in Lambayeque, Peru, Mathias grew up moving across the country with his father&apos;s military
              career. He spent much of his childhood in Cusco among his Quechua-speaking family, finished school in
              Tacna, and now calls Trujillo, La Libertad, home. Living Peru&apos;s cultural and linguistic diversity
              firsthand also showed him the educational inequalities that keep rural and Indigenous communities apart
              from opportunities elsewhere.
            </p>
            <p>
              As a first-generation student, Mathias began working on those gaps in 2017 by teaching languages online.
              That work grew into <A href="https://undergradresearch.stanford.edu/people/mathias-becerra-sanchez">Polyglot Science</A>,
              a youth-led nonprofit he founded in 2022 to widen access to multilingual STEM education. In partnership
              with the <A href="https://www.munlima.gob.pe/">Municipality of Lima</A>, it became a team of 12 selected
              volunteers building free programs that reached 167 students across 18 countries in 8 languages. The
              initiative was recognized by Peru&apos;s <A href="https://juventud.gob.pe/">National Youth Secretariat
              (SENAJU)</A> and the <A href="https://www.ampglobalyouth.org/">AMP Global Youth Awards</A>, and was
              presented as part of a <A href="https://youtu.be/ejLeOqRVCW0">TEDxBarriosAltos</A> project.
            </p>
            <p>
              His commitment to Indigenous education continued at <A href="https://www.scienceclubsint.org/">Science
              Clubs International</A>, where he went from participant to admissions officer and translator, and helped
              co-lead the Quechua branch of Peru&apos;s Science Clubs. Through focus groups with Quechua speakers and
              educators, he built a database of 200+ scientific terms to design the periodic table of elements in
              Southern Quechua, which he presented at <A href="https://es.ird.fr/peru-con-ciencia">Perú con Ciencia</A>,
              a leading international science fair. Around the same time, as an assistant at <A href="https://thequechua.org/">The
              Quechua Alliance</A> with Prof. Américo Mendoza-Mori, he built a database of 1,000+ Quechua organizations
              across 10+ dialect communities, giving faster access to Indigenous translators, digital initiatives, and
              networks.
            </p>
            <p>
              While making his own transition to <A href="https://www.stanford.edu/">Stanford</A> as a low-income
              international student, Mathias kept mentoring students applying to universities in the US. Through
              this college-access mentorship, he supported two Peruvian students who were admitted to Stanford with
              full financial aid, and helped two others secure fully funded places at institutions including{" "}
              <A href="https://home.dartmouth.edu/">Dartmouth</A> and <A href="https://www.berkeley.edu/">UC Berkeley</A>:
              scholarships worth roughly $400,000 over their four years.
            </p>
            <p>
              Today, Mathias is a rising senior at <A href="https://www.stanford.edu/">Stanford University</A>, pursuing
              a B.S. in Symbolic Systems with a concentration in Human-Centered AI and minors in Digital Humanities and
              Human Rights. His work across <A href="https://vhil.stanford.edu/">VHIL</A>, <A href="https://hai.stanford.edu/">Stanford
              HAI</A>, the <A href="https://ed.stanford.edu/">Graduate School of Education</A>, the{" "}
              <A href="https://hci.stanford.edu/">Stanford HCI Group</A>, the <A href="https://ethicsinsociety.stanford.edu/">McCoy
              Family Center for Ethics in Society</A>, and the <A href="https://ctl.stanford.edu/">Center for Teaching
              and Learning</A> explores how AI, design, and multilingual technologies can address challenges in
              education and healthcare. That work led to an invitation to join{" "}
              <A href="https://unesdoc.unesco.org/ark:/48223/pf0000389644">UNESCO&apos;s IDIL 2022–2032 Global Task
              Force</A> as an ad hoc member.
            </p>
            <p>
              Outside of research, Mathias serves as Technology and Professional Development Chair of{" "}
              <A href="https://cardinalengage.stanford.edu/events?group_ids=44746">Stanford Peru</A>, organizing
              technical workshops, admissions webinars, and mentorship opportunities for students. After Stanford, he
              hopes to pursue a Ph.D. and become a professor developing human-centered AI while expanding Latino and
              Indigenous representation in academia, inspired by the communities that first shaped his belief that
              technology should serve people.
            </p>
          </div>

          <div className={s.ctas}>
            <Link href="/experience" className={s.ctaMain}>See my experience →</Link>
            <Link href="/contact" className={s.ctaGhost}>Say hola</Link>
          </div>
        </div>
      </section>

      {/* ── Route: places that shaped me ─────────────────────────────── */}
      <section className={s.route} aria-labelledby="route-title">
        <div className={s.secHead}>
          <p className={s.eyebrow}>The route</p>
          <h2 id="route-title" className={s.secTitle}>Lambayeque to Stanford</h2>
        </div>
        <ol className={s.routeList}>
          {ROUTE.map((r, i) => (
            <li key={r.place} style={{ "--i": i } as CSSProperties}>
              <span className={s.routeMark} data-shape={r.shape} aria-hidden="true" />
              <strong>{r.place}</strong>
              <span>{r.note}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ── By the numbers ───────────────────────────────────────────── */}
      <section className={s.stats} aria-labelledby="stats-title">
        <div className={s.secHead}>
          <p className={s.eyebrow}>By the numbers</p>
          <h2 id="stats-title" className={s.secTitle}>Access, in many languages</h2>
        </div>
        <ul className={s.statGrid}>
          {STATS.map((st, i) => (
            <li key={st.label} style={{ "--c": st.c, "--i": i } as CSSProperties}>
              <span className={s.statN}>{st.n}</span>
              <span className={s.statL}>{st.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Postcards gallery ────────────────────────────────────────── */}
      <Postcards />

      {/* ── Work, in motion ──────────────────────────────────────────── */}
      <section className={s.motion} aria-labelledby="motion-title">
        <div className={s.secHead}>
          <p className={s.eyebrow}>Work, in motion</p>
          <h2 id="motion-title" className={s.secTitle}>What I build</h2>
          <p className={s.secIntro}>Robots, games and research with real people. Short clips; each opens the full project.</p>
        </div>
        <ul className={s.clipGrid}>
          {CLIPS.map((c) => (
            <li key={c.name}>
              <Link href={c.href} className={s.clip}>
                <LoopVideo src={`/home/${c.name}.mp4`} poster={`/home/${c.name}-poster.jpg`} alt={`${c.title}, project preview`} />
                <span>{c.title} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Labs & communities ───────────────────────────────────────── */}
      <section className={s.labs} aria-labelledby="labs-title">
        <div className={s.secHead}>
          <p className={s.eyebrow}>Where I work</p>
          <h2 id="labs-title" className={s.secTitle}>Labs &amp; communities</h2>
        </div>
        <ul className={s.labGrid}>
          {LABS.map((l, i) => (
            <li key={l.name} style={{ "--i": i } as CSSProperties}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <strong>{l.name}</strong>
                <span>{l.full}</span>
                <i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <BauhausScrollOrnament hideOnMobile />
    </main>
  );
}

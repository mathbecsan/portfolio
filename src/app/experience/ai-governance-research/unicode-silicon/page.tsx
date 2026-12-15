import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteNav, { Breadcrumbs } from "@/components/SiteNav";
import { CaseStudyStyles, Figure, Section, SectionNav } from "@/components/CaseStudy";
import { DecideTerm, DivideChart, PosterViewer, ShareBar, TermTable, WeekExplorer } from "./SiliconParts";

/* Unicode × SILICON — case study of the 2025 SILICON-Unicode summer internship and the
 * AISES research poster that came out of it. Sources: the weekly projects sheet (my hours),
 * the poster ("Empowering Digitally Disadvantaged Languages"), and fieldwork photos from
 * the first three pages of the Canva board. Photos of people carry no names on purpose. */

export const metadata: Metadata = {
  title: "Unicode × SILICON — Mathias Becerra",
  description: "A summer with Stanford SILICON and Unicode: interviews with language communities about how they decide new words, CLDR terms pulled from open corpora, the Decider report, and a research poster at AISES.",
};

const M = "/case-studies/unicode-silicon";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "divide", label: "The divide" },
  { id: "summer", label: "Ten weeks" },
  { id: "fieldwork", label: "Fieldwork" },
  { id: "terms", label: "Terminology" },
  { id: "data", label: "Data" },
  { id: "results", label: "Results" },
  { id: "poster", label: "Poster" },
  { id: "reflection", label: "Reflection" },
];

const METHODS = [
  { t: "Interviews", c: "var(--bauhaus-red)", d: "Semi-structured interviews with Indigenous language leaders, technical experts and policy people, on site in Peru and online with speakers in Africa and South Asia." },
  { t: "Cases", c: "var(--bauhaus-yellow)", d: "Historical and current cases of how communities settled on new terminology, and who got a say." },
  { t: "Workflows", c: "var(--bauhaus-blue)", d: "Flowcharts and spreadsheets that map how a group reaches consensus on a word, and compare terms across regions." },
  { t: "Data", c: "var(--ink)", d: "Scripts that find, clean and format interface terms from open corpora such as Meta’s NLLB, ready for Unicode’s CLDR." },
  { t: "Policy", c: "#F472B6", d: "Policy briefs with partners working on language justice, including Stanford HAI and UNESCO." },
];

const FIELD = [
  { src: "field-lamas.webp", w: 1600, h: 1200, wide: true, cap: "With community members in Lamas, San Martín, Peru.", alt: "Mathias with three people in front of a thatched market stall, two of them in traditional dress" },
  { src: "field-workshop.webp", w: 600, h: 800, cap: "Interview with a Quechua speaker in his craft shop.", alt: "Mathias standing with an older man in a shop lined with pottery and woven goods" },
  { src: "field-cusco.webp", w: 522, h: 351, cap: "With Quechua speakers in Cusco.", alt: "Mathias seated on a stone step beside three women in Andean dress and two alpacas" },
  { src: "field-market.webp", w: 600, h: 800, cap: "Handmade crafts at a local market.", alt: "A hand pointing at handmade souvenirs on a market table under hanging shell necklaces" },
  { src: "field-seller.webp", w: 537, h: 654, cap: "A local seller on the community’s own language efforts.", alt: "A woman smiling behind a table of handmade dolls and crafts" },
  { src: "field-evening.webp", w: 450, h: 800, cap: "Between interviews.", alt: "Mathias and a friend standing in a restaurant with a tiled floor and string lights" },
];

const PLACES = [
  { src: "peru-huanchaco.webp", w: 800, h: 596, cap: "Caballitos de totora at sunset, Huanchaco.", alt: "Reed fishing boats stand upright on a beach at sunset, with a pier in the distance" },
  { src: "peru-cusco-night.webp", w: 600, h: 800, cap: "Cusco after rain.", alt: "A narrow cobbled street at night, wet with rain and lit by shop signs" },
  { src: "peru-forest.webp", w: 600, h: 800, cap: "On the road through the forest.", alt: "Mathias standing among tall trees on a mossy forest path" },
  { src: "peru-lookout.webp", w: 800, h: 600, cap: "At a lookout over the valley.", alt: "Mathias smiling beside a red and white sculpture of hands above a green valley" },
];

const PIPELINE = [
  { n: "1", t: "Pick", d: "20 interface strings CLDR needs, like Save, Cancel and Undo." },
  { n: "2", t: "Search", d: "A script searches Meta’s NLLB parallel corpus for each term in the target language." },
  { n: "3", t: "Check", d: "The same 20, found by hand, to see what the script misses." },
  { n: "4", t: "Format", d: "Clean the matches and format them so they can go into CLDR." },
];

const REFS = [
  "Zaugg, I. A., Hossain, A., & Molloy, B. (2022). Digitally-disadvantaged languages. Internet Policy Review, 11(2).",
  "Benjamin, M. (2011). Toward a standard for community participation in terminology development.",
  "Ethnologue (2023). What is the digital language divide?",
  "Czaykowska-Higgins, E. Research models, community engagement, and linguistic fieldwork.",
  "Hermes, M., Bang, M., & Marin, A. (2012). Designing Indigenous language revitalization. Harvard Educational Review, 82(3).",
  "Leonard, W. Centering Indigenous ways of knowing in collaborative language work.",
];

export default function UnicodeSiliconPage() {
  return (
    <main className="cs us">
      <CaseStudyStyles />
      <style>{US_CSS}</style>
      <SiteNav current="Projects" />

      <header className="cs-hero">
        <div className="cs-hero__inner">
          <Breadcrumbs items={[
            { label: "Projects", href: "/projects" },
            { label: "AI Governance Research", href: "/experience/ai-governance-research" },
            { label: "Unicode × SILICON" },
          ]} />
          <p className="cs-hero__eyebrow">Case study · Summer 2025 · Participatory AI &amp; language policy</p>
          <h1>Unicode <em>×</em> SILICON</h1>
          <p className="cs-lede">
            Who decides what “Save” is called in Quechua? I spent a summer with Stanford’s SILICON lab and Unicode asking
            language communities how they agree on new words, pulling interface terms out of open corpora, and turning
            what I heard into the Decider report and a research poster.
          </p>
          <dl className="cs-meta">
            <div><dt>Role</dt><dd>SILICON-Unicode research intern: interviews, data extraction, report writing</dd></div>
            <div><dt>When</dt><dd>Summer 2025 · 10 weeks · 40 hours a week</dd></div>
            <div><dt>Where</dt><dd>Stanford SILICON, with the Unicode Consortium; fieldwork in Peru</dd></div>
            <div><dt>Tools</dt><dd>Python, Meta NLLB, Unicode CLDR, spreadsheets, flowcharts, interviews</dd></div>
          </dl>
          <Figure caption="With community members in Lamas, San Martín, during fieldwork in Peru.">
            <img src={`${M}/field-lamas.webp`} width={1600} height={1200} alt="Mathias with three people in front of a thatched market stall, two of them in traditional dress" />
          </Figure>
          <div className="cs-stats">
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-yellow)" } as CSSProperties}><b>400</b><span>hours over ten weeks, logged task by task</span></div>
            <div className="cs-stat" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}><b>4</b><span>languages in the interface-term tables: Quechua, Swahili, Luo, Yoruba</span></div>
            <div className="cs-stat" style={{ "--c": "#7FB2E5" } as CSSProperties}><b>3</b><span>regions of interviews: South America, Africa, South Asia</span></div>
          </div>
        </div>
      </header>

      <SectionNav items={SECTIONS} />

      <Section id="overview" n={1} label="Overview" title="Communities should name their own technology">
        <p className="cs-p">
          SILICON (the Stanford Initiative on Language Inclusion and Conservation in Old and New Media) works with
          Unicode to bring digitally disadvantaged languages into the standards every phone and computer uses. One of
          those standards is CLDR, the Common Locale Data Repository: the words for dates, menus and buttons that let
          software speak a language.
        </p>
        <p className="cs-p">
          A language can only enter CLDR if someone supplies those words, and many of them don’t exist yet. I grew up
          around Quechua in rural Peru, so my question was less “what is the word?” and more “who gets to decide it, and
          how?”
        </p>
        <div className="cs-hmw">
          <small>Research question</small>
          <p>How can community-led terminology, open data extraction and policy research bring digitally marginalized languages into global technology standards?</p>
        </div>
      </Section>

      <Section id="divide" n={2} label="The digital language divide" title="Half the world’s languages are missing from the internet" tone="cream">
        <p className="cs-p">
          Of roughly 7,000 languages, only 32 have full digital support. More than half of the world’s people don’t have
          full support for their mother tongue, over 90% of the internet is in ten languages, and one person in ten
          speaks a digitally disadvantaged language.
        </p>
        <DivideChart />
        <p className="us-source">Languages by level of digital support. Data: Ethnologue, 26th edition. 43 languages (0.6%) are unclassified.</p>
      </Section>

      <Section id="summer" n={3} label="Ten weeks" title="What I worked on, week by week">
        <p className="cs-p">
          Every intern logged their hours against weekly subprojects. These are mine. Pick a week to see what filled it.
        </p>
        <WeekExplorer />
        <div className="us-highlights">
          <div className="cs-card" style={{ "--c": "var(--bauhaus-blue)" } as CSSProperties}>
            <span className="cs-card__tag">Weeks 5–10</span>
            <h3 className="cs-h3">The Decider report</h3>
            <p className="cs-p">A report on how communities decide new words, written section by section from the interviews. In week 7 I also helped choose the Decider’s name.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-red)" } as CSSProperties}>
            <span className="cs-card__tag">Weeks 5–9</span>
            <h3 className="cs-h3">Expert interviews</h3>
            <p className="cs-p">Up to ten hours a week with translators, language experts and policy people outside the lab, folded into SILICON’s interviewer program.</p>
          </div>
          <div className="cs-card" style={{ "--c": "var(--bauhaus-yellow)", "--tc": "var(--ink)" } as CSSProperties}>
            <span className="cs-card__tag">Week 10</span>
            <h3 className="cs-h3">Ayllu principles</h3>
            <p className="cs-p">Twenty hours drawing core parameters and principles from the ayllu, the Andean community that decides together.</p>
          </div>
        </div>
      </Section>

      <Section id="fieldwork" n={4} label="Fieldwork & interviews" title="Listening first, in Peru and online" tone="ink">
        <p className="cs-p">
          In Peru I spoke with Quechua speakers in Lamas and Cusco and with sellers in local markets about how the
          language is taught and kept alive. Online, I talked with speakers in Africa and South Asia about how new Yoruba
          and other terms get decided. The same request came up again and again: learning materials in their own
          language, shaped by them.
        </p>
        <div className="us-field">
          {FIELD.slice(1).map((f) => (
            <Figure key={f.src} caption={f.cap} className="us-field__item">
              <img src={`${M}/${f.src}`} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" />
            </Figure>
          ))}
        </div>
        <h3 className="cs-h3 us-sub">Peru, between interviews</h3>
        <div className="us-places">
          {PLACES.map((f) => (
            <Figure key={f.src} caption={f.cap}>
              <img src={`${M}/${f.src}`} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" />
            </Figure>
          ))}
        </div>
      </Section>

      <Section id="terms" n={5} label="Terminology" title="One button, four languages">
        <p className="cs-p">
          A starter set of the words software needs most. Several rows hold more than one candidate, because the
          community hasn’t settled on one yet. That open choice is exactly what the Decider report is about.
        </p>
        <div className="us-termgrid">
          <TermTable />
          <div>
            <h3 className="cs-h3">How a word gets decided</h3>
            <p className="cs-p us-small">
              From a Quechua glossary of chemical elements for a STEM learning app: 147 semantic fields, 307 words, 38
              new Quechua proposals. Each concept lists every candidate and where it comes from.
            </p>
            <DecideTerm />
          </div>
        </div>
        <h3 className="cs-h3 us-sub">Methods and frameworks</h3>
        <p className="cs-p">
          Grounded in decolonial theory, participatory action research and Indigenous data sovereignty, and designed so
          the tools respect communities’ own storywork and ways of collaborating.
        </p>
        <ol className="us-methods">
          {METHODS.map((m, i) => (
            <li key={m.t} style={{ "--c": m.c, "--d": i } as CSSProperties}><b>{m.t}</b><span>{m.d}</span></li>
          ))}
        </ol>
      </Section>

      <Section id="data" n={6} label="Data extraction" title="Finding CLDR words in open corpora" tone="cream">
        <p className="cs-p">
          In week one I searched Meta’s NLLB corpus for 20 CLDR terms, twice: once with a script and once by hand.
          Comparing the two showed where automation helps and where a speaker still has to judge. The same pipeline was
          tested end to end in weeks 9 and 10.
        </p>
        <ol className="us-pipe">
          {PIPELINE.map((p) => (
            <li key={p.n}><span>{p.n}</span><b>{p.t}</b><p>{p.d}</p></li>
          ))}
        </ol>
      </Section>

      <Section id="results" n={7} label="Results" title="What the tools and interviews showed">
        <div className="cs-two">
          <div>
            <p className="cs-p">
              The extraction tools found, cleaned and formatted key terms from large open corpora, ready to be proposed
              to CLDR. Participants said they felt more confident and better equipped to contribute to digital
              infrastructure.
            </p>
            <p className="cs-p">
              The policy briefs named the barriers that keep communities out: little localized tooling and submission
              processes that are hard to see into. They also gave concrete, community-driven recommendations.
            </p>
          </div>
          <div className="us-results">
            <ShareBar title="Collected terms, by type" items={[
              { k: "Commonly used", v: 62.5, c: "#005CAA" },
              { k: "New terminology", v: 25, c: "#E63329" },
              { k: "Neologisms", v: 12.5, c: "#FBBF24", t: "#0d0d0d" },
            ]} />
            <ShareBar title="Languages in the sample, by region" items={[
              { k: "South America", v: 42.9, c: "#005CAA" },
              { k: "Africa", v: 28.6, c: "#E63329" },
              { k: "South Asia", v: 14.3, c: "#FBBF24", t: "#0d0d0d" },
              { k: "Europe", v: 7.1, c: "#1F2937" },
              { k: "Other", v: 7.1, c: "#C9C2B4", t: "#0d0d0d" },
            ]} />
          </div>
        </div>
      </Section>

      <Section id="poster" n={8} label="Poster & recognition" title="From the lab to AISES" tone="ink">
        <p className="cs-p">
          The full poster, as presented at the AISES conference: introduction, the digital language divide, methods,
          interviews, terminology tables, results, discussion and references.
        </p>
        <PosterViewer src={`${M}/poster.webp`} full={`${M}/poster-full.webp`} pdf={`${M}/research-poster.pdf`}
          alt="Research poster: Empowering Digitally Disadvantaged Languages: Community-Led Terminology, Data Extraction, & Policy Research for Inclusive Digital Standards" />
        <div className="us-poster">
          <Figure caption="Presenting the poster at the AISES conference.">
            <img src="/studio/stories/picture-2-wall-4264c8f5.webp" width={900} height={1200} alt="Mathias next to his research poster at the AISES conference" loading="lazy" decoding="async" />
          </Figure>
          <div>
            <p className="us-cite">
              <em>Empowering Digitally Disadvantaged Languages: Community-Led Terminology, Data Extraction &amp; Policy
              Research for Inclusive Digital Standards.</em> Mathias A. Becerra-Sanchez and Thomas S. Mullaney (PI).
              Research poster, AISES conference.
            </p>
            <p className="cs-p">
              Stanford’s AISES chapter funded my trip with a travel scholarship, and the Stanford VPUE STEM Fellows
              program guided the research design.
            </p>
            <ul className="us-links">
              <li><a href="https://silicon.stanford.edu/2025-silicon-unicode-interns/" target="_blank" rel="noopener noreferrer">2025 SILICON-Unicode interns <span aria-hidden="true">↗</span></a></li>
              <li><a href="https://www.linkedin.com/posts/tsmullaney_new-white-paper-over-6000-of-the-activity-7432847139535241216-dw5x" target="_blank" rel="noopener noreferrer">Acknowledged in the Stanford HAI white paper <span aria-hidden="true">↗</span></a></li>
              <li><a href="https://www.unicode.org/events/utw/2025/speakers/mathias-becerra-sanchez/" target="_blank" rel="noopener noreferrer">Session host, Unicode Technology Workshop 2025 <span aria-hidden="true">↗</span></a></li>
              <li><a href="https://abundant-intelligences.net/news/redefining-digital-inclusion-from-peru-to-the-world-virtual-talk-with-mathias-becerra-sanchez/" target="_blank" rel="noopener noreferrer">Talk: Redefining digital inclusion, from Peru to the world <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="reflection" n={9} label="Reflection" title="Standards are made by whoever shows up">
        <p className="cs-p">
          The interviews in Africa, South Asia and rural Peru all pointed the same way: the ways communities already make
          decisions together are what should shape digital standards for their languages. Workflows, checklists and
          small tools can make that contribution possible; the decisions should stay with the community.
        </p>
        <p className="cs-p">
          Beyond CLDR, the same groundwork can support multilingual curricula, more accurate medical and legal
          translation, and interfaces that reflect Indigenous knowledge. It is also why my later projects, from the
          Quechua-speaking robot in <Link href="/experience/human-robot-interaction/reachy-polyglot-science">Human-Centered Robotics</Link> to
          the <Link href="/experience/app-development/speakio">Speak.io</Link> tutors, start with the people who speak the language.
        </p>
        <details className="us-refs">
          <summary>References</summary>
          <ol>{REFS.map((r) => <li key={r}>{r}</li>)}</ol>
        </details>
      </Section>
    </main>
  );
}

const US_CSS = `
  .us .cs-hero .cs-fig { margin: 0 0 clamp(20px, 3vw, 32px); }
  .us .cs-hero .cs-fig__media { border-color: rgba(240,237,230,0.15); }
  .us .cs-hero .cs-fig__media img { aspect-ratio: 16 / 9; object-fit: cover; object-position: 50% 55%; }
  .us .cs-hero .cs-fig figcaption { color: rgba(240,237,230,0.6); }
  .us-mini { margin: 0 0 8px; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  .us-source { margin: 14px 0 0; font-family: var(--font-body); font-size: 13px; color: rgba(31,41,55,0.6); }
  .us-small { font-size: 15px !important; }
  .us-sub { margin-top: clamp(32px, 4.5vw, 52px); }

  /* stacked bars */
  .us-bar { display: flex; gap: 2px; height: 34px; }
  .us-bar__seg { position: relative; flex: 0 0 calc(var(--w) - 2px); background: var(--c); color: var(--t); display: grid; place-items: center; border-radius: 3px;
    transition: transform .3s cubic-bezier(.22,1,.36,1), filter .2s; cursor: default; min-width: 4px; }
  .us-bar__seg:first-child { border-radius: 4px 3px 3px 4px; }
  .us-bar__seg b { font-family: var(--font-geist-mono), monospace; font-size: 12px; font-weight: 700; }
  .us-bar__seg:hover { transform: translateY(-3px); filter: brightness(1.05); }
  .us-tip { position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translate(-50%, 4px); white-space: nowrap; padding: 6px 10px; border-radius: 4px;
    background: var(--ink); color: var(--cream); font-style: normal; font-family: var(--font-body); font-size: 12px; font-weight: 600; opacity: 0; pointer-events: none; transition: opacity .2s, transform .2s; z-index: 3; }
  .us-bar__seg:hover .us-tip { opacity: 1; transform: translate(-50%, 0); }
  .us-legend { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 10px 0 0; padding: 0; font-family: var(--font-body); font-size: 13px; color: var(--charcoal); }
  .us-legend li { display: flex; align-items: center; gap: 7px; }
  .us-legend i { width: 12px; height: 12px; border-radius: 3px; }
  .us-legend span { color: rgba(31,41,55,0.6); font-family: var(--font-geist-mono), monospace; font-size: 12px; }

  /* week explorer */
  .us-weeks { margin-top: clamp(20px, 3vw, 32px); }
  .us-weeks__all { margin-bottom: clamp(24px, 3vw, 36px); }
  .us-weeks__tabs { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 6px; }
  .us-weeks__tab { display: grid; gap: 6px; padding: 10px 8px; border: 2px solid var(--ink); background: #FFFDF7; cursor: pointer; font-family: var(--font-geist-mono), monospace; font-size: 13px; font-weight: 700; color: var(--ink);
    transition: transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s, background .2s; }
  .us-weeks__tab:hover { transform: translateY(-2px); box-shadow: 3px 3px 0 var(--ink); }
  .us-weeks__tab[aria-selected="true"] { background: var(--ink); color: var(--cream); box-shadow: 4px 4px 0 var(--bauhaus-red); }
  .us-weeks__spark { display: flex; gap: 1px; height: 6px; }
  .us-weeks__spark i { border-radius: 1px; }
  .us-weeks__panel { position: relative; margin-top: 14px; padding: clamp(20px, 2.6vw, 32px); border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 8px 8px 0 var(--ink); animation: usIn .45s cubic-bezier(.22,1,.36,1); }
  .us-weeks__head h3 { margin: 0 0 16px; font-family: var(--font-display); font-weight: 400; font-size: clamp(30px, 3.4vw, 46px); line-height: 1; text-transform: uppercase; }
  .us-tasks { list-style: none; margin: 18px 0 0; padding: 0; }
  .us-tasks li { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; gap: 14px; align-items: baseline; padding: 11px 0; border-top: 1px solid rgba(31,41,55,0.12);
    animation: usRise .45s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--d) * 40ms); }
  .us-tasks__h { font-family: var(--font-geist-mono), monospace; font-size: 14px; font-weight: 700; }
  .us-tasks__t { font-family: var(--font-body); font-size: 16px; line-height: 1.45; }
  .us-tasks__k { display: flex; align-items: center; gap: 6px; font-family: var(--font-body); font-size: 12px; font-weight: 700; color: rgba(31,41,55,0.6); white-space: nowrap; }
  .us-tasks__k::before { content: ""; width: 10px; height: 10px; border-radius: 2px; background: var(--c); }
  .us-weeks__nav { position: absolute; top: clamp(20px, 2.6vw, 32px); right: clamp(20px, 2.6vw, 32px); display: flex; gap: 6px; }
  .us-weeks__nav button { width: 38px; height: 38px; border: 2px solid var(--ink); background: transparent; font-size: 18px; cursor: pointer; transition: background .2s, color .2s; }
  .us-weeks__nav button:hover { background: var(--ink); color: var(--cream); }
  .us-highlights { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 24px); margin-top: clamp(32px, 4vw, 48px); }

  /* divide */
  .us-divide { margin-top: clamp(20px, 3vw, 32px); }
  .us-divide__bar { display: flex; gap: 2px; height: clamp(54px, 7vw, 84px); }
  .us-divide__seg { flex: 0 0 calc(var(--w) - 2px); background: var(--c); border-radius: 3px; transition: transform .35s cubic-bezier(.22,1,.36,1), opacity .25s; }
  .us-divide:has([data-on]) .us-divide__seg:not([data-on]) { opacity: .35; }
  .us-divide__seg[data-on] { transform: scaleY(1.08); }
  .us-divide__keys { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .us-divide__keys li { display: grid; grid-template-columns: 14px auto; column-gap: 10px; align-items: start; padding: 14px; border: 2px solid transparent; transition: border-color .2s, background .2s; cursor: default; }
  .us-divide__keys li[data-on] { border-color: var(--ink); background: #FFFDF7; }
  .us-divide__keys i { width: 14px; height: 14px; border-radius: 3px; margin-top: 8px; grid-row: span 2; }
  .us-divide__keys b { font-family: var(--font-display); font-weight: 400; font-size: clamp(40px, 4.6vw, 60px); line-height: 1; }
  .us-divide__keys span { font-family: var(--font-body); font-size: 14px; line-height: 1.45; color: var(--charcoal); }
  .us-divide__keys em { font-style: normal; color: rgba(31,41,55,0.6); }

  /* fieldwork */
  .us-field { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-top: clamp(24px, 3vw, 36px); align-items: start; }
  .us-field .cs-fig__media img, .us-places .cs-fig__media img { aspect-ratio: 3 / 4; object-fit: cover; transition: transform .8s cubic-bezier(.22,1,.36,1); }
  .us-field .cs-fig__media:hover img, .us-places .cs-fig__media:hover img { transform: scale(1.05); }
  .us-places { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
  .us-places .cs-fig__media img { aspect-ratio: 4 / 3; }

  /* terminology */
  .us-termgrid { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: start; margin-top: clamp(20px, 3vw, 32px); }
  .us-terms__tabs, .us-decide__pick { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .us-terms__tabs button, .us-decide__pick button { padding: 9px 14px; border: 2px solid var(--ink); background: transparent; cursor: pointer; font-family: var(--font-body); font-size: 13px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); transition: background .2s, color .2s, transform .2s; }
  .us-terms__tabs button:hover, .us-decide__pick button:hover { transform: translateY(-2px); }
  .us-terms__tabs button[aria-selected="true"], .us-decide__pick button[aria-selected="true"] { background: var(--ink); color: var(--cream); }
  .us-decide__pick small { display: block; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: none; opacity: .65; }
  .us-terms__table { width: 100%; border-collapse: collapse; border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 6px 6px 0 var(--bauhaus-blue); }
  .us-terms__table caption { caption-side: bottom; text-align: left; padding-top: 12px; font-family: var(--font-body); font-size: 13px; color: rgba(31,41,55,0.6); }
  .us-terms__table th, .us-terms__table td { padding: 11px 14px; text-align: left; border-bottom: 1px solid rgba(31,41,55,0.12); font-family: var(--font-body); font-size: 16px; }
  .us-terms__table thead th { background: var(--ink); color: var(--cream); font-size: 12px; letter-spacing: .16em; text-transform: uppercase; }
  .us-terms__table tbody th { width: 34%; font-weight: 700; color: rgba(31,41,55,0.7); }
  .us-terms__table tbody tr { animation: usRise .4s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--d) * 35ms); }
  .us-terms__table td { font-weight: 600; }
  .us-decide__cands { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .us-decide__cands li { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: baseline; padding: 10px 14px; border: 1.5px solid rgba(31,41,55,0.2); background: #FFFDF7;
    animation: usRise .4s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--d) * 45ms); }
  .us-decide__cands li[data-pick] { border: 2px solid var(--ink); background: var(--bauhaus-yellow); box-shadow: 4px 4px 0 var(--ink); }
  .us-decide__cands b { font-family: var(--font-body); font-size: 17px; }
  .us-decide__cands span { font-family: var(--font-body); font-size: 13px; color: rgba(31,41,55,0.7); }
  .us-decide__cands em { font-style: normal; font-family: var(--font-body); font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
  .us-decide__why { margin: 12px 0 0; font-family: var(--font-body); font-size: 14px; line-height: 1.55; color: rgba(31,41,55,0.75); }
  .us-methods { list-style: none; margin: 20px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  .us-methods li { padding: 16px; border-top: 6px solid var(--c); background: #FFFDF7; border-left: 1.5px solid rgba(31,41,55,0.12); border-right: 1.5px solid rgba(31,41,55,0.12); border-bottom: 1.5px solid rgba(31,41,55,0.12);
    transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s; }
  .us-methods li:hover { transform: translateY(-4px); box-shadow: 4px 4px 0 var(--ink); }
  .us-methods b { display: block; font-family: var(--font-display); font-weight: 400; font-size: 26px; text-transform: uppercase; margin-bottom: 6px; }
  .us-methods span { font-family: var(--font-body); font-size: 14px; line-height: 1.5; color: rgba(31,41,55,0.8); }

  /* pipeline */
  .us-pipe { list-style: none; margin: clamp(20px, 3vw, 32px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; counter-reset: p; }
  .us-pipe li { position: relative; padding: 20px 22px 22px 0; border-top: 3px solid var(--ink); }
  .us-pipe li + li { padding-left: 22px; }
  .us-pipe li:not(:last-child)::after { content: "→"; position: absolute; right: -8px; top: 14px; font-size: 22px; color: var(--bauhaus-red); }
  .us-pipe span { display: inline-grid; place-items: center; width: 32px; height: 32px; margin-bottom: 12px; background: var(--bauhaus-red); color: #fff; font-family: var(--font-geist-mono), monospace; font-size: 13px; }
  .us-pipe b { display: block; font-family: var(--font-display); font-weight: 400; font-size: 30px; text-transform: uppercase; }
  .us-pipe p { margin: 6px 0 0; font-family: var(--font-body); font-size: 15px; line-height: 1.5; color: rgba(31,41,55,0.8); }

  /* results */
  .us-results { display: grid; gap: 28px; padding-top: 8px; }

  /* poster */
  .us-poster { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  .us-cite { margin: 0 0 20px; padding-left: 18px; border-left: 6px solid var(--bauhaus-yellow); font-family: var(--font-body); font-size: clamp(17px, 1.5vw, 20px); line-height: 1.5; color: var(--cream); }
  .us-cite em { font-style: normal; font-weight: 700; }
  .us-links { list-style: none; margin: 24px 0 0; padding: 0; border-top: 1px solid rgba(240,237,230,0.2); }
  .us-links a { display: flex; justify-content: space-between; gap: 12px; padding: 14px 0; border-bottom: 1px solid rgba(240,237,230,0.2); color: var(--cream); text-decoration: none; font-family: var(--font-body); font-size: 16px; font-weight: 600; transition: padding .3s cubic-bezier(.22,1,.36,1), color .2s; }
  .us-links a:hover { padding-left: 10px; color: var(--bauhaus-yellow); }

  /* poster viewer */
  .us-pv { margin: clamp(20px, 3vw, 32px) 0 clamp(40px, 5vw, 64px); }
  .us-pv__thumb { position: relative; display: block; width: 100%; padding: 0; border: 2px solid rgba(240,237,230,0.25); background: #fff; cursor: zoom-in; overflow: hidden;
    box-shadow: 10px 10px 0 var(--bauhaus-yellow); transition: transform .45s cubic-bezier(.22,1,.36,1), box-shadow .45s cubic-bezier(.22,1,.36,1); }
  .us-pv__thumb:hover { transform: translate(-3px, -3px); box-shadow: 14px 14px 0 var(--bauhaus-yellow); }
  .us-pv__thumb img { display: block; width: 100%; height: auto; }
  .us-pv__hint { position: absolute; right: 14px; bottom: 14px; padding: 8px 12px; background: var(--ink); color: var(--cream); font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase;
    opacity: 0; transform: translateY(6px); transition: opacity .3s, transform .3s; }
  .us-pv__thumb:hover .us-pv__hint, .us-pv__thumb:focus-visible .us-pv__hint { opacity: 1; transform: none; }
  .us-pv__actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
  .us-pv__actions a, .us-pv__actions button { display: inline-flex; align-items: center; gap: 8px; padding: 11px 18px; border: 1.5px solid rgba(240,237,230,0.45); background: transparent; color: var(--cream); text-decoration: none; cursor: pointer;
    font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; transition: background .2s, color .2s, border-color .2s; }
  .us-pv__actions a:hover, .us-pv__actions button:hover { background: var(--cream); color: var(--ink); border-color: var(--cream); }
  .us-pv__actions button { background: var(--bauhaus-red); border-color: var(--bauhaus-red); }
  .us-pv__dlg { width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: rgba(13,13,13,0.96); color: var(--cream); }
  .us-pv__dlg::backdrop { background: rgba(0,0,0,0.6); }
  .us-pv__dlg[open] { display: flex; flex-direction: column; animation: usIn .35s cubic-bezier(.22,1,.36,1); }
  .us-pv__bar { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; }
  .us-pv__bar button { padding: 9px 14px; border: 1.5px solid rgba(240,237,230,0.4); background: transparent; color: var(--cream); cursor: pointer; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
  .us-pv__bar button:hover { background: var(--cream); color: var(--ink); }
  .us-pv__stage { flex: 1; min-height: 0; overflow: auto; display: grid; place-items: center; padding: 0 16px 16px; }
  .us-pv__stage img { max-width: 100%; max-height: 100%; width: auto; height: auto; cursor: zoom-in; background: #fff; }
  .us-pv__stage[data-zoom] { place-items: start; }
  .us-pv__stage[data-zoom] img { max-width: none; max-height: none; width: 3456px; cursor: zoom-out; }

  /* references */
  .us-refs { margin-top: 28px; max-width: 860px; font-family: var(--font-body); }
  .us-refs summary { cursor: pointer; font-size: 13px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
  .us-refs ol { margin: 14px 0 0; padding-left: 20px; font-size: 14px; line-height: 1.6; color: rgba(31,41,55,0.8); }

  @keyframes usIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes usRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

  @media (max-width: 980px) {
    .us-field { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .us-methods { grid-template-columns: 1fr 1fr; }
    .us-termgrid, .us-poster, .us-highlights { grid-template-columns: 1fr; }
  }
  @media (max-width: 700px) {
    .us-weeks__tabs { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .us-weeks__nav { position: static; margin-top: 14px; }
    .us-tasks li { grid-template-columns: 44px minmax(0, 1fr); }
    .us-tasks__k { grid-column: 2; }
    .us-divide__keys { grid-template-columns: 1fr; gap: 4px; }
    .us-field, .us-places { grid-template-columns: 1fr 1fr; }
    .us-methods { grid-template-columns: 1fr; }
    .us-pipe { grid-template-columns: 1fr; }
    .us-pipe li, .us-pipe li + li { padding-left: 0; }
    .us-pipe li:not(:last-child)::after { content: "↓"; right: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .us-weeks__panel, .us-tasks li, .us-terms__table tbody tr, .us-decide__cands li { animation: none; }
  }
`;

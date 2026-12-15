"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/* Interactive pieces of the Unicode × SILICON case study.
 * Sources: the SILICON Interns 2025 weekly projects sheet (my column, hours per task),
 * the AISES research poster (Ethnologue figures, terminology tables, results) and
 * the Quechua chemistry glossary shown on the poster. */

/* ── Themes for the summer's hours ─────────────────────────────────── */
export const THEMES = {
  research: { label: "Research & writing", c: "#005CAA", ink: "#fff" },
  interviews: { label: "Interviews", c: "#E63329", ink: "#fff" },
  data: { label: "Data & tools", c: "#FBBF24", ink: "#0d0d0d" },
  policy: { label: "Policy & strategy", c: "#1F2937", ink: "#fff" },
  team: { label: "Team & flex", c: "#C9C2B4", ink: "#0d0d0d" },
} as const;
type Theme = keyof typeof THEMES;
const ORDER: Theme[] = ["research", "interviews", "data", "policy", "team"];

type Task = [string, number, Theme];
const WEEKS: { t: string; tasks: Task[] }[] = [
  { t: "Learning the standard", tasks: [
    ["Pull 20 CLDR terms out of Meta’s NLLB corpus, once by script and once by hand", 10, "data"],
    ["Briefing memo on a research article", 8, "research"],
    ["Study Unicode’s CLDR and pass a closed-book quiz", 4, "team"],
    ["Literature review, phase one", 4, "research"],
    ["Survey other corpora with digitally disadvantaged languages for an NLP dataset atlas", 3, "data"],
    ["Flowchart: how a community becomes conversant in CLDR", 2, "data"],
    ["Review 100 interview questions for communities that have decided new words", 2, "interviews"],
    ["Orientation, SILICON’s ethos and flex time", 7, "team"],
  ] },
  { t: "Literature and peer review", tasks: [
    ["Literature review, continued", 4, "research"],
    ["Briefing memo, continued", 4, "research"],
    ["Target list for alumni outreach", 4, "policy"],
    ["Practitioner review", 3, "policy"],
    ["Peer review and weekly synthesis presentation", 3, "team"],
    ["Meetings and scheduling", 8, "team"],
    ["Open research and flex time", 14, "team"],
  ] },
  { t: "Pitches, play-tests, voice data", tasks: [
    ["Prospectus for capturing voice data in under-resourced languages", 5, "data"],
    ["Pitch deck for venture investors", 5, "policy"],
    ["Draft application to the Game Developers Conference", 3, "policy"],
    ["Notes on UNESCO feedback", 2, "policy"],
    ["Alumni outreach list, continued", 2, "policy"],
    ["Play-test Emoji 4 All, SILICON’s emoji game", 2, "data"],
    ["Work on my own app", 2, "data"],
    ["Practice the 15-minute interview method", 2, "interviews"],
    ["Survey and team questions", 2, "team"],
    ["Meetings, all-hands and flex time", 15, "team"],
  ] },
  { t: "Critique week", tasks: [
    ["Comments on a draft Stanford HAI issue brief", 4, "policy"],
    ["Investor critique, rebuttal and deck revisions", 3, "policy"],
    ["Review of a type-design incubator", 2.5, "policy"],
    ["Peer test of a quick-start guide", 2, "data"],
    ["Red team / blue team review of a project home screen", 2, "data"],
    ["All-hands and meetings on digitally disadvantaged languages", 6, "team"],
    ["Flex and open time", 20.5, "team"],
  ] },
  { t: "The Decider report begins", tasks: [
    ["Decider report: outline and first overview of findings", 15, "research"],
    ["Interviews and meetings with language experts outside SILICON", 10, "interviews"],
    ["Cross-team work to fold my interviews into the interviewer program", 3, "interviews"],
    ["All-hands, interviewer deep dive and ad hoc meetings", 5.25, "team"],
    ["Flex time", 6.75, "team"],
  ] },
  { t: "Interviews and a first draft", tasks: [
    ["Decider report: first body section", 15, "research"],
    ["Interviews with language experts", 10, "interviews"],
    ["Interviewer program integration", 3, "interviews"],
    ["All-hands, flex and open time", 12, "team"],
  ] },
  { t: "Naming the Decider", tasks: [
    ["Decider report: second body section", 15, "research"],
    ["Interviews with language experts", 8, "interviews"],
    ["Cross-team consultation", 3, "interviews"],
    ["Choosing a name for the Decider tool", 3, "policy"],
    ["Comments on the week 9 script", 3, "data"],
    ["All-hands, flex and open time", 8, "team"],
  ] },
  { t: "Demo Day", tasks: [
    ["Demo Day preparation", 10, "policy"],
    ["Report outline and next section, drafted with citations", 8.5, "research"],
    ["Interviews with language experts", 8, "interviews"],
    ["Screencast of the project", 4, "data"],
    ["Move projects to a dedicated website", 2, "data"],
    ["Logo files for alumni companies", 1.5, "policy"],
    ["All-hands and flex time", 6, "team"],
  ] },
  { t: "Testing the pipeline", tasks: [
    ["Next report section, drafted with citations", 12, "research"],
    ["End-to-end test and analysis of the pipeline", 5, "data"],
    ["Report on the tools’ capacity and limitations", 3, "data"],
    ["Framework for bug and feature requests", 2, "data"],
    ["Finish moving projects to the website", 2, "data"],
    ["Interviews with language experts", 5, "interviews"],
    ["Comments on a partner interview draft", 1.5, "interviews"],
    ["Internal meetings, all-hands and a day off after Demo Day", 9.5, "team"],
  ] },
  { t: "Principles from the ayllu", tasks: [
    ["Parameters and principles drawn from the Andean ayllu", 20, "research"],
    ["Finish the project report", 3, "research"],
    ["End-to-end pipeline test", 5, "data"],
    ["Finish the website move", 5, "data"],
    ["Internal meetings and flex time", 7, "team"],
  ] },
];

const sum = (ts: Task[], th?: Theme) => ts.filter((x) => !th || x[2] === th).reduce((a, x) => a + x[1], 0);
const ALL = WEEKS.flatMap((w) => w.tasks);
const fmt = (h: number) => String(Math.round(h * 100) / 100);

function StackBar({ tasks, label }: { tasks: Task[]; label: string }) {
  const total = sum(tasks);
  return (
    <div className="us-bar" role="img" aria-label={`${label}: ` + ORDER.map((k) => `${THEMES[k].label} ${fmt(sum(tasks, k))} hours`).join(", ")}>
      {ORDER.map((k) => {
        const h = sum(tasks, k);
        if (!h) return null;
        const pct = (h / total) * 100;
        return (
          <span key={k} className="us-bar__seg" style={{ "--w": `${pct}%`, "--c": THEMES[k].c, "--t": THEMES[k].ink } as CSSProperties}>
            {pct > 9 && <b>{fmt(h)}h</b>}
            <i className="us-tip">{THEMES[k].label} · {fmt(h)} h</i>
          </span>
        );
      })}
    </div>
  );
}

export function Legend() {
  return (
    <ul className="us-legend">
      {ORDER.map((k) => <li key={k}><i style={{ background: THEMES[k].c }} />{THEMES[k].label}</li>)}
    </ul>
  );
}

/* Ten weeks, one stepper: pick a week, see what I worked on and how the 40 hours split. */
export function WeekExplorer() {
  const [w, setW] = useState(0);
  const week = WEEKS[w];
  return (
    <div className="us-weeks">
      <div className="us-weeks__all">
        <p className="us-mini">All ten weeks · {fmt(sum(ALL))} hours</p>
        <StackBar tasks={ALL} label="All ten weeks" />
        <Legend />
      </div>
      <div className="us-weeks__tabs" role="tablist" aria-label="Weeks">
        {WEEKS.map((x, i) => (
          <button key={i} role="tab" aria-selected={i === w} className="us-weeks__tab" onClick={() => setW(i)}>
            <span>W{i + 1}</span>
            <span className="us-weeks__spark" aria-hidden="true">
              {ORDER.map((k) => { const h = sum(x.tasks, k); return h ? <i key={k} style={{ flex: h, background: THEMES[k].c }} /> : null; })}
            </span>
          </button>
        ))}
      </div>
      <div className="us-weeks__panel" role="tabpanel" key={w}>
        <div className="us-weeks__head">
          <p className="us-mini">Week {w + 1} of 10 · {fmt(sum(week.tasks))} hours</p>
          <h3>{week.t}</h3>
        </div>
        <StackBar tasks={week.tasks} label={`Week ${w + 1}`} />
        <ol className="us-tasks">
          {week.tasks.map(([t, h, k], i) => (
            <li key={t} style={{ "--c": THEMES[k].c, "--d": i } as CSSProperties}>
              <span className="us-tasks__h">{fmt(h)}h</span>
              <span className="us-tasks__t">{t}</span>
              <span className="us-tasks__k">{THEMES[k].label}</span>
            </li>
          ))}
        </ol>
        <div className="us-weeks__nav">
          <button onClick={() => setW((w + 9) % 10)} aria-label="Previous week">←</button>
          <button onClick={() => setW((w + 1) % 10)} aria-label="Next week">→</button>
        </div>
      </div>
    </div>
  );
}

/* ── The digital language divide (Ethnologue, 26th ed.) ─────────────── */
const DIVIDE = [
  { k: "Supported", n: 32, pct: 0.4, c: "#005CAA", t: "#fff", d: "Thriving: full digital support" },
  { k: "Partial support", n: 3816, pct: 53.6, c: "#FBBF24", t: "#0d0d0d", d: "Vital, ascending and emerging" },
  { k: "Unsupported", n: 3277, pct: 46, c: "#E63329", t: "#fff", d: "Still: no digital support" },
];
export function DivideChart() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="us-divide">
      <div className="us-divide__bar" role="img" aria-label={DIVIDE.map((x) => `${x.k}: ${x.n.toLocaleString()} languages, ${x.pct}%`).join("; ")}>
        {DIVIDE.map((x, i) => (
          <span key={x.k} className="us-divide__seg" data-on={on === i ? "" : undefined}
            onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}
            style={{ "--w": `${Math.max(x.pct, 1.2)}%`, "--c": x.c, "--t": x.t } as CSSProperties} />
        ))}
      </div>
      <ul className="us-divide__keys">
        {DIVIDE.map((x, i) => (
          <li key={x.k} data-on={on === i ? "" : undefined} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}>
            <i style={{ background: x.c }} />
            <b>{x.pct}%</b>
            <span><strong>{x.k}</strong> · {x.n.toLocaleString()} languages<br /><em>{x.d}</em></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Results: two 100% bars ─────────────────────────────────────────── */
export function ShareBar({ title, items }: { title: string; items: { k: string; v: number; c: string; t?: string }[] }) {
  return (
    <div className="us-share">
      <p className="us-mini">{title}</p>
      <div className="us-bar" role="img" aria-label={`${title}: ` + items.map((x) => `${x.k} ${x.v}%`).join(", ")}>
        {items.map((x) => (
          <span key={x.k} className="us-bar__seg" style={{ "--w": `${x.v}%`, "--c": x.c, "--t": x.t ?? "#fff" } as CSSProperties}>
            {x.v > 11 && <b>{x.v}%</b>}
            <i className="us-tip">{x.k} · {x.v}%</i>
          </span>
        ))}
      </div>
      <ul className="us-legend">
        {items.map((x) => <li key={x.k}><i style={{ background: x.c }} />{x.k} <span>{x.v}%</span></li>)}
      </ul>
    </div>
  );
}

/* ── Interface words across four languages (from the poster table) ─── */
const LANGS = [
  { k: "Quechua", sub: "Southern", rows: [["Save", "Waqllichiy / Q’ipiy"], ["Save as", "Sapa sutinwan waqllichiy"], ["Submit", "Apachiy / Kachariy"], ["Cancel", "Paway / Saqiy / Mana ruraychu"], ["Exit", "Lloqsiy / Riqsichiy"], ["Undo", "Ñawpaqman kutichiy / Mana ruray"], ["Redo", "Ruraymanta kutichiy"]] },
  { k: "Swahili", sub: "Kiswahili", rows: [["Save", "Hifadhi / Ruhusu kuhifadhi"], ["Submit", "Tuma / Wasilisha"], ["Cancel", "Katiza / Ghairi"], ["Exit", "Toka"], ["Undo", "Rudisha / Rudisha kitendo"], ["Redo", "Fanya tena / Rudisha tena"], ["Edit", "Hariri / Badili"]] },
  { k: "Luo", sub: "approximate / suggested", rows: [["Save", "Konyo / Kony (to put, store)"], ["Submit", "Tuma / Nyissia"], ["Cancel", "Ganyo / Ganyo ka"], ["Exit", "Tima / Kuru"], ["Undo", "Rudi"], ["Redo", "Rudi ka weche"], ["Edit", "Lere / Chube"]] },
  { k: "Yoruba", sub: "", rows: [["Save", "Fipamọ"], ["Submit", "Fi ranṣẹ / Gbé kalẹ̀"], ["Cancel", "Fagilé"], ["Exit", "Jáde"], ["Undo", "Yí padà / Ṣíṣe àtúnṣe"], ["Redo", "Ṣe lẹ́ẹ̀kansi"], ["Edit", "Ṣàtúnṣe"]] },
];
export function TermTable() {
  const [l, setL] = useState(0);
  const lang = LANGS[l];
  return (
    <div className="us-terms">
      <div className="us-terms__tabs" role="tablist" aria-label="Language">
        {LANGS.map((x, i) => (
          <button key={x.k} role="tab" aria-selected={i === l} onClick={() => setL(i)}>{x.k}</button>
        ))}
      </div>
      <table className="us-terms__table" key={l}>
        <caption>General workflow and interface terms · {lang.k}{lang.sub ? ` (${lang.sub})` : ""}</caption>
        <thead><tr><th scope="col">English</th><th scope="col">{lang.k}</th></tr></thead>
        <tbody>
          {lang.rows.map(([en, t], i) => (
            <tr key={en + i} style={{ "--d": i } as CSSProperties}><th scope="row">{en}</th><td lang={lang.k === "Quechua" ? "qu" : lang.k === "Swahili" ? "sw" : lang.k === "Yoruba" ? "yo" : "luo"}>{t}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── How one word gets decided (Quechua chemistry glossary) ─────────── */
const CONCEPTS = [
  { k: "Chemistry", es: "Química", pick: "Khimika", why: "Proposed for the glossary, following the standard written Southern Quechua.",
    c: [["Khimika", "Standard Southern Quechua"], ["chaklliy", "Kichwa, CNIB 2.0"], ["chaqllisinchi", "runasimi.de dictionary"], ["Kimika", "Chanka phonetic standard"]] },
  { k: "Iron", es: "Hierro", pick: "Q’illay", why: "Proposed from the Collao variety. Qillay meant silver in Central Quechua and was adapted in colonial times to mean steel in the south.",
    c: [["Q’illay", "Collao, Peru"], ["Qillay", "Ayacucho-Chanka, Peru"], ["khillay", "Southern Quechua"], ["phillti", "Colonial-era dictionary"], ["Qhillay", "Published dictionary"], ["Hirru", "Loanword from Spanish"], ["Qiqlla", "Published dictionary"]] },
];
export function DecideTerm() {
  const [i, setI] = useState(0);
  const x = CONCEPTS[i];
  return (
    <div className="us-decide">
      <div className="us-decide__pick" role="tablist" aria-label="Concept">
        {CONCEPTS.map((y, j) => (
          <button key={y.k} role="tab" aria-selected={j === i} onClick={() => setI(j)}>{y.k}<small>{y.es}</small></button>
        ))}
      </div>
      <div className="us-decide__body" key={i}>
        <ul className="us-decide__cands">
          {x.c.map(([w, src], j) => (
            <li key={w} data-pick={w === x.pick ? "" : undefined} style={{ "--d": j } as CSSProperties}>
              <b lang="qu">{w}</b><span>{src}</span>{w === x.pick && <em>Proposed</em>}
            </li>
          ))}
        </ul>
        <p className="us-decide__why">{x.why}</p>
      </div>
    </div>
  );
}

/* ── The poster: inline preview, full-screen viewer with zoom ───────── */
export function PosterViewer({ src, full, pdf, alt }: { src: string; full: string; pdf: string; alt: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => setZoom(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);
  return (
    <div className="us-pv">
      <button className="us-pv__thumb" onClick={() => dlg.current?.showModal()} aria-label="Open the research poster full screen">
        <img src={src} width={1800} height={1350} alt={alt} loading="lazy" decoding="async" />
        <span className="us-pv__hint" aria-hidden="true">Click to read the poster ⤢</span>
      </button>
      <div className="us-pv__actions">
        <button onClick={() => dlg.current?.showModal()}>Read full screen</button>
        <a href={pdf} target="_blank" rel="noopener noreferrer">Open PDF <span aria-hidden="true">↗</span></a>
        <a href={pdf} download="Becerra-Sanchez-AISES-research-poster.pdf">Download PDF <span aria-hidden="true">↓</span></a>
      </div>
      <dialog ref={dlg} className="us-pv__dlg" aria-label="Research poster" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <div className="us-pv__bar">
          <button onClick={() => setZoom((z) => !z)}>{zoom ? "Fit to screen" : "Zoom to 100%"}</button>
          <button onClick={() => dlg.current?.close()} aria-label="Close">✕</button>
        </div>
        <div className="us-pv__stage" data-zoom={zoom ? "" : undefined}>
          <img src={full} width={3456} height={2592} alt={alt} onClick={() => setZoom((z) => !z)} />
        </div>
      </dialog>
    </div>
  );
}

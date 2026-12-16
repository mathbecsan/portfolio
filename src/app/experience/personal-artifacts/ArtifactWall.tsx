"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReveal } from "@/components/useReveal";
import { PLATES, STORIES, STORY_ORDER, TILES, type Media, type Tile } from "./artifacts";

const pad = (n: number) => String(n).padStart(2, "0");

/* One collage piece. Videos play muted while on screen (the wall's IntersectionObserver
 * starts and stops them); the Peru poster cycles through its ink plates on hover. */
function Piece({ t, n, onOpen }: { t: Tile; n: number; onOpen: (t: Tile) => void }) {
  const s = STORIES[t.story];
  const m = s.media[t.at];
  const [plate, setPlate] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startPlates = () => {
    if (!t.plates || timer.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlate(0);
    timer.current = setInterval(() => setPlate((p) => (p + 1) % PLATES.length), 1100);
  };
  const stopPlates = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setPlate(-1);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const style = {
    "--c": t.d[0], "--cs": t.d[1], "--r": t.d[2], "--rs": t.d[3],
    "--mc": t.m[0], "--mr": t.m[1], "--mo": t.mo,
    "--accent": s.accent, "--rv-d": `${(n % 5) * 70}ms`,
  } as CSSProperties;

  return (
    <button
      type="button" className={`aw__tile${t.fit ? " aw__tile--contain" : ""}`} style={style} data-rv="tile"
      onClick={() => onOpen(t)} aria-label={`${s.title}: ${t.label}. ${s.kind}. Open`} aria-haspopup="dialog"
      onPointerEnter={startPlates} onPointerLeave={stopPlates} onFocus={startPlates} onBlur={stopPlates}
    >
      <span className="aw__media" style={m.bg ? { background: m.bg } : undefined}>
        {m.type === "video"
          ? <video data-auto src={m.src} poster={m.poster} muted loop playsInline preload="none" aria-hidden="true" />
          : <img src={m.src} alt="" loading={t.d[2] > 6 ? "lazy" : "eager"} decoding="async" />}
        {t.plates && (
          <span className={`aw__plates${plate >= 0 ? " is-on" : ""}`} aria-hidden="true">
            {PLATES.map((p, i) => <img key={p.ink} src={p.src} alt="" loading="lazy" decoding="async" className={i === plate ? "is-on" : ""} />)}
          </span>
        )}
      </span>
      <span className="aw__chip" aria-hidden="true"><i /><span className="aw__n">{pad(n)}</span><span className="aw__n aw__n--m">{pad(t.mo)}</span></span>
      {t.plates && (
        <span className={`aw__inks${plate >= 0 ? " is-on" : ""}`} aria-hidden="true">
          {PLATES.map((p, i) => <i key={p.ink} style={{ background: p.color }} className={i === plate ? "is-on" : ""} />)}
          <em>{plate >= 0 ? `Plate ${plate + 1}/4 · ${PLATES[plate].ink}` : "Hover for the plates"}</em>
        </span>
      )}
      <span className="aw__cap" aria-hidden="true">
        <small>{s.kind}</small>
        <b>{t.label}</b>
      </span>
    </button>
  );
}

function StageMedia({ m, title }: { m: Media; title: string }) {
  if (m.type === "video") {
    return <video key={m.src} src={m.src} poster={m.poster} controls autoPlay loop playsInline aria-label={m.alt || title} style={m.bg ? { background: m.bg } : undefined} />;
  }
  return <img key={m.src} src={m.src} alt={m.alt} style={m.bg ? { background: m.bg } : undefined} />;
}

export default function ArtifactWall() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  /* Play wall videos only while they are on screen. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    const vids = el.querySelectorAll<HTMLVideoElement>("video[data-auto]");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }
    }, { threshold: 0.2 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const [open, setOpen] = useState<{ story: string; at: number } | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (t: Tile) => { opener.current = document.activeElement as HTMLElement; setOpen({ story: t.story, at: t.at }); };
  const close = () => { setOpen(null); opener.current?.focus(); };
  const step = (k: number) => {
    if (!open) return;
    const i = STORY_ORDER.indexOf(open.story);
    setOpen({ story: STORY_ORDER[(i + k + STORY_ORDER.length) % STORY_ORDER.length], at: 0 });
  };

  const s = open ? STORIES[open.story] : null;
  const m = s && open ? s.media[open.at] : null;
  const idx = open ? STORY_ORDER.indexOf(open.story) : -1;

  return (
    <section ref={root} className="aw" aria-label="Personal artifacts collage">
      <style>{CSS}</style>
      <div className="aw__bar">
        <p><b>{TILES.length}</b> pieces from <b>{STORY_ORDER.length}</b> projects</p>
        <p className="aw__hint">Click any piece to open it</p>
      </div>

      <div className="aw__wall">
        <div className="aw__grid">
          {TILES.map((t, i) => <Piece key={t.id} t={t} n={i + 1} onOpen={show} />)}
        </div>
      </div>

      <p className="aw__more">
        More small things live in the <Link href="/playground">Playground</Link>: click the objects around the studio.
      </p>

      <dialog
        ref={dlg} className="aw-dlg" aria-label={s ? s.title : "Artifact"}
        onClose={() => { if (open) close(); }}
        onClick={(e) => { if (e.target === dlg.current) close(); }}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).tagName === "VIDEO") return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {s && m && open && (
          <div className="aw-dlg__box" style={{ "--accent": s.accent } as CSSProperties}>
            <div className="aw-dlg__stage">
              <div className="aw-dlg__frame"><StageMedia m={m} title={s.title} /></div>
              {s.media.length > 1 && (
                <div className="aw-dlg__thumbs" role="group" aria-label="More from this project">
                  {s.media.map((x, i) => (
                    <button key={x.src} type="button" className={i === open.at ? "is-on" : ""} aria-pressed={i === open.at}
                      onClick={() => setOpen({ story: open.story, at: i })} aria-label={`Show ${i + 1} of ${s.media.length}: ${x.alt}`}>
                      <img src={x.type === "video" ? x.poster : x.src} alt="" loading="lazy" style={x.bg ? { background: x.bg } : undefined} />
                      {x.type === "video" && <span aria-hidden="true">▶</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="aw-dlg__text">
              <p className="aw-dlg__kind">{pad(idx + 1)} / {pad(STORY_ORDER.length)} · {s.kind}</p>
              <h2>{s.title}</h2>
              <p className="aw-dlg__meta">{s.meta}</p>
              <p className="aw-dlg__body">{s.text}</p>
              {s.links && (
                <p className="aw-dlg__links">
                  {s.links.map((l) => l.href.startsWith("/")
                    ? <Link key={l.href} href={l.href}>{l.label} <span aria-hidden="true">→</span></Link>
                    : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a>)}
                </p>
              )}
              <div className="aw-dlg__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous project">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next project">→</button>
              </div>
            </div>
            <button type="button" className="aw-dlg__x" onClick={close} aria-label="Close">×</button>
          </div>
        )}
      </dialog>
    </section>
  );
}

const CSS = `
.aw { background: var(--ink); color: var(--cream); padding: clamp(28px, 4vw, 56px) var(--gutter) clamp(64px, 8vw, 112px); }
.aw__bar { max-width: 1320px; margin: 0 auto clamp(18px, 2.4vw, 28px); display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap;
  font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,243,222,0.62); }
.aw__bar p { margin: 0; }
.aw__bar b { color: var(--cream); font-weight: 600; }
.aw__hint::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--bauhaus-yellow); margin-right: 8px; vertical-align: 1px; }

.aw__wall { max-width: 1320px; margin: 0 auto; container-type: inline-size; }
.aw__grid { --gap: clamp(6px, 0.9cqw, 12px); display: grid; gap: var(--gap);
  grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: calc((100cqw - 11 * var(--gap)) / 12); }

.aw__tile { position: relative; overflow: hidden; padding: 0; border: 0; margin: 0; cursor: zoom-in; background: #1b1b1b; color: inherit; font: inherit; text-align: left;
  grid-column: var(--c) / span var(--cs); grid-row: var(--r) / span var(--rs); border-radius: 3px; isolation: isolate; }
.aw__tile:focus-visible { outline: 3px solid var(--bauhaus-yellow); outline-offset: 3px; }
.aw__media { position: absolute; inset: 0; display: block; }
.aw__media > img, .aw__media > video { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.9s var(--rv-ease, ease), filter 0.5s; }
.aw__tile--contain .aw__media > img { object-fit: contain; padding: 4% 3%; box-sizing: border-box; }
.aw__tile:hover .aw__media > img, .aw__tile:hover .aw__media > video, .aw__tile:focus-visible .aw__media > img { transform: scale(1.035); }
.aw__tile--contain:hover .aw__media > img { transform: scale(1.02); }

.aw__chip { position: absolute; top: 10px; left: 10px; z-index: 2; display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px 4px 6px; border-radius: 99px;
  background: rgba(13,13,13,0.72); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: var(--cream); }
.aw__n--m { display: none; }
.aw__chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }

.aw__cap { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: 40px 14px 12px; display: flex; flex-direction: column; gap: 2px;
  background: linear-gradient(to top, rgba(13,13,13,0.88), rgba(13,13,13,0)); transform: translateY(101%); transition: transform 0.45s var(--rv-ease, ease); pointer-events: none; }
.aw__cap small { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.aw__cap b { font-family: var(--font-display); font-weight: 400; font-size: clamp(20px, 2.1cqw, 30px); line-height: 1; letter-spacing: 0.02em; color: var(--cream); }
.aw__tile:hover .aw__cap, .aw__tile:focus-visible .aw__cap { transform: none; }
@media (hover: none) { .aw__cap { transform: none; padding-top: 28px; } .aw__cap small { display: none; } }

/* Peru: the four ink plates, one at a time, on paper. */
.aw__plates { position: absolute; inset: 0; background: #F6F1E6; opacity: 0; transition: opacity 0.35s; }
.aw__plates.is-on { opacity: 1; }
.aw__plates img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.35s; }
.aw__plates img.is-on { opacity: 1; }
.aw__inks { position: absolute; top: 10px; right: 10px; z-index: 2; display: inline-flex; align-items: center; gap: 5px; padding: 5px 9px; border-radius: 99px;
  background: rgba(13,13,13,0.72); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.aw__inks i { width: 9px; height: 9px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(255,243,222,0.4); transition: transform 0.25s; }
.aw__inks i.is-on { transform: scale(1.45); box-shadow: 0 0 0 1.5px var(--cream); }
.aw__inks em { font-style: normal; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 10.5px; letter-spacing: 0.06em; color: var(--cream); margin-left: 4px; white-space: nowrap; }
@media (hover: none) { .aw__inks em { display: none; } }
@media (prefers-reduced-motion: reduce) { .aw__inks em { display: none; } }

.aw__more { max-width: 1320px; margin: clamp(28px, 4vw, 44px) auto 0; font-family: var(--font-body); font-size: 15px; color: rgba(255,243,222,0.72); }
.aw__more a { color: var(--bauhaus-yellow); text-decoration: underline; text-underline-offset: 3px; }

@media (max-width: 720px) {
  .aw__grid { --gap: 6px; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: calc((100cqw - 3 * var(--gap)) / 4); }
  .aw__tile { grid-column: auto / span var(--mc); grid-row: auto / span var(--mr); order: var(--mo); }
  .aw__n { display: none; } .aw__n--m { display: inline; }
  .aw__chip { top: 6px; left: 6px; font-size: 10px; padding: 3px 7px 3px 5px; }
  .aw__cap { padding: 24px 9px 7px; }
  .aw__cap b { font-size: 17px; }
  .aw__hint { display: none; }
}
@media (prefers-reduced-motion: reduce) { .aw__media > img, .aw__media > video, .aw__cap { transition: none; } }

/* Lightbox */
.aw-dlg { padding: 0; border: 0; background: transparent; max-width: none; max-height: none; width: 100vw; height: 100dvh; margin: 0; color: var(--cream); }
.aw-dlg::backdrop { background: rgba(8,8,8,0.88); backdrop-filter: blur(4px); }
.aw-dlg[open] { display: grid; place-items: center; }
.aw-dlg__box { position: relative; width: min(1240px, 94vw); height: min(840px, 90dvh); display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 360px);
  background: #121212; border-top: 6px solid var(--accent); box-shadow: 0 30px 80px rgba(0,0,0,0.5); animation: aw-in 0.35s var(--rv-ease, ease); }
@keyframes aw-in { from { opacity: 0; transform: translateY(16px) scale(0.985); } }
.aw-dlg__stage { min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 18px; background: #0a0a0a; }
.aw-dlg__frame { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.aw-dlg__frame img, .aw-dlg__frame video { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; display: block; }
.aw-dlg__thumbs { display: flex; gap: 8px; overflow-x: auto; flex: none; padding-bottom: 2px; }
.aw-dlg__thumbs button { position: relative; flex: none; width: 76px; height: 52px; padding: 0; border: 2px solid transparent; background: #1b1b1b; cursor: pointer; opacity: 0.6; transition: opacity 0.2s, border-color 0.2s; }
.aw-dlg__thumbs button:hover { opacity: 0.9; }
.aw-dlg__thumbs button.is-on { opacity: 1; border-color: var(--accent); }
.aw-dlg__thumbs img { width: 100%; height: 100%; object-fit: cover; display: block; }
.aw-dlg__thumbs span { position: absolute; inset: 0; display: grid; place-items: center; font-size: 13px; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.7); }
.aw-dlg__text { min-height: 0; overflow-y: auto; padding: 30px 28px 24px; display: flex; flex-direction: column; gap: 12px; }
.aw-dlg__kind { margin: 0; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11.5px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.aw-dlg__text h2 { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 3.4vw, 50px); line-height: 0.95; letter-spacing: 0.01em; }
.aw-dlg__meta { margin: 0; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; line-height: 1.55; color: rgba(255,243,222,0.6); }
.aw-dlg__body { margin: 4px 0 0; font-family: var(--font-body); font-size: 15.5px; line-height: 1.65; color: rgba(255,243,222,0.9); }
.aw-dlg__links { margin: 4px 0 0; display: flex; flex-wrap: wrap; gap: 8px; }
.aw-dlg__links a { display: inline-flex; gap: 6px; padding: 9px 14px; border: 2px solid var(--cream); color: var(--cream); font-family: var(--font-body); font-weight: 700; font-size: 13.5px; text-decoration: none; transition: background 0.2s, color 0.2s; }
.aw-dlg__links a:hover, .aw-dlg__links a:focus-visible { background: var(--cream); color: var(--ink); }
.aw-dlg__nav { margin-top: auto; padding-top: 16px; display: flex; gap: 8px; }
.aw-dlg__nav button, .aw-dlg__x { width: 44px; height: 44px; border: 2px solid rgba(255,243,222,0.35); background: transparent; color: var(--cream); font-size: 20px; line-height: 1; cursor: pointer; transition: border-color 0.2s, background 0.2s; }
.aw-dlg__nav button:hover, .aw-dlg__x:hover { border-color: var(--cream); background: rgba(255,243,222,0.08); }
.aw-dlg__x { position: absolute; top: 12px; right: 12px; font-size: 26px; z-index: 2; background: rgba(13,13,13,0.6); }
@media (max-width: 860px) {
  .aw-dlg__box { width: 100vw; height: 100dvh; grid-template-columns: 1fr; grid-template-rows: minmax(0, 58%) minmax(0, 1fr); border-top-width: 4px; }
  .aw-dlg__stage { padding: 52px 10px 10px; }
  .aw-dlg__thumbs button { width: 60px; height: 42px; }
  .aw-dlg__text { padding: 18px 18px 20px; gap: 10px; }
  .aw-dlg__x { top: 6px; right: 6px; }
}
@media (prefers-reduced-motion: reduce) { .aw-dlg__box { animation: none; } }
`;

/* Beat in Sync styles. Identity: a dark stage lit by heartbeat waves (pink → violet → cyan, the colours of our
 * projected waves) against warm notebook pages for the writing. Display type is the site's condensed face;
 * data (bpm, volts, counts, timestamps) is set in mono. Every animated thing has a reduced-motion fallback. */
export const BS_CSS = `
  .bs { --pulse: #F472B6; --violet: #A78BFA; --cyan: #22D3EE; --mint: #5EEAD4; --night: #0B0A12; --night-2: #14121F;
    --paper-1: #FFF6E8; --paper-2: #F3EADB; --line-d: rgba(240,237,230,0.14); --line-l: rgba(31,41,55,0.16);
    --ease: cubic-bezier(0.22,1,0.36,1); background: var(--night); }
  .bs a { color: inherit; }
  .bs :focus-visible { outline: 3px solid var(--cyan); outline-offset: 3px; }
  .bs .bs-sec--paper :focus-visible, .bs .bs-sec--cream :focus-visible { outline-color: #2563EB; }

  /* type */
  .bs-k { margin: 0 0 12px; font: 600 12px/1.3 var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: var(--pulse); }
  .bs-sec--paper .bs-k, .bs-sec--cream .bs-k { color: #BE185D; }
  .bs-h1 { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(68px, 11.5vw, 176px); line-height: 0.84; letter-spacing: 0.005em; text-transform: uppercase; color: var(--cream); }
  .bs-h1 span { display: inline-block; font-size: 0.42em; vertical-align: 0.62em; margin: 0 0.06em; padding: 0.02em 0.18em; border: 2px solid var(--pulse); color: var(--pulse); border-radius: 999px; line-height: 1; }
  .bs-h2 { margin: 0 0 16px; font-family: var(--font-display); font-weight: 400; font-size: clamp(38px, 5.4vw, 74px); line-height: 0.94; text-transform: uppercase; max-width: 18ch; }
  .bs-h3 { margin: clamp(40px, 5vw, 64px) 0 10px; font: 800 clamp(19px, 1.7vw, 23px)/1.3 var(--font-body); }
  .bs-lede, .bs-p { margin: 0 0 18px; max-width: 68ch; font: 400 clamp(16px, 1.3vw, 19px)/1.65 var(--font-body); }
  .bs-sec--ink .bs-lede, .bs-sec--stage .bs-lede, .bs-sec--ink .bs-p, .bs-sec--stage .bs-p { color: rgba(240,237,230,0.82); }
  .bs-head { margin-bottom: clamp(24px, 3vw, 40px); }
  .bs-link { font-weight: 700; text-decoration: underline; text-decoration-color: var(--cyan); text-decoration-thickness: 2px; text-underline-offset: 4px; transition: color .15s; }
  .bs-link:hover { color: var(--cyan); }

  /* buttons */
  .bs-btn { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 12px 22px; border: 2px solid var(--cream); border-radius: 999px; background: transparent; color: var(--cream);
    text-decoration: none; font: 800 13px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; transition: transform .15s var(--ease), box-shadow .15s, background .15s, color .15s; }
  .bs-btn:hover { background: var(--cream); color: var(--night); transform: translateY(-2px); box-shadow: 0 8px 0 -2px var(--pulse); }
  .bs-btn:active { transform: translateY(1px); box-shadow: none; }
  .bs-btn--solid { background: var(--pulse); border-color: var(--pulse); color: var(--night); }
  .bs-btn--solid:hover { background: #fff; border-color: #fff; box-shadow: 0 8px 0 -2px var(--cyan); }

  /* sections */
  .bs-sec { position: relative; padding: clamp(64px, 9vw, 128px) var(--gutter); scroll-margin-top: calc(var(--site-nav-h) + 56px); }
  .bs-sec__inner { max-width: 1200px; margin: 0 auto; }
  .bs-sec--ink { background: var(--night); color: var(--cream); }
  .bs-sec--stage { background: radial-gradient(120% 80% at 50% 0%, #241a3d 0%, var(--night) 60%); color: var(--cream); }
  .bs-sec--paper { background: var(--paper-1); color: var(--charcoal); }
  .bs-sec--cream { background: var(--paper-2); color: var(--charcoal); }
  .bs-gap { margin-top: clamp(18px, 2.4vw, 28px); }

  /* motif: heartbeat line that draws with scroll */
  .bs-rule { position: relative; height: 44px; margin: 0 0 clamp(18px, 2.4vw, 28px); }
  .bs-rule svg { width: 100%; height: 100%; overflow: visible; display: block; }
  .bs-rule__base { stroke: var(--line-d); stroke-width: 1; fill: none; vector-effect: non-scaling-stroke; }
  .bs-rule--light .bs-rule__base { stroke: var(--line-l); }
  .bs-rule__beat { fill: none; stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 6px currentColor); }
  .bs-rule--light .bs-rule__beat { stroke: #BE185D !important; filter: none; }
  .bs-rule__label { position: absolute; right: 0; top: -6px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; }
  .bs-rule--light .bs-rule__label { color: #9D174D !important; }

  /* reveal */
  .bs-rv { opacity: 0; transform: translateY(26px); transition: opacity .7s var(--ease) var(--d, 0ms), transform .7s var(--ease) var(--d, 0ms); }
  .bs-rv.is-in { opacity: 1; transform: none; }
  @media (prefers-reduced-motion: reduce) { .bs-rv { opacity: 1; transform: none; transition: none; } }

  /* ── opening screen ── */
  .bs-hero { position: relative; overflow: hidden; color: var(--cream); padding: calc(var(--site-nav-h) + clamp(28px, 4vw, 52px)) var(--gutter) clamp(48px, 6vw, 80px);
    background: radial-gradient(70% 60% at 85% 20%, rgba(167,139,250,0.22), transparent 60%), radial-gradient(60% 50% at 10% 90%, rgba(244,114,182,0.18), transparent 60%), var(--night); }
  .bs-hero__inner { max-width: 1200px; margin: 0 auto; }
  .bs-hero .crumbs { color: var(--cream); }
  .bs-hero__grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: clamp(28px, 5vw, 72px); align-items: center; margin-top: clamp(18px, 3vw, 36px); }
  @media (max-width: 900px) { .bs-hero__grid { grid-template-columns: 1fr; } }
  .bs-k--hero { color: rgba(240,237,230,0.65); }
  .bs-hero__lede { margin: clamp(18px, 2.4vw, 28px) 0 0; max-width: 30ch; font: 500 clamp(20px, 2.1vw, 28px)/1.4 var(--font-body); color: rgba(240,237,230,0.9); }
  .bs-hero__lede b { color: var(--pulse); }
  .bs-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(22px, 3vw, 34px); }
  .bs-hero__progress { display: flex; align-items: center; gap: 12px; margin: 18px 0 0; font: 500 13px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.7); }
  .bs-hero__progress i { display: inline-flex; gap: 5px; }
  .bs-hero__progress i b { width: 30px; height: 6px; border-radius: 3px; background: rgba(240,237,230,0.18); }
  .bs-hero__progress i b.on { background: linear-gradient(90deg, var(--pulse), var(--violet)); }
  .bs-hero__art { position: relative; }
  .bs-hero__art figure { margin: 0; border-radius: 22px; overflow: hidden; box-shadow: 0 30px 80px -20px rgba(244,114,182,0.45); }
  .bs-hero__art img { width: 100%; aspect-ratio: 1556 / 1011; object-fit: cover; display: block; }
  .bs-hero__art figcaption { position: absolute; left: 14px; bottom: 14px; padding: 5px 10px; border-radius: 999px; background: rgba(11,10,18,0.7); font: 500 11px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.85); }
  .bs-hero__clip { position: absolute; right: -18px; top: -26px; width: 40%; border-radius: 16px; overflow: hidden; border: 3px solid var(--night); box-shadow: 0 18px 40px rgba(0,0,0,0.5); }
  .bs-hero__clip .cs-video { aspect-ratio: 16 / 9; }
  .bs-hero__clip span { position: absolute; left: 8px; bottom: 8px; padding: 3px 8px; border-radius: 999px; background: rgba(11,10,18,0.75); font: 500 10px var(--font-geist-mono), monospace; }
  @media (max-width: 900px) { .bs-hero__clip { right: 10px; top: -20px; width: 44%; } }

  .bs-pulse { position: relative; margin: clamp(48px, 6vw, 80px) 0 0; height: clamp(170px, 22vw, 260px); border-top: 1px solid var(--line-d); border-bottom: 1px solid var(--line-d); }
  .bs-pulse svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .bs-pulse__trace { fill: none; stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
  .bs-pulse__trace--0 { filter: drop-shadow(0 0 8px rgba(244,114,182,0.8)); }
  .bs-pulse__trace--1 { opacity: 0.75; stroke-width: 2; }
  .bs-pulse__trace--2 { opacity: 0.55; stroke-width: 1.6; }
  .bs-pulse__ui { position: absolute; left: 0; bottom: 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; }
  .bs-tap { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 10px 20px; border: 2px solid var(--pulse); border-radius: 999px; background: rgba(11,10,18,0.7);
    color: var(--cream); font: 800 13px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transition: transform .1s, background .15s; backdrop-filter: blur(6px); }
  .bs-tap span { color: var(--pulse); font-size: 18px; transition: transform .12s; }
  .bs-tap:hover { background: rgba(244,114,182,0.18); }
  .bs-tap:active, .bs-tap.is-hit { transform: scale(0.96); }
  .bs-tap.is-hit span { transform: scale(1.45); }
  .bs-pulse__bpm { margin: 0; padding: 6px 12px; border-radius: 999px; background: rgba(11,10,18,0.7); font: 500 13px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.75); }
  .bs-pulse__bpm b { font-size: 20px; color: var(--cream); }

  .bs-how { list-style: none; padding: 0; margin: clamp(28px, 4vw, 44px) 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 760px) { .bs-how { grid-template-columns: 1fr; } }
  .bs-how li { padding: 18px 0 0; border-top: 1px solid var(--line-d); display: grid; gap: 6px; }
  .bs-how span { font: 600 13px var(--font-geist-mono), monospace; }
  .bs-how b { font-family: var(--font-display); font-weight: 400; font-size: clamp(26px, 2.6vw, 34px); text-transform: uppercase; line-height: 1; }
  .bs-how p { margin: 0; font: 15px/1.55 var(--font-body); color: rgba(240,237,230,0.75); }
  .bs-meta { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; margin: clamp(36px, 5vw, 56px) 0 0; border-top: 1px solid var(--line-d); }
  .bs-meta > div { padding: 16px 16px 0 0; }
  .bs-meta dt { margin: 0 0 6px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(240,237,230,0.5); }
  .bs-meta dd { margin: 0; font: 14px/1.5 var(--font-body); color: rgba(240,237,230,0.88); }
  @media (max-width: 860px) { .bs-meta { grid-template-columns: 1fr 1fr; row-gap: 12px; } }

  /* ── check-in stepper ── */
  .bs-step { background: var(--night-2); color: var(--cream); padding: clamp(48px, 7vw, 88px) var(--gutter) clamp(36px, 5vw, 56px); border-top: 1px solid var(--line-d); }
  .bs-step__inner { max-width: 1200px; margin: 0 auto; }
  .bs-step__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px 32px; margin-bottom: clamp(22px, 3vw, 34px); }
  .bs-step__eyebrow { margin: 0 0 10px; font: 600 12px var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: var(--pulse); }
  .bs-step__title { margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(32px, 4.2vw, 56px); line-height: 0.95; text-transform: uppercase; max-width: 24ch; }
  .bs-step__hint { margin: 0; display: flex; align-items: center; gap: 12px; font: 15px var(--font-body); color: rgba(240,237,230,0.8); }
  .bs-step__tap { position: relative; width: 14px; height: 14px; border-radius: 50%; background: var(--pulse); flex-shrink: 0; }
  .bs-step__tap::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid var(--pulse); animation: bs-ping 1.6s ease-out infinite; }
  @keyframes bs-ping { from { transform: scale(0.6); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
  .bs-step__track { position: relative; height: 6px; margin: 0 0 18px; border-radius: 3px; background: rgba(240,237,230,0.12); overflow: hidden; }
  .bs-step__track span { position: absolute; inset: 0 auto 0 0; width: var(--fill); background: linear-gradient(90deg, var(--pulse), var(--violet), var(--cyan)); }
  .bs-step__cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.8vw, 22px); }
  @media (max-width: 860px) { .bs-step__cards { grid-template-columns: 1fr; } }
  .bs-card { position: relative; display: grid; gap: 8px; align-content: start; text-align: left; padding: 22px 22px 18px 76px; min-height: 180px; cursor: pointer; border-radius: 18px;
    background: rgba(240,237,230,0.04); color: var(--cream); border: 2px solid rgba(240,237,230,0.2); transition: transform .2s var(--ease), box-shadow .2s, border-color .2s, background .2s; }
  .bs-card.is-soon { border-style: dashed; }
  .bs-card:hover { transform: translateY(-4px); border-color: var(--cream); box-shadow: 0 14px 0 -6px rgba(240,237,230,0.25); background: rgba(240,237,230,0.08); }
  .bs-card:active { transform: translateY(0); box-shadow: none; }
  .bs-card.is-on { background: var(--cream); color: var(--night); border-color: var(--cream); box-shadow: 0 14px 0 -6px var(--pulse); transform: translateY(-4px); }
  .bs-card:focus-visible { outline: 3px solid var(--cyan); outline-offset: 4px; }
  .bs-card__dot { position: absolute; left: 20px; top: 20px; width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; font: 700 16px var(--font-geist-mono), monospace; background: rgba(240,237,230,0.12); color: var(--cream); }
  .bs-card.is-live .bs-card__dot { background: var(--pulse); color: var(--night); }
  .bs-card.is-on .bs-card__dot { background: var(--night); color: var(--pulse); }
  .bs-card__top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  .bs-card__label { font: 600 12px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.75; }
  .bs-card__pill { padding: 3px 9px; border-radius: 999px; font: 800 10px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; border: 1.5px solid currentColor; opacity: 0.7; }
  .bs-card.is-live .bs-card__pill { background: var(--pulse); border-color: var(--pulse); color: var(--night); opacity: 1; }
  .bs-card.is-new .bs-card__pill { background: var(--cyan); border-color: var(--cyan); animation: bs-glow 2.4s ease-in-out infinite; }
  @keyframes bs-glow { 50% { box-shadow: 0 0 0 5px rgba(34,211,238,0.25); } }
  .bs-card__title { font-family: var(--font-display); font-weight: 400; font-size: clamp(26px, 2.6vw, 34px); line-height: 1; text-transform: uppercase; }
  .bs-card__teaser { font: 14.5px/1.5 var(--font-body); opacity: 0.8; }
  .bs-card__foot { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; padding-top: 12px; border-top: 1px solid rgba(127,127,127,0.35); font: 700 12px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .bs-card__foot > span:first-child { opacity: 0.65; }
  .bs-card__go { display: inline-flex; align-items: center; gap: 8px; }
  .bs-card__go i { font-style: normal; display: inline-block; transition: transform .18s; }
  .bs-card:hover .bs-card__go i { transform: translateX(4px); }
  .bs-card.is-on .bs-card__go i { animation: bs-nudge 1.4s ease-in-out infinite; }
  @keyframes bs-nudge { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px); } }

  /* now viewing bar (sticky, with section links) */
  .bs-panel__bar { position: sticky; top: var(--site-nav-h); z-index: 30; background: var(--pulse); color: var(--night); padding: 0 var(--gutter); }
  .bs-panel__bar-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; gap: 14px; min-height: 48px; font: 13px var(--font-body); }
  .bs-panel__now { font: 600 10px var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.7; white-space: nowrap; }
  .bs-panel__bar-inner > b { font-weight: 800; white-space: nowrap; }
  .bs-panel__links { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; flex: 1; min-width: 0; }
  .bs-panel__links::-webkit-scrollbar { display: none; }
  .bs-panel__links a { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 6px 10px; border-radius: 999px; text-decoration: none; font-weight: 700; font-size: 12px; transition: background .15s; }
  .bs-panel__links a span { font: 600 10px var(--font-geist-mono), monospace; opacity: 0.6; }
  .bs-panel__links a:hover { background: rgba(11,10,18,0.12); }
  .bs-panel__links a:active { background: rgba(11,10,18,0.22); }
  .bs-panel__bar :focus-visible { outline-color: var(--night); outline-offset: 1px; }
  .bs-panel__count { margin-left: auto; font-family: var(--font-geist-mono), monospace; white-space: nowrap; }
  @media (max-width: 760px) { .bs-panel__now, .bs-panel__bar-inner > b { display: none; } }

  .bs-pager { background: var(--night-2); padding: clamp(36px, 5vw, 56px) var(--gutter); }
  .bs-pager__inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media (max-width: 640px) { .bs-pager__inner { grid-template-columns: 1fr; } }
  .bs-pager__btn { display: grid; gap: 6px; text-align: left; padding: 18px 22px; border-radius: 16px; background: transparent; color: var(--cream); border: 2px solid rgba(240,237,230,0.3); cursor: pointer; transition: transform .15s var(--ease), border-color .15s, background .15s; }
  .bs-pager__btn--next { grid-column: 2; text-align: right; background: var(--cream); color: var(--night); border-color: var(--cream); }
  @media (max-width: 640px) { .bs-pager__btn--next { grid-column: 1; } }
  .bs-pager__btn:hover { transform: translateY(-3px); border-color: var(--pulse); }
  .bs-pager__btn:active { transform: none; }
  .bs-pager__btn small { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.7; }
  .bs-pager__btn b { font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2.4vw, 30px); text-transform: uppercase; line-height: 1; }
  .bs-empty { min-height: 40vh; background: var(--paper-1); color: var(--charcoal); }
  .bs-empty .cs-status { margin: 0 0 18px; color: #BE185D; }
  .bs-planned { list-style: none; padding: 0; margin: 20px 0 0; display: grid; gap: 12px; max-width: 760px; counter-reset: plan; }
  .bs-planned li { counter-increment: plan; position: relative; padding: 16px 18px 16px 58px; border: 2px dashed var(--line-l); border-radius: 14px; font: 16px/1.55 var(--font-body); }
  .bs-planned li::before { content: counter(plan, decimal-leading-zero); position: absolute; left: 18px; top: 16px; font: 700 13px var(--font-geist-mono), monospace; color: #BE185D; }

  /* ── shared media ── */
  .bs-clip { margin: 0; }
  .bs-clip__media { position: relative; border-radius: 16px; overflow: hidden; background: #000; border: 1px solid var(--line-d); }
  .bs-clip__media .cs-video { aspect-ratio: 16 / 9; object-fit: cover; }
  .bs-clip.is-natural .bs-clip__media .cs-video { aspect-ratio: auto; object-fit: contain; display: block; width: 100%; }
  .bs-clip video::cue { font: 600 16px/1.4 var(--font-body), sans-serif; background: rgba(11,10,18,0.78); color: #fff; }
  .bs-clip__tag { position: absolute; left: 10px; top: 10px; padding: 3px 9px; border-radius: 999px; background: rgba(11,10,18,0.7); color: var(--cream); font: 500 10px var(--font-geist-mono), monospace; pointer-events: none; }
  .bs-clip figcaption, .bs-shot figcaption, .bs-tile figcaption, .bs-slide figcaption { margin-top: 10px; font: 14px/1.55 var(--font-body); color: rgba(240,237,230,0.72); }
  .bs-sec--paper .bs-slide figcaption, .bs-sec--cream .bs-slide figcaption { color: rgba(31,41,55,0.7); }
  .bs-clip figcaption b, .bs-shot figcaption b, .bs-tile figcaption b { color: var(--cream); }
  .bs-slide { margin: clamp(28px, 4vw, 44px) 0 0; }
  .bs-slide img { width: 100%; display: block; border-radius: 14px; border: 1px solid var(--line-l); background: #fff; }
  .bs-shot { margin: 0; }
  .bs-shot img { width: 100%; display: block; border-radius: 14px; border: 1px solid var(--line-d); }

  /* annotated image */
  .bs-ann { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: clamp(18px, 3vw, 36px); align-items: start; }
  @media (max-width: 860px) { .bs-ann { grid-template-columns: 1fr; } }
  .bs-ann__img { position: relative; border-radius: 16px; overflow: hidden; background: #000; }
  .bs-ann.is-light .bs-ann__img { background: #fff; border: 1px solid var(--line-l); }
  .bs-ann__img img { width: 100%; display: block; }
  .bs-ann__dot { position: absolute; transform: translate(-50%, -50%); width: 36px; height: 36px; border-radius: 50%; border: 2px solid #fff; background: rgba(11,10,18,0.75); color: #fff; font: 700 14px var(--font-geist-mono), monospace; cursor: pointer; transition: transform .15s var(--ease), background .15s; }
  .bs-ann__dot::after { content: ""; position: absolute; inset: -7px; border-radius: 50%; border: 2px solid var(--pulse); opacity: 0; }
  .bs-ann__dot:hover { transform: translate(-50%, -50%) scale(1.12); }
  .bs-ann__dot.is-on { background: var(--pulse); color: var(--night); border-color: var(--pulse); }
  .bs-ann__dot.is-on::after { opacity: 1; animation: bs-ping 1.6s ease-out infinite; }
  .bs-ann.is-light .bs-ann__dot { border-color: #9D174D; background: #fff; color: #9D174D; }
  .bs-ann.is-light .bs-ann__dot.is-on { background: #BE185D; color: #fff; }
  .bs-ann__list { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  .bs-ann__list button { width: 100%; display: grid; grid-template-columns: 34px 1fr; gap: 12px; align-items: start; text-align: left; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--line-d); background: transparent; color: inherit; cursor: pointer; transition: background .15s, border-color .15s; }
  .bs-ann.is-light .bs-ann__list button { border-color: var(--line-l); }
  .bs-ann__list button:hover { background: rgba(244,114,182,0.08); }
  .bs-ann__list button[aria-pressed="true"] { border-color: var(--pulse); background: rgba(244,114,182,0.12); }
  .bs-ann__list b { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: rgba(127,127,127,0.18); font: 700 13px var(--font-geist-mono), monospace; }
  .bs-ann__list button[aria-pressed="true"] b { background: var(--pulse); color: var(--night); }
  .bs-ann__list span { font: 14.5px/1.5 var(--font-body); opacity: 0.85; }
  .bs-ann__list strong { display: block; font-size: 16px; opacity: 1; margin-bottom: 2px; }

  /* ── check-in 1 ── */
  .bs-goal { display: grid; gap: clamp(24px, 3vw, 40px); }
  .bs-goal__side { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: clamp(18px, 3vw, 36px); align-items: start; }
  @media (max-width: 860px) { .bs-goal__side { grid-template-columns: 1fr; } }
  .bs-goal__side .bs-slide { margin: 0; }
  .bs-human { padding: 20px 22px; border-radius: 16px; background: #EDE4F7; border: 2px solid #7C5CBF; }
  .bs-human small { display: block; margin-bottom: 8px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: #5B3FA0; }
  .bs-human ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font: 16px/1.55 var(--font-body); }

  .bs-build__meter { position: sticky; top: calc(var(--site-nav-h) + 56px); z-index: 5; display: flex; align-items: center; gap: 14px; margin: 0 0 18px; padding: 10px 16px; border-radius: 999px; background: rgba(243,234,219,0.94); backdrop-filter: blur(6px); border: 1px solid var(--line-l); font: 600 12px var(--font-geist-mono), monospace; }
  .bs-build__meter > span { text-transform: uppercase; letter-spacing: 0.12em; white-space: nowrap; }
  .bs-build__meter i { flex: 1; height: 8px; border-radius: 4px; background: rgba(31,41,55,0.12); overflow: hidden; }
  .bs-build__meter i b { display: block; height: 100%; background: linear-gradient(90deg, #BE185D, #7C3AED); transition: width .12s linear; }
  .bs-build__meter em { font-style: normal; white-space: nowrap; color: rgba(31,41,55,0.7); }
  @media (max-width: 560px) { .bs-build__meter > span { display: none; } }
  .bs-photos { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 16px); }
  .bs-photos li { display: grid; gap: 8px; align-content: start; }
  .bs-photos li.is-wide { grid-column: span 2; }
  .bs-photos button { padding: 0; border: 0; border-radius: 12px; background: #000; cursor: zoom-in; overflow: hidden; aspect-ratio: 3 / 4; transition: transform .2s var(--ease), box-shadow .2s; }
  .bs-photos li.is-wide button { aspect-ratio: auto; height: 100%; }
  .bs-photos button:hover { transform: translateY(-3px); box-shadow: 0 10px 0 -4px #BE185D; }
  .bs-photos button:active { transform: none; box-shadow: none; }
  .bs-photos img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s var(--ease); }
  .bs-photos button:hover img { transform: scale(1.04); }
  .bs-photos span { font: 13px/1.4 var(--font-body); color: rgba(31,41,55,0.75); }
  @media (max-width: 760px) { .bs-photos { grid-template-columns: 1fr 1fr; } .bs-photos li.is-wide button { aspect-ratio: 4 / 3; height: auto; } }
  .bs-lightbox { padding: 0; border: 0; background: transparent; max-width: min(1200px, 94vw); max-height: 94vh; }
  .bs-lightbox::backdrop { background: rgba(11,10,18,0.9); }
  .bs-lightbox figure { margin: 0; display: grid; gap: 10px; }
  .bs-lightbox img { max-width: 100%; max-height: 80vh; object-fit: contain; display: block; margin: 0 auto; border-radius: 10px; }
  .bs-lightbox figcaption { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--cream); font: 14px var(--font-body); }
  .bs-lightbox__btns { display: flex; gap: 8px; }
  .bs-lightbox__btns button { width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--cream); background: none; color: var(--cream); font-size: 16px; cursor: pointer; }
  .bs-lightbox__btns button:hover { background: var(--cream); color: var(--night); }

  .bs-reels { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 16px); }
  @media (max-width: 1000px) { .bs-reels { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .bs-reels { grid-template-columns: 1fr 1fr; } }
  .bs-reels li { display: grid; gap: 8px; }
  .bs-reels .cs-video { aspect-ratio: 9 / 19; object-fit: cover; border-radius: 12px; border: 1px solid var(--line-d); }
  .bs-reels span { font: 12px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.7); }

  .bs-robots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 860px) { .bs-robots { grid-template-columns: 1fr; } }
  .bs-tile { margin: 0; }
  .bs-tile__media { border-radius: 16px; overflow: hidden; background: #000; aspect-ratio: 9 / 14; transition: transform .25s var(--ease); }
  .bs-tile__media .cs-video, .bs-tile__media img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .bs-tile:hover .bs-tile__media { transform: translateY(-4px); }
  @media (max-width: 860px) { .bs-tile__media { aspect-ratio: 4 / 5; } }

  .bs-sig { border-radius: 18px; background: var(--night); color: var(--cream); padding: clamp(16px, 2.4vw, 28px); transition: box-shadow .3s; }
  .bs-sig.is-raw { box-shadow: 0 0 0 3px rgba(248,113,113,0.6); }
  .bs-sig.is-safe { box-shadow: 0 0 0 3px rgba(94,234,212,0.6); }
  .bs-sig__chart { position: relative; }
  .bs-sig__chart svg { width: 100%; height: auto; display: block; }
  .bs-sig__band { fill: rgba(94,234,212,0.12); }
  .bs-sig__grid { stroke: rgba(240,237,230,0.1); stroke-width: 1; }
  .bs-sig__grid.is-edge { stroke: rgba(94,234,212,0.5); stroke-dasharray: 6 6; }
  .bs-sig__tick { fill: rgba(240,237,230,0.5); font: 500 13px var(--font-geist-mono), monospace; }
  .bs-sig__trace { fill: none; stroke-width: 2.5; stroke-linejoin: round; transition: stroke .3s; }
  .is-raw .bs-sig__trace { stroke: #F87171; } .is-safe .bs-sig__trace { stroke: var(--mint); }
  .bs-sig__bandlabel { position: absolute; right: 8px; top: 40%; padding: 3px 8px; border-radius: 999px; background: rgba(11,10,18,0.8); font: 500 11px var(--font-geist-mono), monospace; color: var(--mint); }
  .bs-sig__ctl { display: grid; grid-template-columns: 1fr auto; gap: 8px 18px; align-items: center; margin-top: 14px; }
  .bs-sig__ctl label { grid-column: 1; display: flex; justify-content: space-between; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(240,237,230,0.7); }
  .bs-sig__ctl input { grid-column: 1; width: 100%; accent-color: var(--pulse); min-height: 32px; }
  .bs-sig__btns { grid-column: 2; grid-row: 1 / span 2; display: flex; gap: 8px; }
  .bs-sig__btns button { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 2px solid rgba(240,237,230,0.4); background: none; color: var(--cream); font: 800 12px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; }
  .bs-sig__btns button:hover { border-color: var(--cream); }
  .bs-sig__btns button[aria-pressed="true"] { background: var(--cream); color: var(--night); border-color: var(--cream); }
  @media (max-width: 560px) { .bs-sig__ctl { grid-template-columns: 1fr; } .bs-sig__btns { grid-column: 1; grid-row: auto; } }
  .bs-sig__status { margin: 12px 0 0; display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: baseline; font: 15px var(--font-body); }
  .is-raw .bs-sig__status b { color: #F87171; } .is-safe .bs-sig__status b { color: var(--mint); }
  .bs-sig__status span { font-family: var(--font-geist-mono), monospace; font-size: 13px; color: rgba(240,237,230,0.7); }
  .bs-chain { list-style: none; padding: 0; margin: clamp(24px, 3vw, 36px) 0 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  .bs-chain li { padding: 16px; border-radius: 14px; background: #fff; border: 1px solid var(--line-l); display: grid; gap: 6px; align-content: start; }
  .bs-chain__n { justify-self: start; padding: 2px 8px; border-radius: 999px; background: var(--c); color: var(--night); font: 700 11px var(--font-geist-mono), monospace; }
  .bs-chain b { font: 800 15px var(--font-body); }
  .bs-chain li > span:last-child { font: 14px/1.5 var(--font-body); color: rgba(31,41,55,0.8); }
  @media (max-width: 1000px) { .bs-chain { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 520px) { .bs-chain { grid-template-columns: 1fr; } }

  /* reflection */
  .bs-qa { margin: 0; display: grid; border-top: 2px solid var(--charcoal); max-width: 1040px; }
  .bs-qa__row { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr); gap: clamp(14px, 3vw, 44px); padding: 26px 0; border-bottom: 1px solid var(--line-l); }
  @media (max-width: 800px) { .bs-qa__row { grid-template-columns: 1fr; gap: 8px; } }
  .bs-qa dt { font: 800 18px/1.4 var(--font-body); }
  .bs-qa dt span { display: block; margin-bottom: 6px; font: 600 12px var(--font-geist-mono), monospace; color: #BE185D; }
  .bs-qa dd { margin: 0; }
  .bs-qa dd p { margin: 0 0 14px; font: 16.5px/1.75 var(--font-body); }
  .bs-qa dd p:last-child { margin-bottom: 0; }
  .bs-qa dd ul { margin: 0 0 14px; padding-left: 0; list-style: none; display: grid; gap: 8px; }
  .bs-qa dd li { position: relative; padding-left: 24px; font: 16px/1.6 var(--font-body); }
  .bs-qa dd li::before { content: "♥"; position: absolute; left: 0; color: #BE185D; font-size: 13px; top: 2px; }

  /* ── check-in 2 ── */
  .bs-fb { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.8vw, 20px); }
  @media (max-width: 860px) { .bs-fb { grid-template-columns: 1fr; } }
  .bs-fb a { display: grid; gap: 8px; height: 100%; padding: 20px 22px; border-radius: 16px; background: #fff; border: 1px solid var(--line-l); border-top: 6px solid var(--c); text-decoration: none; transition: transform .18s var(--ease), box-shadow .18s; }
  .bs-fb a:hover { transform: translateY(-4px); box-shadow: 0 12px 0 -5px var(--c); }
  .bs-fb a:active { transform: none; box-shadow: none; }
  .bs-fb small { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  .bs-fb b { font: 800 19px/1.3 var(--font-body); }
  .bs-fb span { font: 15px/1.55 var(--font-body); color: rgba(31,41,55,0.82); }
  .bs-fb em { font-style: normal; font: 700 12px var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: #BE185D; }

  .bs-pipe { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.25fr); gap: clamp(12px, 2vw, 24px); align-items: center; margin-bottom: clamp(24px, 3vw, 36px); }
  .bs-pipe__step { margin: 0; }
  .bs-pipe__step img { width: 100%; display: block; border-radius: 14px; aspect-ratio: 16 / 10; object-fit: cover; border: 1px solid var(--line-d); }
  .bs-pipe__step span { display: block; margin-top: 8px; font: 500 12px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.7); }
  .bs-pipe__arrow { font-size: 34px; color: var(--cyan); }
  @media (max-width: 700px) { .bs-pipe { grid-template-columns: 1fr; } .bs-pipe__arrow { transform: rotate(90deg); justify-self: center; } }
  .bs-next { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 22px; padding: 14px 18px; border-radius: 14px; border: 1px dashed rgba(34,211,238,0.5); }
  .bs-next b { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cyan); }
  .bs-next ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .bs-next li { padding: 5px 12px; border-radius: 999px; background: rgba(34,211,238,0.12); font: 14px var(--font-body); }
  .bs-chips { list-style: none; padding: 0; margin: clamp(22px, 3vw, 32px) 0 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .bs-chips li { padding: 8px 14px; border-radius: 999px; border: 1.5px solid #9D174D; color: #9D174D; font: 700 13px var(--font-body); }
  .bs-chips li::before { content: "○ "; }

  .bs-rail { position: sticky; top: calc(var(--site-nav-h) + 48px); z-index: 25; background: rgba(20,18,31,0.94); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line-d); padding: 0 var(--gutter); }
  .bs-rail__inner { position: relative; max-width: 1200px; margin: 0 auto; display: flex; align-items: center; gap: 16px; min-height: 52px; }
  .bs-rail__k { font: 600 10px var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(240,237,230,0.55); white-space: nowrap; }
  .bs-rail ol { list-style: none; margin: 0; padding: 0; display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; }
  .bs-rail ol::-webkit-scrollbar { display: none; }
  .bs-rail a { display: inline-flex; align-items: center; gap: 8px; min-height: 36px; padding: 6px 12px; border-radius: 999px; text-decoration: none; color: rgba(240,237,230,0.6); font: 700 13px var(--font-body); white-space: nowrap; transition: color .2s, background .2s; }
  .bs-rail a span { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid currentColor; font: 700 11px var(--font-geist-mono), monospace; }
  .bs-rail a:hover { color: var(--cream); background: rgba(240,237,230,0.08); }
  .bs-rail li.is-done a { color: rgba(240,237,230,0.85); }
  .bs-rail li.is-done a span { background: var(--c); border-color: var(--c); color: var(--night); }
  .bs-rail li.is-on a { color: var(--night); background: var(--c); }
  .bs-rail li.is-on a span { border-color: var(--night); }
  .bs-rail__bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(240,237,230,0.08); }
  .bs-rail__bar b { display: block; height: 100%; transform-origin: left; background: linear-gradient(90deg, var(--cyan), var(--pulse), var(--violet), var(--mint)); }
  @media (max-width: 760px) { .bs-rail__k { display: none; } .bs-rail { position: relative; top: auto; } }

  .bs-modes { list-style: none; padding: 0; margin: 0 0 8px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 760px) { .bs-modes { grid-template-columns: 1fr; } }
  .bs-modes li { padding: 18px 20px; border-radius: 16px; border: 1px solid var(--line-d); background: rgba(240,237,230,0.04); display: grid; gap: 6px; }
  .bs-modes li > span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--c); color: var(--night); font: 700 13px var(--font-geist-mono), monospace; }
  .bs-modes b { font: 800 17px var(--font-body); }
  .bs-modes p { margin: 0; font: 14.5px/1.5 var(--font-body); color: rgba(240,237,230,0.75); }
  .bs-quote { margin: clamp(32px, 4vw, 48px) 0 0; padding: 4px 0 4px clamp(18px, 2vw, 28px); border-left: 4px solid var(--violet); max-width: 860px; }
  .bs-quote p { margin: 0; font: 700 clamp(20px, 2.2vw, 28px)/1.4 var(--font-body); }
  .bs-quote cite { display: block; margin-top: 10px; font: normal 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--violet); }

  .bs-vr { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: clamp(18px, 3vw, 32px); align-items: start; }
  @media (max-width: 900px) { .bs-vr { grid-template-columns: 1fr; } }
  .bs-vr__side { display: grid; gap: 14px; }
  .bs-inspo { display: grid; gap: 6px; padding: 18px 20px; border-radius: 16px; border: 1px solid rgba(94,234,212,0.4); background: rgba(94,234,212,0.06); text-decoration: none; transition: transform .18s var(--ease), background .18s; }
  .bs-inspo:hover { transform: translateY(-3px); background: rgba(94,234,212,0.12); }
  .bs-inspo:active { transform: none; }
  .bs-inspo small { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--mint); }
  .bs-inspo b { font: 800 17px var(--font-body); }
  .bs-inspo span { font: 14px/1.5 var(--font-body); color: rgba(240,237,230,0.75); }
  .bs-inspo em { font-style: normal; font: 700 12px var(--font-geist-mono), monospace; color: var(--mint); }
  .bs-inspo--alt { grid-template-columns: 1fr auto; align-items: center; }
  .bs-inspo--alt small { grid-column: 1 / -1; }
  .bs-shift { display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; margin-top: clamp(32px, 4vw, 48px); }
  .bs-shift > div { padding: 18px 20px; border-radius: 16px; border: 1px solid var(--line-d); display: grid; gap: 4px; }
  .bs-shift > div.is-now { border-color: var(--mint); background: rgba(94,234,212,0.08); }
  .bs-shift small { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.6; }
  .bs-shift b { font-family: var(--font-display); font-weight: 400; font-size: clamp(24px, 2.4vw, 32px); text-transform: uppercase; line-height: 1; }
  .bs-shift span { font: 14px var(--font-body); opacity: 0.75; }
  .bs-shift > span { font-size: 28px; color: var(--mint); opacity: 1; }
  @media (max-width: 700px) { .bs-shift { grid-template-columns: 1fr; } .bs-shift > span { transform: rotate(90deg); justify-self: center; } }

  /* 3D / VR mode */
  .bs-h3--first { margin-top: 8px; }
  .bs-trio { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.8vw, 20px); }
  @media (max-width: 900px) { .bs-trio { grid-template-columns: 1fr; } }
  .bs-feat { list-style: none; padding: 0; margin: clamp(28px, 4vw, 44px) 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--line-d); border: 1px solid var(--line-d); border-radius: 16px; overflow: hidden; }
  @media (max-width: 900px) { .bs-feat { grid-template-columns: 1fr 1fr; } }
  .bs-feat li { display: grid; gap: 4px; align-content: start; padding: 16px 18px; background: var(--night); }
  .bs-feat b { font: 800 15px var(--font-body); color: var(--mint); }
  .bs-feat span { font: 14px/1.5 var(--font-body); color: rgba(240,237,230,0.75); }
  .bs-photos--land { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bs-photos--land button { aspect-ratio: 1920 / 1155; }
  .bs-photos--land li.is-wide button { aspect-ratio: auto; }
  .bs-photos--land img { object-position: top; }
  .bs-photos--land span { color: rgba(240,237,230,0.7); }
  .bs-photos--land button:hover { box-shadow: 0 10px 0 -4px var(--mint); }
  @media (max-width: 760px) { .bs-photos--land { grid-template-columns: 1fr; } .bs-photos--land li.is-wide { grid-column: auto; } .bs-photos--land li.is-wide button { aspect-ratio: 1920 / 1155; } }
  .bs-cta { margin: clamp(24px, 3vw, 36px) 0 0; }

  /* app tour */
  .at-wrap { scroll-margin-top: calc(var(--site-nav-h) + 110px); }
  .at-jump { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 18px; }
  .at-jump > span { margin-right: 6px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cyan); }
  .at-jump button { min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1.5px solid rgba(240,237,230,0.3); background: none; color: var(--cream); font: 700 13px var(--font-body); cursor: pointer; transition: border-color .15s, background .15s, transform .15s; }
  .at-jump button:hover { border-color: var(--cyan); transform: translateY(-2px); }
  .at-jump button:active { transform: none; }
  .at-jump button[aria-pressed="true"] { background: var(--cyan); border-color: var(--cyan); color: var(--night); }
  .at { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(260px, 1fr); gap: clamp(18px, 2.6vw, 32px); align-items: start; margin-top: 18px; }
  @media (max-width: 1000px) { .at { grid-template-columns: 1fr; } }
  .at-win { border-radius: 14px; overflow: hidden; border: 1px solid #2f2a58; background: #0d0c1c; box-shadow: 0 30px 70px -30px rgba(34,211,238,0.45); }
  .at-chrome { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: #17152e; border-bottom: 1px solid #2f2a58; }
  .at-lights { display: flex; gap: 6px; } .at-lights i { width: 10px; height: 10px; border-radius: 50%; background: #3a3566; }
  .at-lights i:first-child { background: #ff6b6b; } .at-lights i:nth-child(2) { background: #ffcc4d; } .at-lights i:nth-child(3) { background: #3ddc84; }
  .at-url { flex: 1; padding: 4px 10px; border-radius: 6px; background: #0d0c1c; font: 12px var(--font-geist-mono), monospace; color: #a9a3cc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .at-live { font: 600 10px var(--font-geist-mono), monospace; color: #3ddc84; white-space: nowrap; }
  .at-live::before { content: "● "; }
  .at-nav { display: flex; align-items: center; gap: 4px; padding: 6px 10px; background: #0b0a18; border-bottom: 1px solid #2f2a58; overflow-x: auto; scrollbar-width: none; }
  .at-nav::-webkit-scrollbar { display: none; }
  .at-brand { display: flex; align-items: center; gap: 6px; margin-right: 8px; font: 800 13px -apple-system, var(--font-body); color: #ede9ff; white-space: nowrap; }
  .at-brand i { width: 8px; height: 8px; border-radius: 50%; background: #7fe3ff; box-shadow: 11px 0 0 #ffb35c; margin-right: 12px; }
  .at-nav button { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 6px 11px; border: 0; border-radius: 8px; background: none; color: #a9a3cc; font: 600 13px -apple-system, var(--font-body); cursor: pointer; transition: background .15s, color .15s; }
  .at-nav button:hover { background: #211e40; color: #ede9ff; }
  .at-nav button[aria-selected="true"] { background: #ede9ff; color: #0d0c1c; }
  .at-n { display: inline-grid; place-items: center; width: 17px; height: 17px; border-radius: 50%; background: #2f2a58; color: #ede9ff; font-size: 10px; }
  .at-nav button[aria-selected="true"] .at-n { background: #0d0c1c; }
  .at-screen { position: relative; aspect-ratio: 1440 / 866; background: #0d0c1c; }
  .at-screen img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; animation: at-in .35s var(--ease); }
  @keyframes at-in { from { opacity: 0.4; } to { opacity: 1; } }
  .at-spot { position: absolute; transform: translate(-50%, -50%); width: 30px; height: 30px; border-radius: 50%; border: 2px solid #fff; background: var(--pulse); color: var(--night); font: 800 13px var(--font-geist-mono), monospace; cursor: pointer; box-shadow: 0 0 0 0 rgba(244,114,182,0.7); animation: at-pulse 2.2s infinite; z-index: 2; }
  .at-spot:hover, .at-spot.is-on { transform: translate(-50%, -50%) scale(1.15); background: #fff; animation: none; }
  @keyframes at-pulse { 0% { box-shadow: 0 0 0 0 rgba(244,114,182,0.7); } 70% { box-shadow: 0 0 0 12px rgba(244,114,182,0); } 100% { box-shadow: 0 0 0 0 rgba(244,114,182,0); } }
  .at-tip { position: absolute; left: 36px; top: 50%; transform: translateY(-50%); width: max-content; max-width: 240px; padding: 8px 12px; border-radius: 10px; background: #fff; color: var(--night); font: 600 13px/1.4 var(--font-body); text-align: left; box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
  .at-tip.is-left { left: auto; right: 36px; }
  .at-side { color: var(--cream); }
  .at-kicker { margin: 0 0 8px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cyan); }
  .at-title { margin: 0 0 10px; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 2.8vw, 38px); line-height: 1; text-transform: uppercase; }
  .at-d { margin: 0 0 16px; font: 15.5px/1.6 var(--font-body); color: rgba(240,237,230,0.8); }
  .at-notes { list-style: none; padding: 0; margin: 0 0 16px; display: grid; gap: 6px; }
  .at-notes button { width: 100%; display: grid; grid-template-columns: 26px 1fr; gap: 10px; align-items: start; text-align: left; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line-d); background: none; color: rgba(240,237,230,0.85); font: 14px/1.45 var(--font-body); cursor: pointer; transition: background .15s, border-color .15s; }
  .at-notes button:hover { background: rgba(244,114,182,0.08); }
  .at-notes button[aria-pressed="true"] { border-color: var(--pulse); background: rgba(244,114,182,0.14); }
  .at-notes b { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--pulse); color: var(--night); font: 700 12px var(--font-geist-mono), monospace; }
  .at-scrub { margin: 0 0 16px; padding: 14px; border-radius: 14px; background: rgba(240,237,230,0.05); border: 1px solid var(--line-d); }
  .at-scrub__row { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .at-play { min-height: 40px; padding: 6px 14px; border-radius: 999px; border: 2px solid var(--cyan); background: none; color: var(--cream); font: 800 12px var(--font-body); letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; }
  .at-play:hover, .at-play[aria-pressed="true"] { background: var(--cyan); color: var(--night); }
  .at-scrub__label { font: 500 12px var(--font-geist-mono), monospace; color: rgba(240,237,230,0.75); }
  .at-scrub input { width: 100%; accent-color: var(--cyan); min-height: 30px; }
  .at-ticks { display: flex; gap: 4px; margin-top: 4px; }
  .at-ticks span { flex: 1; height: 4px; border-radius: 2px; background: rgba(240,237,230,0.15); transition: background .2s; }
  .at-ticks span.on { background: var(--cyan); }
  .at-steps { display: flex; justify-content: space-between; gap: 8px; }
  .at-steps button { min-height: 44px; padding: 8px 14px; border-radius: 999px; border: 1.5px solid rgba(240,237,230,0.35); background: none; color: var(--cream); font: 700 13px var(--font-body); cursor: pointer; transition: border-color .15s, background .15s; }
  .at-steps button:hover:not(:disabled) { border-color: var(--cream); background: rgba(240,237,230,0.08); }
  .at-steps button:disabled { opacity: 0.35; cursor: default; }

  .bs-credits a { text-decoration: underline; text-underline-offset: 3px; }
  .bs-credits .cs-next { margin-top: clamp(28px, 4vw, 44px); }

  /* Check-in 3 */
  .bs-shift--light > div { border-color: var(--line-l); }
  .bs-shift--light > div.is-now { border-color: #BE185D; background: rgba(190,24,93,0.06); }
  .bs-shift--light > span { color: #BE185D; }
  .bs-appgrid .bs-photos--land button { aspect-ratio: 2 / 1; }
  .bs-talks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(18px, 2.4vw, 28px); }
  .bs-talks > .is-wide { grid-column: 1 / -1; }
  @media (max-width: 760px) { .bs-talks { grid-template-columns: 1fr; } }
  .bs-stages { list-style: none; padding: 0; margin: clamp(24px, 3vw, 36px) 0 0; display: grid; gap: 0; counter-reset: none; }
  .bs-stage { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr); gap: clamp(18px, 3vw, 40px); padding: clamp(24px, 3vw, 36px) 0; border-top: 1px solid var(--line-d); }
  .bs-stage:first-child { border-top: 0; padding-top: 0; }
  @media (max-width: 860px) { .bs-stage { grid-template-columns: 1fr; } }
  .bs-stage__n { display: inline-grid; place-items: center; min-width: 46px; height: 30px; padding: 0 10px; border-radius: 999px; border: 1.5px solid var(--mint); color: var(--mint); font: 700 13px var(--font-geist-mono), monospace; }
  .bs-stage__text h4 { margin: 12px 0 8px; font-family: var(--font-display); font-weight: 400; font-size: clamp(26px, 2.6vw, 34px); line-height: 1; text-transform: uppercase; }
  .bs-stage__text p { margin: 0 0 10px; font: 15.5px/1.6 var(--font-body); color: rgba(240,237,230,0.8); }
  .bs-stage__text ul { margin: 0; padding-left: 18px; list-style: disc; font: 14px/1.6 var(--font-body); color: rgba(240,237,230,0.72); }
  .bs-stage__media { display: grid; gap: 14px; align-content: start; }
  .bs-stage__stills .bs-photos--land { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bs-stage__stills.is-2 .bs-photos--land { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bs-stage__stills.is-5 .bs-photos--land { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  @media (max-width: 760px) { .bs-stage__stills .bs-photos--land, .bs-stage__stills.is-5 .bs-photos--land { grid-template-columns: 1fr 1fr; } }
  .bs-stage__stills .bs-photos--land span { font-size: 12px; }
  .bs-stage__cta { display: inline-block; padding: 14px 18px; border-radius: 14px; border: 1.5px dashed var(--mint); color: var(--mint); font: 700 14px var(--font-body); }
  .bs-stage__cta:hover { background: rgba(94,234,212,0.08); }
  .bs-chips--dark li { border-color: var(--pulse); color: var(--pulse); }
  .bs-recruit { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(20px, 4vw, 48px); align-items: start; }
  @media (max-width: 860px) { .bs-recruit { grid-template-columns: 1fr; } }
  .bs-recruit__form .bs-slide { margin: 0; max-width: 520px; }
  .bs-small { font-size: 15.5px; }
  .bs-stats { list-style: none; padding: 0; margin: 0 0 18px; display: grid; gap: 12px; }
  .bs-stats li { display: grid; gap: 4px; padding: 16px 18px; border-radius: 16px; border: 1px solid var(--line-d); }
  .bs-stats b { font-family: var(--font-display); font-weight: 400; font-size: clamp(40px, 5vw, 64px); line-height: 0.9; color: var(--pulse); }
  .bs-stats span { font: 15px/1.45 var(--font-body); }
  .bs-stats--light li { border-color: var(--line-l); background: #fff; }
  .bs-stats--light b { color: #BE185D; }
  .bs-stats--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: clamp(8px, 1vw, 12px); }
  @media (max-width: 900px) { .bs-stats--4 { grid-template-columns: 1fr 1fr; } }
  .bs-langs { columns: 3 260px; column-gap: clamp(14px, 2vw, 24px); }
  .bs-langs__g { break-inside: avoid; margin: 0 0 clamp(14px, 2vw, 24px); padding: 14px 16px; border-radius: 16px; border: 1px solid var(--line-l); background: #fff; }
  .bs-langs__g > b { display: block; margin-bottom: 8px; font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: #9D174D; }
  .bs-langs ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 2px; }
  .bs-langs li { display: flex; justify-content: space-between; gap: 12px; padding: 5px 0; border-top: 1px dashed var(--line-l); font: 15px var(--font-body); }
  .bs-langs li:first-child { border-top: 0; }
  .bs-langs li i { font-style: normal; letter-spacing: 0.15em; color: #BE185D; }
  .bs-langs li.is-open { color: rgba(31,41,55,0.55); }
  .bs-langs li.is-open i { color: rgba(31,41,55,0.4); }
  .bs-feat--find b { color: var(--pulse); }
  .bs-quotes { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); margin: clamp(28px, 4vw, 44px) 0 0; }
  @media (max-width: 760px) { .bs-quotes { grid-template-columns: 1fr; } }
  .bs-quotes blockquote { margin: 0; padding: 4px 0 4px clamp(16px, 2vw, 22px); border-left: 4px solid #BE185D; }
  .bs-quotes p { margin: 0; font: 700 clamp(18px, 1.8vw, 23px)/1.4 var(--font-body); }
  .bs-quotes cite { display: block; margin-top: 8px; font: normal 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: #9D174D; }
  .bs-charts { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 2vw, 22px); }
  @media (max-width: 760px) { .bs-charts { grid-template-columns: 1fr; } }
  .bs-charts li { display: grid; gap: 8px; align-content: start; }
  .bs-charts a { display: block; border-radius: 12px; overflow: hidden; border: 1px solid var(--line-l); background: #fff; cursor: zoom-in; transition: transform .2s var(--ease), box-shadow .2s; }
  .bs-charts a:hover { transform: translateY(-3px); box-shadow: 0 10px 0 -4px #BE185D; }
  .bs-charts img { width: 100%; display: block; }
  .bs-charts span { font: 13px/1.4 var(--font-body); color: rgba(31,41,55,0.75); }
  .bs-ring { display: grid; grid-template-columns: minmax(0, 280px) minmax(0, 1fr); gap: clamp(18px, 3vw, 36px); align-items: center; }
  @media (max-width: 640px) { .bs-ring { grid-template-columns: 1fr; } .bs-ring__img { max-width: 280px; } }
  .bs-ring__img img { width: 100%; display: block; border-radius: 16px; }
  .bs-ring__copy b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3vw, 40px); text-transform: uppercase; line-height: 1; color: var(--mint); }
  .bs-ring__copy ol { list-style: decimal; margin: 12px 0 0; padding-left: 22px; font: 17px/1.6 var(--font-body); color: rgba(240,237,230,0.85); }
  .bs-paths { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 2vw, 24px); }
  @media (max-width: 760px) { .bs-paths { grid-template-columns: 1fr; } }
  .bs-paths__col { padding: 18px 20px; border-radius: 16px; border: 1px solid var(--line-d); display: grid; gap: 6px; align-content: start; }
  .bs-paths__col.is-mine { border-color: var(--mint); background: rgba(94,234,212,0.08); }
  .bs-paths small { font: 600 11px var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.7; }
  .bs-paths b { font-family: var(--font-display); font-weight: 400; font-size: clamp(24px, 2.4vw, 32px); text-transform: uppercase; line-height: 1; }
  .bs-paths ul { list-style: disc; margin: 6px 0 0; padding-left: 20px; font: 15px/1.6 var(--font-body); color: rgba(240,237,230,0.82); }

  @media (prefers-reduced-motion: reduce) {
    .bs-step__tap::after, .bs-card.is-on .bs-card__go i, .bs-card.is-new .bs-card__pill, .at-spot, .bs-ann__dot.is-on::after { animation: none; }
    .bs-card, .bs-btn, .bs-photos button, .bs-photos img, .bs-fb a, .bs-tile__media, .bs-inspo, .at-screen img, .bs-charts a { transition: none; animation: none; }
  }
`;

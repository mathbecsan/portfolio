/* Reachoreo styles. Identity: the game's own logo, a red circle, a yellow square and a blue triangle, on the
 * site's Bauhaus paper and ink. Display type is the site's condensed face; counts, ratings and timings are mono.
 * The recurring motif is "the count": eight squares, 1 to 8, the way a dance teacher counts a phrase. */
export const RC_CSS = `
  .rc { --r: var(--bauhaus-red); --y: var(--bauhaus-yellow); --b: var(--bauhaus-blue); --sky: #38BDF8;
    --line-d: rgba(240,237,230,0.16); --line-l: rgba(31,41,55,0.16); --ease: cubic-bezier(0.22,1,0.36,1); }
  .rc a { color: inherit; }
  .rc :focus-visible { outline: 3px solid var(--y); outline-offset: 3px; }
  .rc .cs-sec--paper :focus-visible, .rc .cs-sec--cream :focus-visible { outline-color: var(--b); }
  .rc .cs-sec { scroll-margin-top: calc(var(--site-nav-h) + 52px); }

  /* type */
  .rc-k { margin: 0 0 10px; font: 700 12px/1.3 var(--font-geist-mono), monospace; letter-spacing: 0.14em; text-transform: uppercase; color: var(--r); }
  .cs-sec--ink .rc-k { color: var(--y); }
  .rc-h3 { margin: 0 0 10px; font: 800 clamp(19px, 1.7vw, 23px)/1.3 var(--font-body); }
  .rc-h3--big { font-family: var(--font-display); font-weight: 400; font-size: clamp(30px, 3.4vw, 46px); line-height: 0.98; text-transform: uppercase; }
  .rc-sub { margin: clamp(44px, 6vw, 80px) 0 14px; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.2vw, 44px); line-height: 1; text-transform: uppercase; display: flex; align-items: center; gap: 14px; }
  .rc-sub::before { content: ""; flex: none; width: 18px; height: 18px; background: var(--c, var(--r)); border-radius: var(--rad, 50%); }
  .rc-sub--sq { --c: var(--y); --rad: 0; }
  .rc-sub--tri::before { background: var(--b); border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .rc-hint { display: flex; align-items: center; gap: 8px; margin: 0 0 12px; font: 600 13px/1.4 var(--font-body); color: rgba(31,41,55,0.7); }
  .cs-sec--ink .rc-hint { color: rgba(240,237,230,0.7); }
  .rc-hint span { color: var(--b); font-size: 10px; }
  .cs-sec--ink .rc-hint span { color: var(--sky); }
  .rc-note { font: 400 14px/1.55 var(--font-body); color: rgba(31,41,55,0.7); max-width: 760px; margin: 14px 0 0; }
  .cs-sec--ink .rc-note { color: rgba(240,237,230,0.66); }
  .rc-tag { display: inline-block; margin: 0 0 10px; padding: 4px 10px; background: var(--c, var(--ink)); color: #fff; font: 800 11px/1.2 var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; }
  .rc-tag[style*="--y"], .rc-tag[style*="FBBF24"] { color: var(--ink); }

  /* the count */
  .rc-count { display: flex; align-items: center; gap: 6px; margin: 0 0 18px; }
  .rc-count b { display: grid; place-items: center; width: 26px; height: 26px; font: 700 11px/1 var(--font-geist-mono), monospace; border: 1.5px solid currentColor; opacity: 0.35; transition: background .25s var(--ease), color .25s, opacity .25s, transform .25s var(--ease); }
  .rc-count b.on { opacity: 1; background: var(--r); border-color: var(--r); color: #fff; transform: translateY(-2px); }
  .rc-count b.on:nth-child(4n+2) { background: var(--y); border-color: var(--y); color: var(--ink); }
  .rc-count b.on:nth-child(4n+3) { background: var(--b); border-color: var(--b); }
  .rc-count b.on:nth-child(4n) { background: var(--ink); border-color: var(--ink); }
  .rc-count--dark b.on:nth-child(4n) { background: var(--cream); border-color: var(--cream); color: var(--ink); }
  .rc-count span { margin-left: 8px; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.7; }
  @media (prefers-reduced-motion: reduce) { .rc-count b { transition: none; transform: none !important; } }

  /* hero */
  .rc-hero { background: var(--ink); color: var(--cream); padding: calc(var(--site-nav-h) + clamp(28px, 4vw, 56px)) var(--gutter) clamp(40px, 6vw, 72px); position: relative; overflow: hidden; }
  .rc-hero__inner { max-width: 1200px; margin: 0 auto; position: relative; }
  .rc-hero .crumbs { color: var(--cream); }
  .rc-hero__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 56px); align-items: center; margin-top: clamp(14px, 2vw, 24px); }
  @media (max-width: 960px) { .rc-hero__grid { grid-template-columns: minmax(0, 1fr); } }
  .rc-logo { display: flex; gap: 10px; margin: 0 0 18px; }
  .rc-logo i { width: 22px; height: 22px; display: block; }
  .rc-logo i:nth-child(1) { background: var(--r); border-radius: 50%; }
  .rc-logo i:nth-child(2) { background: var(--y); }
  .rc-logo i:nth-child(3) { background: var(--b); clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .rc-h1 { margin: 0 0 14px; font-family: var(--font-display); font-weight: 400; font-size: clamp(64px, 10.5vw, 156px); line-height: 0.86; text-transform: uppercase; letter-spacing: 0.005em; }
  .rc-h1 em { font-style: normal; color: var(--y); }
  .rc-hero__sub { margin: 0 0 16px; font: 800 clamp(15px, 1.4vw, 18px)/1.4 var(--font-body); letter-spacing: 0.02em; color: var(--sky); }
  .rc-hero__lede { margin: 0 0 24px; max-width: 58ch; font: 400 clamp(16px, 1.5vw, 20px)/1.6 var(--font-body); color: rgba(240,237,230,0.85); }
  .rc-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; }
  .rc-hero__media { position: relative; }
  .rc-hero__media .cs-video { aspect-ratio: 16/9; border: 2px solid var(--line-d); }
  .rc-hero__media figcaption { margin-top: 10px; font: 400 13px/1.5 var(--font-body); color: rgba(240,237,230,0.62); }
  .rc-hero__badge { position: absolute; top: -14px; right: -10px; z-index: 2; padding: 8px 12px; background: var(--y); color: var(--ink); font: 800 11px/1.2 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; box-shadow: 4px 4px 0 var(--r); }
  .rc-shapes { position: absolute; inset: 0; pointer-events: none; }
  .rc-shapes i { position: absolute; display: block; opacity: 0.9; }
  .rc-shapes i:nth-child(1) { width: clamp(90px, 14vw, 200px); aspect-ratio: 1; right: -40px; top: 18%; border-radius: 50%; border: 3px solid var(--r); opacity: 0.35; }
  .rc-shapes i:nth-child(2) { width: 60px; height: 60px; left: -20px; bottom: 12%; background: var(--b); opacity: 0.35; }
  .rc-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin-top: clamp(30px, 4vw, 48px); border-top: 1px solid var(--line-d); }
  .rc-stats div { padding: 16px 16px 0 0; }
  .rc-stats div + div { padding-left: 16px; border-left: 1px solid var(--line-d); }
  .rc-stats b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(40px, 5vw, 68px); line-height: 1; color: var(--c, var(--cream)); }
  .rc-stats span { display: block; margin-top: 4px; font: 400 13px/1.45 var(--font-body); color: rgba(240,237,230,0.7); }
  @media (max-width: 860px) { .rc-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 18px; } .rc-stats div:nth-child(odd) { padding-left: 0; border-left: 0; } }
  .rc-meta { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: clamp(26px, 3.5vw, 40px) 0 0; border-top: 1px solid var(--line-d); border-bottom: 1px solid var(--line-d); }
  .rc-meta > div { padding: 16px 16px 16px 0; }
  .rc-meta > div + div { padding-left: 16px; border-left: 1px solid var(--line-d); }
  .rc-meta dt { margin: 0 0 6px; font: 800 11px/1.2 var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; color: rgba(240,237,230,0.55); }
  .rc-meta dd { margin: 0; font: 400 14px/1.5 var(--font-body); color: var(--cream); }
  @media (max-width: 860px) { .rc-meta { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .rc-meta > div:nth-child(3) { padding-left: 0; border-left: 0; } .rc-meta > div:nth-child(n+3) { border-top: 1px solid var(--line-d); } }

  /* buttons */
  .rc-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 12px 20px; border: 2px solid currentColor; background: transparent; color: inherit; text-decoration: none; cursor: pointer;
    font: 800 13px/1.1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; transition: background .2s, color .2s, border-color .2s, transform .1s; }
  .rc-btn:hover { background: var(--cream); color: var(--ink); border-color: var(--cream); }
  .cs-sec--paper .rc-btn:hover, .cs-sec--cream .rc-btn:hover { background: var(--ink); color: var(--cream); border-color: var(--ink); }
  .rc-btn:active { transform: translateY(1px); }
  .rc-btn--solid { background: var(--r); border-color: var(--r); color: #fff; }
  .rc-btn--solid:hover { background: #fff !important; border-color: #fff !important; color: var(--ink) !important; }
  .cs-sec--paper .rc-btn--solid:hover, .cs-sec--cream .rc-btn--solid:hover { background: var(--ink) !important; border-color: var(--ink) !important; color: #fff !important; }
  .rc-btn:disabled { opacity: 0.35; cursor: not-allowed; }
  .rc-btn--ghost { border-color: rgba(31,41,55,0.35); }
  .rc-mini { display: inline-grid; place-items: center; min-width: 44px; min-height: 44px; padding: 6px 12px; border: 2px solid currentColor; background: transparent; color: inherit; cursor: pointer; font: 800 13px/1 var(--font-body); letter-spacing: 0.06em; transition: background .15s, color .15s; }
  .rc-mini:hover { background: var(--ink); color: var(--cream); border-color: var(--ink); }
  .cs-sec--ink .rc-mini:hover, .rc-viewer .rc-mini:hover { background: var(--cream); color: var(--ink); border-color: var(--cream); }
  .rc-mini[aria-pressed="true"] { background: var(--y); color: var(--ink); border-color: var(--y); }

  /* chips */
  .rc-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; }
  .rc-chips button { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 8px 14px; border: 2px solid currentColor; background: transparent; color: inherit; cursor: pointer;
    font: 800 12px/1 var(--font-body); letter-spacing: 0.1em; text-transform: uppercase; transition: background .15s, color .15s; }
  .rc-chips button span { font: 600 11px/1 var(--font-geist-mono), monospace; opacity: 0.6; }
  .rc-chips button:hover { background: rgba(31,41,55,0.08); }
  .cs-sec--ink .rc-chips button:hover { background: rgba(240,237,230,0.1); }
  .rc-chips button[aria-pressed="true"] { background: var(--ink); color: var(--cream); border-color: var(--ink); }
  .cs-sec--ink .rc-chips button[aria-pressed="true"] { background: var(--y); color: var(--ink); border-color: var(--y); }

  /* layouts */
  .rc-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  .rc-split--wide { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr); align-items: center; }
  @media (max-width: 900px) { .rc-split, .rc-split--wide { grid-template-columns: minmax(0, 1fr); } }
  .rc-grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
  @media (max-width: 900px) { .rc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .rc-grid { grid-template-columns: minmax(0, 1fr); } .rc-grid--keep2 { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
  .rc .cs-fig__media .cs-video { aspect-ratio: 16/9; }
  .rc .rc-tall .cs-fig__media .cs-video { aspect-ratio: 9/16; }
  .rc .cs-fig__media img { aspect-ratio: var(--ar, auto); object-fit: cover; }
  .rc-cards { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: clamp(14px, 1.8vw, 22px); margin-top: 8px; }
  @media (max-width: 960px) { .rc-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .rc-cards { grid-template-columns: minmax(0, 1fr); } }
  .rc-card { position: relative; padding: clamp(18px, 2vw, 26px); background: #FFFDF7; border: 2px solid var(--ink); box-shadow: 6px 6px 0 var(--c, var(--ink)); }
  .cs-sec--ink .rc-card { background: #161616; border-color: var(--line-d); }
  .rc-card h3 { margin: 0 0 8px; font: 800 17px/1.3 var(--font-body); }
  .rc-card p { margin: 0; font: 400 15px/1.6 var(--font-body); color: rgba(31,41,55,0.85); }
  .cs-sec--ink .rc-card p { color: rgba(240,237,230,0.78); }
  .rc-card small { display: block; margin-top: 10px; font: 600 12px/1.4 var(--font-geist-mono), monospace; color: var(--c, var(--r)); letter-spacing: 0.04em; }
  .rc-card__n { display: block; margin-bottom: 8px; font: 700 12px/1 var(--font-geist-mono), monospace; color: var(--c, var(--r)); }

  /* tabs */
  .rc-tabs__list { display: flex; flex-wrap: wrap; gap: 0; border: 2px solid var(--ink); width: fit-content; max-width: 100%; }
  .cs-sec--ink .rc-tabs__list { border-color: var(--line-d); }
  .rc-tabs__list button { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 10px 16px; border: 0; border-right: 2px solid var(--ink); background: transparent; color: inherit; cursor: pointer;
    font: 800 12px/1.1 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; transition: background .15s, color .15s; }
  .cs-sec--ink .rc-tabs__list button { border-right-color: var(--line-d); }
  .rc-tabs__list button:last-child { border-right: 0; }
  .rc-tabs__list button span { font: 600 11px/1 var(--font-geist-mono), monospace; color: var(--c, var(--r)); }
  .rc-tabs__list button:hover { background: rgba(31,41,55,0.07); }
  .cs-sec--ink .rc-tabs__list button:hover { background: rgba(240,237,230,0.08); }
  .rc-tabs__list button[aria-selected="true"] { background: var(--c, var(--r)); color: #fff; }
  .rc-tabs__list button[aria-selected="true"] span { color: inherit; }
  @media (max-width: 640px) { .rc-tabs__list { width: 100%; } .rc-tabs__list button { flex: 1 1 50%; justify-content: center; border-bottom: 2px solid var(--ink); } }
  .rc-tabs__panel { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 40px); margin-top: 18px; align-items: start; }
  @media (max-width: 900px) { .rc-tabs__panel { grid-template-columns: minmax(0, 1fr); } }
  .rc-tabs__media { border: 2px solid var(--ink); background: #000; animation: rc-in .4s var(--ease); }
  .cs-sec--ink .rc-tabs__media { border-color: var(--line-d); }
  .rc-tabs__media .cs-video, .rc-tabs__media img { aspect-ratio: 16/9; width: 100%; display: block; object-fit: cover; }
  .rc-tabs__body p { margin: 0 0 12px; font: 400 16px/1.65 var(--font-body); }
  .cs-sec--ink .rc-tabs__body p { color: rgba(240,237,230,0.82); }
  .rc-step__nav { display: flex; align-items: center; gap: 12px; margin-top: 18px; flex-wrap: wrap; }
  .rc-step__nav > span { font: 700 13px/1 var(--font-geist-mono), monospace; opacity: 0.7; }
  @keyframes rc-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .rc-tabs__media, .rc-journey__media { animation: none !important; } }

  /* journey stepper */
  .rc-journey__rail { list-style: none; padding: 0; margin: 0 0 22px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 3px solid var(--ink); }
  .rc-journey__rail li { position: relative; }
  .rc-journey__rail button { width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px 8px 8px 0; background: none; border: 0; color: inherit; cursor: pointer; text-align: left; font: 700 13px/1.3 var(--font-body); }
  .rc-journey__rail b { display: grid; place-items: center; width: 30px; height: 30px; margin-top: -30px; border: 2px solid var(--ink); background: var(--paper); font: 700 12px/1 var(--font-geist-mono), monospace; transition: background .2s, color .2s, transform .2s var(--ease); }
  .rc-journey__rail button.done b { background: var(--ink); color: var(--cream); }
  .rc-journey__rail button[aria-current="step"] b { background: var(--r); border-color: var(--r); color: #fff; transform: scale(1.15); }
  .rc-journey__rail button[aria-current="step"] span { text-decoration: underline; text-decoration-thickness: 3px; text-decoration-color: var(--r); text-underline-offset: 5px; }
  .rc-journey__rail button:hover span { text-decoration: underline; text-underline-offset: 5px; }
  @media (max-width: 760px) { .rc-journey__rail { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 26px; border-top: 0; } .rc-journey__rail li { border-top: 3px solid var(--ink); } }
  .rc-journey__stage { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 44px); align-items: start; }
  @media (max-width: 900px) { .rc-journey__stage { grid-template-columns: minmax(0, 1fr); } }
  .rc-journey__media { margin: 0; animation: rc-in .4s var(--ease); }
  .rc-journey__media .cs-video, .rc-journey__media img { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; border: 2px solid var(--ink); background: #000; }
  .rc-journey__media figcaption { margin-top: 8px; font: 400 14px/1.5 var(--font-body); color: rgba(31,41,55,0.72); }
  .rc-journey__body p { margin: 0 0 12px; font: 400 16px/1.65 var(--font-body); }

  /* compare slider */
  .rc-compare { margin: 0; }
  .rc-compare__box { position: relative; aspect-ratio: 16/9; overflow: hidden; border: 2px solid var(--ink); background: #000; touch-action: pan-y; user-select: none; cursor: ew-resize; }
  .rc-compare__box img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .rc-compare__before { position: absolute; inset: 0; }
  .rc-compare__lbl { position: absolute; bottom: 12px; padding: 6px 10px; background: rgba(13,13,13,0.82); color: var(--cream); font: 800 11px/1 var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; pointer-events: none; }
  .rc-compare__lbl--l { left: 12px; } .rc-compare__lbl--r { right: 12px; }
  .rc-compare__handle { position: absolute; top: 0; bottom: 0; width: 4px; margin-left: -2px; background: var(--y); cursor: ew-resize; }
  .rc-compare__handle i { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; min-width: 54px; height: 44px; padding: 0 8px; background: var(--y); color: var(--ink); font: 800 11px/1 var(--font-body); font-style: normal; box-shadow: 3px 3px 0 var(--ink); white-space: nowrap; }
  .rc-compare__btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .rc-compare figcaption { margin-top: 10px; font: 400 14px/1.5 var(--font-body); color: rgba(31,41,55,0.72); }

  /* move library */
  .rc-moves__grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
  @media (max-width: 1000px) { .rc-moves__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .rc-moves__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .rc-moves__grid li { border: 2px solid var(--line-d); background: #1a1a1a; }
  .rc-moves__grid .cs-video { aspect-ratio: 1; object-fit: cover; }
  .rc-moves__grid span { display: block; padding: 8px 8px 9px; font: 600 12px/1.35 var(--font-body); color: rgba(240,237,230,0.85); }

  /* gallery + viewer */
  .rc-gal__grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 900px) { .rc-gal__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .rc-gal__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .rc-gal__grid button { display: block; width: 100%; padding: 0; border: 2px solid var(--ink); background: #000; cursor: zoom-in; overflow: hidden; }
  .cs-sec--ink .rc-gal__grid button { border-color: var(--line-d); }
  .rc-gal__grid img { width: 100%; aspect-ratio: 16/10; object-fit: cover; display: block; transition: transform .4s var(--ease), opacity .2s; }
  .rc-gal__grid button:hover img { transform: scale(1.04); }
  .rc-gal__grid span { display: block; margin-top: 6px; font: 400 13px/1.4 var(--font-body); color: rgba(31,41,55,0.75); }
  .cs-sec--ink .rc-gal__grid span { color: rgba(240,237,230,0.7); }
  .rc-viewer { width: min(1280px, 96vw); max-height: 94vh; padding: 0; border: 0; background: var(--ink); color: var(--cream); }
  .rc-viewer::backdrop { background: rgba(0,0,0,0.85); }
  .rc-viewer__inner img { display: block; width: 100%; max-height: calc(94vh - 80px); object-fit: contain; background: #000; }
  .rc-viewer__bar { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
  .rc-viewer__bar p { flex: 1; margin: 0; font: 400 14px/1.4 var(--font-body); }
  .rc-viewer__bar p b { margin-right: 10px; font: 700 12px/1 var(--font-geist-mono), monospace; color: var(--y); }

  /* deck */
  .rc-deck__frame { border: 2px solid var(--line-d); background: #000; }
  .rc-deck__frame img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: contain; }
  .rc-deck__bar { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; margin-top: 12px; }
  .rc-deck__bar p { grid-column: 1 / -1; margin: 0; font: 400 14px/1.4 var(--font-body); color: rgba(240,237,230,0.75); }
  .rc-deck__bar p b { font: 700 14px/1 var(--font-geist-mono), monospace; color: var(--y); }
  .rc-deck__bar input { width: 100%; accent-color: var(--r); min-height: 44px; }

  /* risks */
  .rc-risks__list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 1000px) { .rc-risks__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .rc-risks__list { grid-template-columns: minmax(0, 1fr); } }
  .rc-risks__list li { padding: 18px; border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 5px 5px 0 var(--b); transition: box-shadow .2s; }
  .rc-risks__list li.cost { box-shadow: 5px 5px 0 var(--r); }
  .rc-risks__list b { font: 700 11px/1 var(--font-geist-mono), monospace; color: var(--r); letter-spacing: 0.1em; text-transform: uppercase; }
  .rc-risks__list h3 { margin: 8px 0 10px; font: 800 16px/1.3 var(--font-body); }
  .rc-risks__list p { margin: 0; font: 400 14px/1.55 var(--font-body); }
  .rc-risks__list p span { display: inline-block; margin-right: 8px; padding: 2px 6px; background: var(--ink); color: var(--cream); font: 800 10px/1.3 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }

  /* table: experiment → feature */
  .rc-trace { width: 100%; border-collapse: collapse; margin-top: 8px; font-family: var(--font-body); }
  .rc-trace th { text-align: left; padding: 10px 12px; font: 800 11px/1.2 var(--font-body); letter-spacing: 0.18em; text-transform: uppercase; background: var(--ink); color: var(--cream); }
  .rc-trace td { padding: 14px 12px; vertical-align: top; border-bottom: 1px solid var(--line-l); font-size: 15px; line-height: 1.55; }
  .rc-trace td:first-child { width: 38%; font-weight: 700; }
  .rc-trace td small { display: block; margin-top: 2px; font: 600 11px/1.3 var(--font-geist-mono), monospace; color: var(--r); letter-spacing: 0.06em; }
  .rc-trace tr:hover td { background: rgba(251,191,36,0.12); }
  @media (max-width: 640px) { .rc-trace, .rc-trace tbody, .rc-trace tr, .rc-trace td { display: block; width: 100% !important; } .rc-trace thead { display: none; } .rc-trace tr { border-bottom: 2px solid var(--ink); padding: 6px 0; } .rc-trace td { border: 0; padding: 6px 0; } }

  /* quotes */
  .rc-voices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 10px; }
  @media (max-width: 760px) { .rc-voices { grid-template-columns: minmax(0, 1fr); } }
  .rc-voice { margin: 0; padding: 18px 20px; border-left: 6px solid var(--c, var(--y)); background: rgba(240,237,230,0.06); }
  .cs-sec--paper .rc-voice, .cs-sec--cream .rc-voice { background: #FFFDF7; }
  .rc-voice p { margin: 0 0 8px; font: 400 16px/1.6 var(--font-body); }
  .rc-voice cite { font: 800 11px/1.3 var(--font-body); font-style: normal; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.7; }

  /* timeline */
  .rc-time { list-style: none; padding: 0; margin: 0; position: relative; }
  .rc-time::before { content: ""; position: absolute; left: 14px; top: 6px; bottom: 6px; width: 3px; background: var(--ink); }
  .rc-time > li { position: relative; padding: 0 0 clamp(36px, 5vw, 60px) 52px; }
  .rc-time > li::before { content: ""; position: absolute; left: 4px; top: 4px; width: 24px; height: 24px; background: var(--c, var(--r)); border: 3px solid var(--ink); border-radius: var(--rad, 50%); }
  .rc-time__date { display: block; margin-bottom: 6px; font: 700 12px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(31,41,55,0.6); }
  .rc-time h3 { margin: 0 0 10px; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3vw, 40px); line-height: 1; text-transform: uppercase; }
  .rc-strip { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(200px, 1fr); gap: 10px; overflow-x: auto; padding-bottom: 8px; margin-top: 14px; scroll-snap-type: x proximity; }
  .rc-strip > * { scroll-snap-align: start; }
  .rc-strip .cs-fig figcaption { font-size: 13px; }

  /* links list */
  .rc-links { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 860px) { .rc-links { grid-template-columns: minmax(0, 1fr); } }
  .rc-links a { display: flex; flex-direction: column; gap: 4px; height: 100%; padding: 16px 18px; border: 2px solid var(--line-d); text-decoration: none; transition: border-color .15s, background .15s; }
  .rc-links a:hover { border-color: var(--y); background: rgba(251,191,36,0.08); }
  .rc-links b { font: 800 15px/1.3 var(--font-body); }
  .rc-links span { font: 400 13px/1.45 var(--font-body); color: rgba(240,237,230,0.7); }
  .rc-links small { font: 600 11px/1 var(--font-geist-mono), monospace; color: var(--y); letter-spacing: 0.08em; text-transform: uppercase; }
  .cs-sec--paper .rc-links a, .cs-sec--cream .rc-links a { border-color: var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 4px 4px 0 var(--c, var(--ink)); }
  .cs-sec--paper .rc-links a:hover, .cs-sec--cream .rc-links a:hover { border-color: var(--ink); background: #FFF6DA; box-shadow: 6px 6px 0 var(--y); }
  .cs-sec--paper .rc-links span, .cs-sec--cream .rc-links span { color: rgba(31,41,55,0.75); }
  .cs-sec--paper .rc-links small, .cs-sec--cream .rc-links small { color: var(--r); }
  .rc-links a:focus-visible { outline: 3px solid var(--y); outline-offset: 3px; }
  .rc-links a:active { transform: translate(2px, 2px); }

  .rc-argue { margin: clamp(26px, 3vw, 40px) 0 0; padding: clamp(22px, 3vw, 36px); background: var(--r); color: #fff; box-shadow: 10px 10px 0 var(--ink); max-width: 980px; }
  .rc-argue small { display: block; margin-bottom: 10px; font: 800 12px/1 var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; color: var(--y); }
  .rc-argue p { margin: 0; font: 700 clamp(20px, 2.2vw, 30px)/1.35 var(--font-body); }
`;

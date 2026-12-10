/* Reachoreo v2 styles: the spec-question subtitles, the opening screen's "start here" row, and the media pieces
 * (Loop, Playlist, Angles, Scrolly, Hotspots, Rail). Same tokens and shapes as styles.ts. */
export const RC_CSS2 = `
  /* hierarchy: section title (display) > spec question (rc-q) > mini heading (rc-h4) */
  .rc-q { display: flex; align-items: flex-start; gap: 14px; margin: clamp(56px, 7vw, 96px) 0 18px; padding-top: 18px; border-top: 3px solid currentColor;
    font: 800 clamp(22px, 2.4vw, 32px)/1.2 var(--font-body); letter-spacing: -0.01em; max-width: 30ch; scroll-margin-top: calc(var(--site-nav-h) + 64px); }
  .rc-count + .rc-q { margin-top: 8px; }
  .rc-q span { flex: none; display: grid; place-items: center; min-width: 52px; height: 34px; padding: 0 8px; margin-top: 2px; background: var(--r); color: #fff; font: 700 14px/1 var(--font-geist-mono), monospace; letter-spacing: 0.04em; }
  .cs-sec--ink .rc-q span { background: var(--y); color: var(--ink); }
  .rc-h4 { margin: clamp(36px, 4.5vw, 56px) 0 14px; font-family: var(--font-display); font-weight: 400; font-size: clamp(24px, 2.6vw, 34px); line-height: 1; text-transform: uppercase; display: flex; align-items: center; gap: 12px; }
  .rc-h4::before { content: ""; flex: none; width: 14px; height: 14px; background: var(--r); border-radius: 50%; }
  .rc-h4--sq::before { background: var(--y); border-radius: 0; }
  .rc-h4--tri::before { background: var(--b); border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .cs-sec--ink .rc-h4--tri::before { background: var(--sky); }
  .rc-anchor { scroll-margin-top: calc(var(--site-nav-h) + 64px); }
  .rc-lead { font-size: clamp(18px, 1.7vw, 22px) !important; line-height: 1.55 !important; max-width: 62ch; }
  .rc-title { margin: 0 0 12px; font-family: var(--font-display); font-weight: 400; font-size: clamp(40px, 6vw, 84px); line-height: 0.92; text-transform: uppercase; }
  .rc .cs-p { max-width: 70ch; }
  .rc-card__b { font: 400 15px/1.6 var(--font-body); color: rgba(31,41,55,0.85); }
  .cs-sec--ink .rc-card__b { color: rgba(240,237,230,0.78); }
  .rc-card__b p { margin: 0 0 8px; } .rc-card__b p:last-child { margin: 0; }
  .rc-card__b ul { margin: 6px 0 0; padding-left: 18px; } .rc-card__b li { margin: 0 0 4px; }
  .rc > .cs-sec .rc-card { margin-top: 0; }
  .rc-cards + .rc-card, .rc-grid + .rc-card { margin-top: 24px; }

  /* opening screen */
  .rc-h1__sub { display: block; margin-top: 0.12em; font-size: clamp(30px, 0.34em, 58px); line-height: 0.95; color: var(--sky); }
  .rc-hero__say { margin: 0 0 16px; max-width: 640px; font: 600 clamp(17px, 1.5vw, 21px)/1.45 var(--font-body); }
  .rc-start { list-style: none; padding: 0; margin: clamp(28px, 4vw, 44px) 0 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  @media (max-width: 960px) { .rc-start { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 480px) { .rc-start { grid-template-columns: minmax(0, 1fr); } }
  .rc-start a { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; height: 100%; padding: 14px; border: 2px solid var(--line-d); text-decoration: none; transition: border-color .15s, background .15s, transform .1s; }
  .rc-start a:hover { border-color: var(--y); background: rgba(251,191,36,0.08); }
  .rc-start a:active { transform: translateY(1px); }
  .rc-start b { grid-row: span 2; display: grid; place-items: center; width: 34px; height: 34px; background: var(--r); color: #fff; font: 700 13px/1 var(--font-geist-mono), monospace; }
  .rc-start li:nth-child(2) b { background: var(--y); color: var(--ink); }
  .rc-start li:nth-child(3) b { background: var(--b); }
  .rc-start li:nth-child(4) b { background: var(--cream); color: var(--ink); }
  .rc-start span { font: 800 15px/1.25 var(--font-body); }
  .rc-start small { font: 400 12.5px/1.4 var(--font-body); color: rgba(240,237,230,0.66); }

  /* identity */
  .rc-team { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
  .rc-team li { padding: 14px 16px; border-left: 6px solid var(--c, var(--r)); background: #FFFDF7; }
  .rc-team b { display: block; margin-bottom: 4px; font: 800 16px/1.3 var(--font-body); }
  .rc-team span { font: 400 14.5px/1.55 var(--font-body); color: rgba(31,41,55,0.82); }
  .rc-abstract { max-width: 78ch; padding: clamp(18px, 2.4vw, 30px); background: #FFFDF7; border: 2px solid var(--ink); box-shadow: 8px 8px 0 var(--y); }
  .rc-abstract p { margin: 0; font: 400 clamp(16px, 1.45vw, 18.5px)/1.7 var(--font-body); }
  .rc-abstract p::first-letter { float: left; margin: 6px 10px 0 0; font-family: var(--font-display); font-size: 64px; line-height: 0.8; color: var(--r); }

  /* loop with a pause button */
  .rc-loop { position: relative; }
  .rc-loop .cs-video { width: 100%; }
  .rc-loop__btn { position: absolute; right: 8px; bottom: 8px; z-index: 2; display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 2px solid rgba(255,255,255,0.6); background: rgba(13,13,13,0.72); color: #fff; cursor: pointer; font: 700 12px/1 var(--font-body); transition: background .15s, transform .1s; }
  .rc-loop__btn:hover { background: var(--r); border-color: var(--r); }
  .rc-loop__btn:active { transform: scale(0.94); }
  .rc-tall .cs-fig__media .cs-video { aspect-ratio: 9/16; }

  /* playlist */
  .rc-pl__stage { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(18px, 3vw, 40px); align-items: start; }
  @media (max-width: 900px) { .rc-pl__stage { grid-template-columns: minmax(0, 1fr); } }
  .rc-pl__media { border: 2px solid var(--line-d); background: #000; animation: rc-in .35s var(--ease); }
  .cs-sec--paper .rc-pl__media, .cs-sec--cream .rc-pl__media { border-color: var(--ink); }
  .rc-pl__media .cs-video { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; }
  .rc-pl__media--tall .cs-video { object-fit: contain; }
  .rc-pl__media video[controls] { object-fit: contain; }
  .rc-pl__body p { margin: 0 0 10px; font: 400 16px/1.6 var(--font-body); }
  .cs-sec--ink .rc-pl__body p { color: rgba(240,237,230,0.82); }
  .rc-pl__list { list-style: none; padding: 0 0 8px; margin: 16px 0 0; display: grid; grid-auto-flow: column; grid-auto-columns: 168px; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }
  .rc-pl__list li { scroll-snap-align: start; }
  .rc-pl__list button { display: block; width: 100%; height: 100%; padding: 0; border: 2px solid var(--line-d); background: transparent; color: inherit; text-align: left; cursor: pointer; transition: border-color .15s, background .15s; }
  .cs-sec--paper .rc-pl__list button, .cs-sec--cream .rc-pl__list button { border-color: var(--line-l); }
  .rc-pl__list button:hover { border-color: var(--y); }
  .rc-pl__list button[aria-pressed="true"] { border-color: var(--y); background: rgba(251,191,36,0.14); }
  .rc-pl__list img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; background: #000; }
  .rc-pl__list span { display: block; padding: 7px 8px 9px; font: 600 12.5px/1.35 var(--font-body); }
  .rc-pl__list b { display: block; font: 700 11px/1.2 var(--font-geist-mono), monospace; color: var(--y); }
  .cs-sec--paper .rc-pl__list b, .cs-sec--cream .rc-pl__list b { color: var(--r); }
  .rc-pl__list i { font-style: normal; opacity: 0.65; }
  @media (prefers-reduced-motion: reduce) { .rc-pl__media { animation: none; } }

  /* camera angles */
  .rc-angles__stage { position: relative; aspect-ratio: 16/9; background: #000; border: 2px solid var(--line-d); overflow: hidden; }
  .cs-sec--paper .rc-angles__stage, .cs-sec--cream .rc-angles__stage { border-color: var(--ink); }
  .rc-angles__stage .cs-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: 0; transition: opacity .25s; }
  .rc-angles__stage .cs-video.on { opacity: 1; }
  .rc-angles__badge { position: absolute; left: 10px; top: 10px; padding: 6px 10px; background: var(--y); color: var(--ink); font: 800 11px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }
  .rc-angles__bar { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; margin: 12px 0; }
  .rc-angles__bar input { width: 100%; min-height: 44px; accent-color: var(--r); }
  .rc-angles__t { font: 700 13px/1 var(--font-geist-mono), monospace; min-width: 48px; text-align: right; }
  @media (prefers-reduced-motion: reduce) { .rc-angles__stage .cs-video { transition: none; } }

  /* scrolly */
  .rc-scrolly { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
  .rc-scrolly__sticky { position: sticky; top: calc(var(--site-nav-h) + 72px); }
  .rc-scrolly__frame { position: relative; aspect-ratio: 16/10; background: #000; border: 2px solid var(--line-d); overflow: hidden; }
  .cs-sec--paper .rc-scrolly__frame, .cs-sec--cream .rc-scrolly__frame { border-color: var(--ink); }
  .rc-scrolly__m { position: absolute; inset: 0; opacity: 0; transition: opacity .45s var(--ease); }
  .rc-scrolly__m.on { opacity: 1; }
  .rc-scrolly__m img, .rc-scrolly__m .rc-loop, .rc-scrolly__m .cs-video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-scrolly__dots { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
  .rc-scrolly__dots b { display: grid; place-items: center; width: 26px; height: 26px; border: 1.5px solid currentColor; font: 700 11px/1 var(--font-geist-mono), monospace; opacity: 0.4; transition: background .25s, opacity .25s; }
  .rc-scrolly__dots b.on { opacity: 1; background: var(--r); border-color: var(--r); color: #fff; }
  .rc-scrolly__dots span { margin-left: 8px; font: 700 12px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; }
  .rc-scrolly__steps { list-style: none; margin: 0; padding: 0; }
  .rc-scrolly__steps li { min-height: 62vh; padding: 18vh 0 0; opacity: 0.4; transition: opacity .3s; }
  .rc-scrolly__steps li:first-child { padding-top: 4vh; }
  .rc-scrolly__steps li:last-child { min-height: 50vh; }
  .rc-scrolly__steps li.on { opacity: 1; }
  .rc-scrolly__body p { margin: 0 0 12px; font: 400 17px/1.65 var(--font-body); }
  .cs-sec--ink .rc-scrolly__body p { color: rgba(240,237,230,0.85); }
  .rc-scrolly__cap { margin: 6px 0 0; font: 400 13.5px/1.5 var(--font-body); opacity: 0.7; }
  .rc-scrolly__inline { display: none; }
  @media (max-width: 900px) {
    .rc-scrolly { grid-template-columns: minmax(0, 1fr); }
    .rc-scrolly__sticky { display: none; }
    .rc-scrolly__steps li { min-height: 0; padding: 0 0 36px; opacity: 1; }
    .rc-scrolly__inline { display: block; margin: 0 0 14px; aspect-ratio: 16/10; background: #000; border: 2px solid var(--line-d); overflow: hidden; }
    .cs-sec--paper .rc-scrolly__inline, .cs-sec--cream .rc-scrolly__inline { border-color: var(--ink); }
    .rc-scrolly__inline img, .rc-scrolly__inline .rc-loop, .rc-scrolly__inline .cs-video { width: 100%; height: 100%; object-fit: cover; display: block; }
  }
  .rc-scrolly [style*="contain"] { object-fit: contain !important; }
  @media (prefers-reduced-motion: reduce) { .rc-scrolly__m, .rc-scrolly__steps li, .rc-scrolly__dots b { transition: none; } }

  /* hotspots */
  .rc-hot { margin: 0; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 40px); align-items: start; }
  @media (max-width: 860px) { .rc-hot { grid-template-columns: minmax(0, 1fr); } }
  .rc-hot__img { position: relative; border: 2px solid var(--ink); background: #fff; }
  .cs-sec--ink .rc-hot__img { border-color: var(--line-d); }
  .rc-hot__img img { display: block; width: 100%; height: auto; }
  .rc-hot__dot { position: absolute; transform: translate(-50%, -50%); display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 3px solid #fff; border-radius: 50%; background: var(--r); color: #fff; cursor: pointer; font: 700 13px/1 var(--font-geist-mono), monospace; box-shadow: 0 2px 0 rgba(0,0,0,0.35); transition: transform .15s var(--ease), background .15s; }
  .rc-hot__dot:hover { transform: translate(-50%, -50%) scale(1.12); }
  .rc-hot__dot.on { background: var(--y); color: var(--ink); transform: translate(-50%, -50%) scale(1.2); }
  .rc-hot__note { padding: 18px 20px; border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 6px 6px 0 var(--y); min-height: 150px; }
  .cs-sec--ink .rc-hot__note { background: #161616; border-color: var(--line-d); }
  .rc-hot__note p:last-child { margin: 0; font: 400 15.5px/1.6 var(--font-body); }
  .rc-hot__list { list-style: none; padding: 0; margin: 14px 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .rc-hot__list button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 2px solid var(--line-l); background: transparent; color: inherit; cursor: pointer; text-align: left; font: 600 13.5px/1.3 var(--font-body); }
  .cs-sec--ink .rc-hot__list button { border-color: var(--line-d); }
  .rc-hot__list button b { font: 700 12px/1 var(--font-geist-mono), monospace; color: var(--r); }
  .rc-hot__list button[aria-pressed="true"] { border-color: var(--ink); background: var(--y); color: var(--ink); }
  .rc-hot figcaption { margin-top: 10px; font: 400 14px/1.5 var(--font-body); opacity: 0.75; }
  @media (prefers-reduced-motion: reduce) { .rc-hot__dot { transition: none; } }

  /* signal flow */
  .rc-flow { list-style: none; padding: 0; margin: 8px 0 28px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; counter-reset: f; }
  @media (max-width: 860px) { .rc-flow { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
  @media (max-width: 480px) { .rc-flow { grid-template-columns: minmax(0, 1fr); } }
  .rc-flow li { position: relative; padding: 14px 16px; border: 2px solid var(--line-d); border-top: 6px solid var(--c, var(--r)); }
  .cs-sec--paper .rc-flow li, .cs-sec--cream .rc-flow li { border-color: var(--ink); border-top-color: var(--c, var(--r)); }
  .rc-flow li + li::before { content: "→"; position: absolute; left: -24px; top: 50%; transform: translateY(-50%); font: 700 18px/1 var(--font-body); opacity: 0.6; }
  @media (max-width: 860px) { .rc-flow li + li::before { display: none; } }
  .rc-flow b { font: 700 12px/1 var(--font-geist-mono), monospace; color: var(--c, var(--r)); }
  .rc-flow span { display: block; margin: 6px 0 4px; font: 800 16px/1.3 var(--font-body); }
  .rc-flow small { font: 400 13.5px/1.45 var(--font-body); opacity: 0.78; }

  /* scroll-drawn rail on the process timeline */
  .rc-rail .rc-time::before { background: var(--line-l); }
  .rc-rail .rc-time::after { content: ""; position: absolute; left: 14px; top: 6px; width: 3px; height: calc((100% - 12px) * var(--p, 1)); background: var(--r); }
  .rc-rail .rc-time > li::before { z-index: 1; }

  /* reading lists */
  .rc-refs { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
  .rc-refs > li { padding: 16px 18px; border-left: 6px solid var(--c, var(--r)); background: #FFFDF7; }
  .cs-sec--ink .rc-refs > li { background: #161616; }
  .rc-refs b { display: block; margin-bottom: 6px; font: 800 16px/1.35 var(--font-body); }
  .rc-refs p, .rc-refs li li { margin: 0 0 6px; font: 400 15px/1.6 var(--font-body); }
  .rc-refs ul { margin: 6px 0 0; padding-left: 18px; }
  .rc-refs a { text-decoration: underline; text-underline-offset: 3px; }
  .rc-cols { columns: 2 320px; column-gap: clamp(24px, 4vw, 56px); }
  .rc-cols > * { break-inside: avoid; }
  .rc-stat { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 10px 0 18px; }
  .rc-stat div { padding: 14px; border: 2px solid var(--ink); background: #FFFDF7; }
  .cs-sec--ink .rc-stat div { background: #161616; border-color: var(--line-d); }
  .rc-stat b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4vw, 52px); line-height: 1; color: var(--c, var(--r)); }
  .rc-stat span { font: 400 13.5px/1.45 var(--font-body); }

  /* Callout */
  .rc-callout { margin: 24px 0 0; padding: 18px 22px; border: 2px solid var(--ink); border-left: 10px solid var(--c, var(--y)); background: #FFFDF7; font: 600 clamp(16px, 1.4vw, 19px)/1.5 var(--font-body); max-width: 860px; }
  .cs-sec--ink .rc-callout { background: #161616; border-color: var(--line-d); border-left-color: var(--c, var(--y)); }
  /* Tool groups */
  .rc-tools { display: grid; gap: 10px; margin-top: 18px; }
  .rc-tool { border: 2px solid var(--ink); background: #FFFDF7; border-left: 8px solid var(--c, var(--r)); }
  .cs-sec--ink .rc-tool { background: #161616; border-color: var(--line-d); border-left-color: var(--c, var(--r)); }
  .rc-tool summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; font: 800 16px/1.3 var(--font-body); min-height: 44px; }
  .rc-tool summary::-webkit-details-marker { display: none; }
  .rc-tool summary::after { content: "+"; flex: none; font: 400 24px/1 var(--font-display); transition: transform .25s var(--ease); }
  .rc-tool[open] summary::after { transform: rotate(45deg); }
  .rc-tool summary small { margin-left: auto; font: 400 13px/1 var(--font-body); opacity: .7; }
  .rc-tool summary:hover { background: rgba(127,127,127,0.08); }
  .rc-tool summary:focus-visible { outline: 3px solid var(--c, var(--r)); outline-offset: 2px; }
  .rc-tool dl { margin: 0; padding: 4px 18px 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 28px; }
  @media (max-width: 720px) { .rc-tool dl { grid-template-columns: minmax(0, 1fr); } }
  .rc-tool dt { font: 800 14.5px/1.35 var(--font-body); }
  .rc-tool dd { margin: 2px 0 0; font: 400 14.5px/1.5 var(--font-body); opacity: .85; }
  @media (prefers-reduced-motion: reduce) { .rc-tool summary::after { transition: none; } }
  /* Identity: dances beside "Where it comes from" */
  .rc-dances { display: grid; gap: 12px; align-content: start; }
  .rc-dances__k { margin: 0; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--r); }
  .rc-dances__k + .rc-grid { margin-bottom: 10px; }
  .rc-dances .rc-grid { gap: 10px; }
  .rc-dances figcaption { font-size: 12.5px; }
  @media (max-width: 520px) { .rc-dances .rc-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }

  /* Play panel: modes (2×2) and levels, on a light card inside the dark section */
  .rc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .rc-play { margin-top: clamp(36px, 5vw, 64px); padding: clamp(22px, 3.4vw, 48px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--r); }
  .rc-play__h { display: flex; align-items: center; gap: 16px; margin: 0 0 18px; font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.2vw, 60px); line-height: 0.95; text-transform: uppercase; }
  .rc-play__dot { flex: none; width: 0.55em; height: 0.55em; border-radius: 50%; background: var(--r); }
  .rc-play__h--sq { margin-top: clamp(40px, 5vw, 64px); padding-top: clamp(22px, 3vw, 32px); border-top: 2px solid var(--ink); }
  .rc-play__h--sq .rc-play__dot { border-radius: 0; background: var(--y); }
  .rc-play__intro p { margin: 0 0 22px; max-width: 980px; font: 400 clamp(15px, 1.25vw, 18px)/1.55 var(--font-body); }

  .rc-modes { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink); }
  .rc-modes li { padding: clamp(20px, 2.6vw, 32px) clamp(14px, 2.4vw, 32px); }
  .rc-modes li:nth-child(odd) { border-right: 1px solid var(--ink); padding-left: 0; }
  .rc-modes li:nth-child(n+3) { border-top: 1px solid var(--ink); }
  .rc-modes h4 { display: flex; align-items: center; gap: 18px; margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.2vw, 48px); line-height: 0.95; text-transform: uppercase; }
  .rc-modes h4 i { flex: none; width: 0.68em; height: 0.68em; background: var(--c); }
  .rc-modes p { margin: 10px 0 18px; margin-left: calc(clamp(28px, 3.2vw, 48px) * 0.68 + 18px); font: 400 clamp(15px, 1.3vw, 19px)/1.4 var(--font-body); }
  .rc-demo { margin-left: calc(clamp(28px, 3.2vw, 48px) * 0.68 + 18px); display: inline-flex; align-items: center; gap: 14px; min-height: 46px; padding: 10px 22px; border: 2px solid var(--b); background: var(--b); color: #fff; cursor: pointer; font: 400 clamp(18px, 1.6vw, 22px)/1 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; transition: background .15s, color .15s, box-shadow .15s, transform .1s; }
  .rc-demo:hover { background: var(--ink); border-color: var(--ink); box-shadow: 4px 4px 0 var(--c); }
  .rc-demo:active { transform: translate(2px, 2px); box-shadow: none; }
  .rc-demo:focus-visible { outline: 3px solid var(--c); outline-offset: 3px; }
  @media (max-width: 720px) {
    .rc-modes { grid-template-columns: minmax(0, 1fr); }
    .rc-modes li, .rc-modes li:nth-child(odd) { padding: 20px 0; border-right: 0; }
    .rc-modes li + li { border-top: 1px solid var(--ink); }
  }

  .rc-levels { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(14px, 1.8vw, 22px); }
  @media (max-width: 900px) { .rc-levels { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .rc-levels button { display: block; width: 100%; padding: 0; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
  .rc-levels__img { position: relative; display: block; aspect-ratio: 16/9; overflow: hidden; border: 2px solid var(--ink); background: #222; transition: box-shadow .15s, transform .15s; }
  .rc-levels__img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s var(--ease); }
  .rc-levels__play { position: absolute; inset: 0; margin: auto; display: grid; place-items: center; width: 56px; height: 44px; background: rgba(13,13,13,0.8); border: 2px solid rgba(255,255,255,0.7); color: #fff; font-size: 18px; transition: background .15s; }
  .rc-levels__tag { position: absolute; left: 8px; top: 8px; padding: 4px 7px; background: rgba(13,13,13,0.8); color: #fff; font: 700 10px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; }
  .rc-levels b { display: block; margin-top: 12px; font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2vw, 30px); line-height: 1; text-transform: uppercase; color: var(--c); }
  .rc-levels__song { display: block; margin-top: 4px; font: 400 15px/1.35 var(--font-body); }
  .rc-levels button:hover .rc-levels__img { box-shadow: 6px 6px 0 var(--c); transform: translate(-2px, -2px); }
  .rc-levels button:hover .rc-levels__img img { transform: scale(1.04); }
  .rc-levels button:hover .rc-levels__play { background: var(--c); border-color: var(--c); }
  .rc-levels button:active .rc-levels__img { transform: none; box-shadow: none; }
  .rc-levels button:focus-visible { outline: 3px solid var(--c); outline-offset: 4px; }

  .rc-modal { position: fixed; inset: 0; margin: auto; height: fit-content; width: min(1100px, calc(100vw - 32px)); max-height: calc(100vh - 32px); padding: 0; border: 2px solid var(--line-d, #444); background: #111; color: #F0EDE6; overflow: auto; }
  .rc-modal:focus, .rc-modal:focus-visible { outline: none; }
  .rc-modal::backdrop { background: rgba(0,0,0,0.78); }
  .rc-modal[open] { animation: rc-pop .22s var(--ease); }
  @keyframes rc-pop { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: none; } }
  .rc-modal__in { position: relative; display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); border-top: 8px solid var(--c); }
  .rc-modal__media .cs-video, .rc-modal__media video { width: 100%; display: block; aspect-ratio: 16/9; }
  .rc-modal__copy { padding: 26px 56px 26px 26px; }
  .rc-modal__copy p { font: 400 15.5px/1.55 var(--font-body); margin: 0 0 12px; }
  .rc-modal__k { display: inline-block; padding: 5px 9px; background: var(--c); color: #fff; font: 800 11px/1 var(--font-body) !important; letter-spacing: 0.16em; text-transform: uppercase; }
  .rc-modal__copy h3 { margin: 12px 0 12px; font: 800 clamp(20px, 2vw, 26px)/1.25 var(--font-body); }
  .rc-modal__x { position: absolute; top: 10px; right: 10px; z-index: 3; width: 44px; height: 44px; border: 2px solid rgba(255,255,255,0.5); background: #111; color: #fff; font-size: 18px; cursor: pointer; }
  .rc-modal__x:hover { background: var(--r); border-color: var(--r); }
  .rc-modal__x:focus-visible { outline: 3px solid var(--y); outline-offset: 2px; }
  @media (max-width: 800px) { .rc-modal__in { grid-template-columns: minmax(0, 1fr); } .rc-modal__copy { padding: 20px; } }
  @media (prefers-reduced-motion: reduce) { .rc-modal[open] { animation: none; } .rc-levels__img, .rc-levels__img img, .rc-demo { transition: none; } .rc-levels button:hover .rc-levels__img { transform: none; } .rc-levels button:hover .rc-levels__img img { transform: none; } }

  /* Modes: gameplay unfolds inside the cell */
  .rc-demo__ico { font-size: 0.8em; }
  .rc-demo[aria-expanded="true"] { background: var(--ink); border-color: var(--ink); }
  .rc-unfold { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s var(--ease); }
  .rc-unfold[data-open="true"] { grid-template-rows: 1fr; }
  .rc-unfold__in { min-height: 0; overflow: hidden; }
  .rc-unfold[data-open="true"] .rc-unfold__in { padding-top: 20px; animation: rc-fade .4s var(--ease); }
  @keyframes rc-fade { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
  .rc-unfold__media { border: 2px solid var(--ink); box-shadow: 6px 6px 0 var(--c); }
  .rc-unfold__media .cs-video, .rc-unfold__media video { display: block; width: 100%; aspect-ratio: 16/9; }
  .rc-unfold__k { display: inline-block; margin: 20px 0 0 !important; padding: 5px 9px; background: var(--c); color: #fff; font: 800 11px/1 var(--font-body) !important; letter-spacing: 0.16em; text-transform: uppercase; }
  .rc-modes .rc-unfold__k { margin-left: 0 !important; }
  .rc-unfold h5 { margin: 10px 0 8px; font: 800 clamp(18px, 1.6vw, 22px)/1.3 var(--font-body); }
  .rc-modes .rc-unfold__body p { margin: 0 0 10px; font-size: 15.5px; line-height: 1.55; }
  @media (prefers-reduced-motion: reduce) { .rc-unfold { transition: none; } .rc-unfold[data-open="true"] .rc-unfold__in { animation: none; } }

  /* Places panel: light half (places) + dark half (headset clips) */
  .rc-pp { margin-top: clamp(36px, 5vw, 64px); display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--b); }
  .rc-pp__light { position: relative; overflow: hidden; padding: clamp(22px, 3vw, 44px); background: #FBF1E4; color: var(--ink); }
  .rc-pp__dark { padding: clamp(22px, 3vw, 44px); background: #111; color: #F0EDE6; border-left: 2px solid var(--ink); }
  .rc-pp__mark { display: flex; gap: 6px; margin-bottom: 14px; }
  .rc-pp__mark i { display: block; width: 32px; height: 32px; background: var(--b); }
  .rc-pp__mark i + i { background: var(--r); border-radius: 0 32px 0 0; }
  .rc-pp__h { margin: 0 0 clamp(16px, 2vw, 24px); font: 800 clamp(30px, 3.1vw, 54px)/1.02 var(--font-body); letter-spacing: -0.035em; }
  .rc-pp__dark .rc-pp__h { margin-top: 46px; }
  .rc-pp__tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .rc-pp__tabs button { min-height: 60px; padding: 10px 16px; border: 3px solid transparent; background: var(--bg); color: var(--fg); text-align: left; cursor: pointer; font: 800 clamp(16px, 1.75vw, 27px)/1.1 var(--font-body); letter-spacing: -0.015em; transition: transform .15s, box-shadow .15s; }
  .rc-pp__tabs button:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 rgba(17,17,17,0.3); }
  .rc-pp__tabs button[aria-selected="true"] { border-color: var(--ink); box-shadow: 6px 6px 0 var(--ink); transform: translate(-3px, -3px); }
  .rc-pp__tabs button:active { transform: none; box-shadow: none; }
  .rc-pp__tabs button:focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }
  .rc-pp__panel { margin-top: clamp(20px, 2.6vw, 30px); }
  .rc-pp__panel h4, .rc-pp__body { padding-right: 80px; }
  .rc-pp__img { margin: 0; border: 4px solid var(--ink); background: #222; aspect-ratio: 16/9; overflow: hidden; }
  .rc-pp__img img { display: block; width: 100%; height: 100%; object-fit: cover; animation: rc-fade .35s var(--ease); }
  .rc-pp__panel h4 { margin: 16px 0 6px; font: 800 clamp(28px, 3vw, 46px)/1 var(--font-body); letter-spacing: -0.035em; }
  .rc-pp__body p { margin: 0; font: 500 clamp(15px, 1.3vw, 19px)/1.45 var(--font-body); }
  .rc-pp__corner { position: absolute; right: 0; bottom: 0; width: 74px; height: 74px; border-radius: 74px 0 0 0; background: var(--b); }

  .rc-hs__fig { margin: 0 0 clamp(22px, 2.6vw, 32px); }
  .rc-hs__fig:last-child { margin-bottom: 0; }
  .rc-hs__media { border: 3px solid #E8E4DA; background: #222; }
  .rc-hs__media video { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; cursor: pointer; }
  .rc-hs__fig figcaption { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 12px; }
  .rc-hs__fig figcaption b { display: block; font: 800 clamp(18px, 1.8vw, 27px)/1.15 var(--font-body); letter-spacing: -0.02em; }
  .rc-hs__fig figcaption span { display: block; margin-top: 4px; font: 400 13.5px/1.45 var(--font-body); color: rgba(240,237,230,0.7); }
  .rc-hs__play { flex: none; display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 10px 18px; border: 2px solid var(--y); background: var(--y); color: #111; cursor: pointer; font: 800 clamp(15px, 1.4vw, 19px)/1 var(--font-body); white-space: nowrap; transition: background .15s, color .15s, transform .1s; }
  .rc-hs__play i { font-style: normal; font-size: 0.85em; }
  .rc-hs__play:hover { background: #fff; border-color: #fff; }
  .rc-hs__play[aria-pressed="true"] { background: transparent; color: var(--y); }
  .rc-hs__play:active { transform: translate(2px, 2px); }
  .rc-hs__play:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }

  @media (max-width: 1000px) { .rc-pp { grid-template-columns: minmax(0, 1fr); } .rc-pp__dark { border-left: 0; border-top: 2px solid var(--ink); } .rc-pp__dark .rc-pp__h { margin-top: 0; } }
  @media (max-width: 560px) {
    .rc-pp__tabs button { min-height: 52px; padding: 8px 10px; font-size: 15px; }
    .rc-pp__panel h4 { padding-right: 0; } .rc-pp__corner { width: 44px; height: 44px; border-radius: 44px 0 0 0; }
    .rc-pp__body { padding-right: 48px; }
    .rc-hs__fig figcaption { flex-direction: column; align-items: flex-start; }
  }
  @media (prefers-reduced-motion: reduce) { .rc-pp__tabs button, .rc-pp__img img, .rc-hs__play { transition: none; animation: none; } .rc-pp__tabs button:hover, .rc-pp__tabs button[aria-selected="true"] { transform: none; } }

  /* Companions + moods panel */
  .rc-crew { margin-top: clamp(36px, 5vw, 64px); padding: clamp(22px, 3.4vw, 44px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-crew__h { display: flex; align-items: center; gap: 16px; margin: 0 0 22px; padding-bottom: 14px; border-bottom: 3px solid var(--ink); font-family: var(--font-display); font-weight: 400; font-size: clamp(32px, 4vw, 58px); line-height: 0.95; text-transform: uppercase; }
  .rc-crew__h i { flex: none; width: 0.6em; height: 0.6em; border-radius: 50%; background: var(--r); }
  .rc-crew__h--sq { margin-top: clamp(30px, 4vw, 48px); border-bottom: 0; padding-bottom: 0; }
  .rc-crew__h--sq i { border-radius: 0; background: var(--y); }
  .rc-crew__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr); gap: clamp(18px, 2.6vw, 36px); align-items: start; padding-bottom: clamp(24px, 3vw, 36px); border-bottom: 3px solid var(--ink); }
  .rc-crew__stage, .rc-moods__media { position: relative; background: #222; }
  .rc-crew__stage { border: 4px solid var(--ink); }
  .rc-crew__stage video, .rc-moods__media video { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; cursor: pointer; }
  .rc-pv { position: absolute; right: 12px; bottom: 12px; display: inline-flex; align-items: center; gap: 12px; min-height: 44px; min-width: 44px; justify-content: center; padding: 8px 16px; border: 2px solid #fff; background: var(--b); color: #fff; cursor: pointer; font: 400 clamp(17px, 1.5vw, 22px)/1 var(--font-display); letter-spacing: 0.05em; text-transform: uppercase; transition: background .15s, transform .1s; }
  .rc-pv i { font-style: normal; font-size: 0.85em; }
  .rc-pv:hover { background: var(--ink); }
  .rc-pv:active { transform: translate(2px, 2px); }
  .rc-pv:focus-visible { outline: 3px solid var(--y); outline-offset: 3px; }
  .rc-moods__media .rc-pv { right: 10px; bottom: 10px; padding: 0; width: 46px; height: 46px; }
  .rc-crew__copy h4 { margin: 0 0 12px; font-family: var(--font-display); font-weight: 400; font-size: clamp(30px, 3.2vw, 48px); line-height: 0.95; }
  .rc-crew__body p { margin: 0; font: 400 clamp(15px, 1.3vw, 18px)/1.5 var(--font-body); }
  .rc-crew__names { list-style: none; margin: 22px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 2px solid var(--ink); }
  .rc-crew__names li { border-bottom: 2px solid var(--ink); }
  .rc-crew__names li:nth-child(odd) button { border-right: 2px solid var(--ink); }
  .rc-crew__names button { display: block; width: 100%; min-height: 64px; padding: 12px 14px; border: 0; background: none; color: var(--ink); text-align: left; cursor: pointer; font-family: var(--font-display); font-size: clamp(24px, 2.6vw, 40px); line-height: 1; text-transform: uppercase; transition: background .15s, color .15s; }
  .rc-crew__names li:nth-child(even) button { padding-left: 24px; }
  .rc-crew__names button:hover { background: rgba(17,17,17,0.06); }
  .rc-crew__names button[aria-pressed="true"] { background: var(--ink); color: var(--y); }
  .rc-crew__names button:focus-visible { outline: 3px solid var(--b); outline-offset: -3px; }
  .rc-moods { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 2vw, 24px); padding-bottom: clamp(20px, 2.6vw, 30px); border-bottom: 3px solid var(--ink); }
  .rc-moods__box { border: 2px solid var(--ink); background: #fff; }
  .rc-crew + .rc-card { margin-top: clamp(32px, 4vw, 52px) !important; }
  .rc-moods__box h4 { margin: 0; padding: 10px 14px; border-bottom: 2px solid var(--ink); font-family: var(--font-display); font-weight: 400; font-size: clamp(24px, 2.4vw, 36px); line-height: 1; }
  .rc-moods p { margin: 12px 0 0; font: 400 15px/1.45 var(--font-body); }
  @media (max-width: 900px) { .rc-crew__grid { grid-template-columns: minmax(0, 1fr); } .rc-moods { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { .rc-pv, .rc-crew__names button { transition: none; } }

  /* Voices panel */
  .rc-vx { margin-top: clamp(36px, 5vw, 64px); padding: clamp(20px, 3vw, 40px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--r); }
  .rc-vx__top { display: flex; align-items: center; gap: clamp(14px, 2vw, 24px); flex-wrap: wrap; margin-bottom: 18px; }
  .rc-vx__h { display: flex; align-items: center; gap: 16px; margin: 0; font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 4.2vw, 64px); line-height: 0.95; text-transform: uppercase; }
  .rc-vx__tag { margin: 0; padding-left: clamp(14px, 2vw, 24px); border-left: 2px solid var(--ink); font-family: var(--font-display); font-size: clamp(18px, 1.8vw, 28px); line-height: 1.05; text-transform: uppercase; }
  .rc-vx__dots { display: flex; align-items: center; gap: 6px; margin-left: auto; }
  .rc-vx__dots i { display: block; width: 44px; height: 44px; border-radius: 50%; background: var(--b); }
  .rc-vx__dots i:nth-child(2) { width: 34px; height: 34px; background: var(--y); }
  .rc-vx__dots i:nth-child(3) { width: 24px; height: 24px; background: var(--r); }
  .rc-vx__h--dot { margin: clamp(28px, 3.6vw, 44px) 0 16px; }
  .rc-vx__h--dot i { flex: none; width: 0.62em; height: 0.62em; border-radius: 50%; background: var(--r); }
  .rc-vx__box { border: 2px solid var(--ink); }
  .rc-vx__row { list-style: none; margin: 0; padding: 0; display: grid; }
  .rc-vx__row--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rc-vx__row--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rc-vx__card { display: flex; align-items: center; gap: clamp(14px, 2vw, 26px); padding: clamp(18px, 2.4vw, 30px) clamp(16px, 2vw, 26px); border-left: 12px solid var(--c); }
  .rc-vx__card + .rc-vx__card { border-left-width: 12px; box-shadow: inset 2px 0 0 var(--ink); }
  .rc-vx__bot { flex: none; width: clamp(64px, 7vw, 104px); height: auto; }
  .rc-vx__card h4 { margin: 0 0 8px; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3vw, 46px); line-height: 0.95; text-transform: uppercase; }
  .rc-vx__role { margin: -2px 0 8px; font: 400 13.5px/1.35 var(--font-body); }
  .rc-vx__say { margin: 0; font: 400 clamp(15px, 1.35vw, 19px)/1.4 var(--font-body); }
  .rc-vx__bar { display: flex; align-items: center; gap: clamp(14px, 2vw, 28px); margin: 0; padding: 14px clamp(16px, 2.4vw, 30px); border-top: 2px solid var(--ink); background: #FFFDF7; }
  .rc-vx__bar b { flex: none; padding-right: clamp(14px, 2vw, 28px); border-right: 2px solid var(--ink); font-family: var(--font-display); font-weight: 400; font-size: clamp(20px, 2vw, 32px); line-height: 1; text-transform: uppercase; }
  .rc-vx__bar span { font: 400 clamp(14px, 1.25vw, 18px)/1.45 var(--font-body); }
  .rc-vx__bar--y { background: var(--y); }
  .rc-vx__bar--b { margin-top: 18px; padding: clamp(18px, 2.4vw, 28px) clamp(18px, 2.6vw, 34px); border: 2px solid var(--ink); background: var(--b); color: #fff; }
  .rc-vx__bar--b b { border-color: rgba(255,255,255,0.7); font-size: clamp(24px, 2.6vw, 40px); }
  .rc-vx__bar--b span { font-weight: 700; font-size: clamp(16px, 1.6vw, 24px); line-height: 1.3; }
  .rc-vx__bar--fun { margin-top: 12px; border: 2px solid var(--ink); border-left: 10px solid var(--r); }
  @media (max-width: 960px) { .rc-vx__row--3 { grid-template-columns: minmax(0, 1fr); } .rc-vx__row--3 .rc-vx__card + .rc-vx__card { box-shadow: inset 0 2px 0 var(--ink); } }
  @media (max-width: 760px) {
    .rc-vx__row--2 { grid-template-columns: minmax(0, 1fr); } .rc-vx__row--2 .rc-vx__card + .rc-vx__card { box-shadow: inset 0 2px 0 var(--ink); }
    .rc-vx__tag { padding-left: 0; border-left: 0; } .rc-vx__dots { display: none; }
    .rc-vx__bar { flex-direction: column; align-items: flex-start; gap: 8px; } .rc-vx__bar b { padding-right: 0; border-right: 0; }
  }

  /* Playtest sessions board */
  .rc-ps2 { position: relative; overflow: hidden; margin-top: clamp(36px, 5vw, 64px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-ps2__top { position: relative; padding: clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px) clamp(16px, 2vw, 24px); }
  .rc-ps2__sun { position: absolute; top: -90px; right: -90px; width: 230px; height: 230px; border-radius: 50%; background: var(--y); }
  .rc-ps2__h { position: relative; margin: 0; max-width: 18ch; font: 800 clamp(30px, 4.4vw, 68px)/0.98 var(--font-body); letter-spacing: -0.035em; }
  .rc-ps2__sub { position: relative; margin: 10px 0 0; font: 400 clamp(15px, 1.4vw, 20px)/1.3 var(--font-body); }
  .rc-ps2__stage { display: grid; grid-template-columns: clamp(18px, 4.5vw, 64px) minmax(0, 1.9fr) minmax(0, 1fr); border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink); }
  .rc-ps2__bar { background: var(--c); border-right: 2px solid var(--ink); transition: background .3s var(--ease); }
  .rc-ps2__media { position: relative; background: #FBF1E4; animation: rc-fade .35s var(--ease); }
  .rc-ps2__media img, .rc-ps2__media .rc-loop, .rc-ps2__media .cs-video { display: block; width: 100%; height: 100%; aspect-ratio: 3/2; object-fit: cover; }
  .rc-ps2__media .rc-loop .cs-video { background: #000; }
  .rc-ps2__copy { display: flex; flex-direction: column; justify-content: center; gap: 14px; padding: clamp(20px, 3vw, 44px); background: var(--b); color: #fff; border-left: 2px solid var(--ink); }
  .rc-ps2__copy h4 { margin: 0; font: 800 clamp(26px, 3vw, 50px)/1.02 var(--font-body); letter-spacing: -0.03em; }
  .rc-ps2__body p { margin: 0; font: 400 clamp(15px, 1.35vw, 20px)/1.45 var(--font-body); }
  .rc-ps2__body b { color: #fff; }
  .rc-ps2__hint { margin: 4px 0 0; font: 700 14px/1.4 var(--font-body); color: var(--y); }
  .rc-ps2__k { display: flex; align-items: center; gap: 10px; margin: 0; font: 800 12px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }
  .rc-ps2__k i { width: 14px; height: 14px; border: 2px solid #fff; }
  .rc-ps2__btns { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin-top: 6px; }
  .rc-ps2__play { display: inline-flex; align-items: center; gap: 12px; padding: 14px 22px; background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); font: 800 clamp(16px, 1.5vw, 22px)/1 var(--font-body); cursor: pointer; transition: transform .2s var(--ease), box-shadow .2s var(--ease); }
  .rc-ps2__play:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--y); }
  .rc-ps2__back { padding: 0; background: none; border: 0; border-bottom: 2px solid rgba(255,255,255,.6); color: #fff; font: 700 14px/1.5 var(--font-body); cursor: pointer; }
  .rc-ps2__tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rc-ps2__tab { display: flex; align-items: flex-start; gap: 18px; padding: clamp(16px, 2.2vw, 30px); background: none; border: 0; color: var(--ink); text-align: left; cursor: pointer; transition: background .2s var(--ease); }
  .rc-ps2__tab + .rc-ps2__tab { border-left: 2px solid var(--ink); }
  .rc-ps2__tab:hover, .rc-ps2__tab[aria-expanded="true"] { background: #FFFDF7; }
  .rc-ps2__tab i { flex: none; width: clamp(40px, 4.4vw, 64px); aspect-ratio: 1; background: var(--s); transition: transform .25s var(--ease); }
  .rc-ps2__tab[aria-expanded="true"] i { transform: rotate(45deg) scale(.82); }
  .rc-ps2__tab span { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
  .rc-ps2__tab b { font: 800 clamp(19px, 2vw, 32px)/1.05 var(--font-body); letter-spacing: -0.03em; }
  .rc-ps2__tab small { font: 400 13.5px/1.3 var(--font-body); opacity: .75; }
  .rc-ps2__tab u { margin-top: 6px; padding-bottom: 6px; border-bottom: 2px solid var(--ink); text-decoration: none; font: 400 clamp(14px, 1.3vw, 18px)/1.2 var(--font-body); }
  .rc-ps2__drawer { border-top: 2px solid var(--ink); }
  .rc-ps2__drawer[data-open="false"] { border-top-color: transparent; }
  .rc-ps2__drawer[data-open="true"] .rc-unfold__in { padding: clamp(14px, 2vw, 24px); }
  .rc-ps2__clips { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; }
  .rc-ps2__clips button { display: flex; flex-direction: column; width: 100%; padding: 0; background: #FFFDF7; border: 2px solid var(--ink); color: var(--ink); text-align: left; cursor: pointer; transition: transform .2s var(--ease), box-shadow .2s var(--ease); }
  .rc-ps2__clips button:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--s); }
  .rc-ps2__clips button[aria-pressed="true"] { box-shadow: 5px 5px 0 var(--s); outline: 3px solid var(--s); outline-offset: -3px; }
  .rc-ps2__clips img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; border-bottom: 2px solid var(--ink); }
  .rc-ps2__clips span { padding: 10px 12px 12px; font: 600 14px/1.35 var(--font-body); }
  .rc-ps2__clips span b { margin-right: 8px; color: var(--s); filter: brightness(.8); }
  .rc-ps2__clips em { font-style: normal; font-weight: 400; opacity: .7; }
  @media (max-width: 900px) {
    .rc-ps2__stage { grid-template-columns: 14px minmax(0, 1fr); }
    .rc-ps2__copy { grid-column: 1 / -1; border-left: 0; border-top: 2px solid var(--ink); }
    .rc-ps2__tabs { grid-template-columns: minmax(0, 1fr); }
    .rc-ps2__tab + .rc-ps2__tab { border-left: 0; border-top: 2px solid var(--ink); }
    .rc-ps2__sun { width: 140px; height: 140px; top: -60px; right: -60px; }
    .rc-ps2__clips { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  /* 2.3 technology panel */
  .rc-tx { margin-top: clamp(36px, 5vw, 64px); display: grid; grid-template-columns: minmax(0, 1fr) minmax(240px, 0.36fr); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-tx__main { padding: clamp(20px, 3vw, 40px); min-width: 0; }
  .rc-tx__top { display: flex; align-items: flex-start; gap: clamp(14px, 2vw, 24px); padding-bottom: clamp(16px, 2vw, 24px); border-bottom: 2px solid var(--ink); }
  .rc-tx__n { flex: none; padding: 10px 16px; background: var(--y); font: 800 clamp(22px, 2.4vw, 34px)/1 var(--font-body); }
  .rc-tx__h { margin: 0; font: 800 clamp(28px, 3.6vw, 56px)/1 var(--font-body); letter-spacing: -0.035em; }
  .rc-tx__q { margin: 10px 0 0; font: 400 clamp(15px, 1.3vw, 19px)/1.35 var(--font-body); opacity: .75; }
  .rc-tx__clips { list-style: none; margin: clamp(20px, 2.6vw, 32px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(20px, 2.6vw, 32px) clamp(16px, 2vw, 26px); }
  .rc-tx__media { position: relative; border: 2px solid var(--ink); background: #000; }
  .rc-tx__media .cs-video { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; cursor: pointer; }
  .rc-tx__media .rc-pv { left: 12px; right: auto; background: #FBF1E4; color: var(--ink); border-color: var(--ink); }
  .rc-tx__media .rc-pv:hover { background: var(--y); }
  .rc-tx__step { margin: 14px 0 4px; font: 800 11.5px/1.3 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; opacity: .7; }
  .rc-tx__clips h4 { display: flex; align-items: center; gap: 12px; margin: 0 0 6px; font: 800 clamp(20px, 2vw, 30px)/1.1 var(--font-body); letter-spacing: -0.025em; }
  .rc-tx__clips h4 i { flex: none; width: 0.7em; height: 0.9em; background: var(--c); }
  .rc-tx__line { margin: 0; font: 400 clamp(14.5px, 1.25vw, 17px)/1.45 var(--font-body); }
  .rc-tx__foot { grid-column: 1 / -1; padding: clamp(4px, 1vw, 12px) clamp(20px, 3vw, 40px) clamp(20px, 3vw, 36px); }
  .rc-tx__roles { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 2vw, 26px); }
  .rc-tx__roles li { display: flex; gap: clamp(14px, 1.8vw, 22px); padding: clamp(18px, 2.2vw, 28px); background: #FFFDF7; border: 2px solid var(--ink); border-top: 10px solid var(--c); }
  .rc-tx__roles i { flex: none; align-self: flex-start; width: clamp(34px, 3.4vw, 48px); height: clamp(34px, 3.4vw, 48px); background: var(--c); }
  .rc-tx__roles li:nth-child(2) i { border-radius: 50%; }
  .rc-tx__roles h5 { margin: 0 0 10px; font: 800 clamp(20px, 1.9vw, 28px)/1.1 var(--font-body); letter-spacing: -0.02em; }
  .rc-tx__roles p { margin: 0; font: 400 clamp(15px, 1.3vw, 17.5px)/1.55 var(--font-body); }
  .rc-tx__credit { margin: 16px 0 0; padding-left: 12px; border-left: 6px solid var(--b); font: 400 clamp(14px, 1.25vw, 17px)/1.45 var(--font-body); }
  .rc-tx__credit a { color: var(--b); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
  .rc-tx__flow { align-self: start; display: flex; flex-direction: column; margin: clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px) 0; padding: clamp(22px, 2.8vw, 36px); background: var(--b); color: #fff; border: 2px solid var(--ink); }
  .rc-tx__flow h4 { margin: 0 0 22px; font: 800 clamp(26px, 2.6vw, 40px)/1.02 var(--font-body); letter-spacing: -0.03em; }
  .rc-tx__flow ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 34px; }
  .rc-tx__flow li { position: relative; padding: 16px 12px; background: #FBF1E4; color: var(--ink); text-align: center; font: 800 clamp(16px, 1.5vw, 22px)/1.1 var(--font-body); }
  .rc-tx__flow li + li::before { content: "↓"; position: absolute; left: 50%; top: -31px; transform: translateX(-50%); color: var(--y); font: 900 26px/1 var(--font-body); }
  .rc-tx__flow p { margin: auto 0 0; padding-top: 22px; border-top: 2px solid rgba(255,255,255,.6); font: 400 clamp(14px, 1.2vw, 17px)/1.45 var(--font-body); }
  .rc-tx__flow ol + p { margin-top: 32px; }
  @media (max-width: 1100px) { .rc-tx { grid-template-columns: minmax(0, 1fr); } .rc-tx__flow { margin: 0 clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px); } }
  @media (max-width: 860px) {
    .rc-tx__roles { grid-template-columns: minmax(0, 1fr); }
  }
  @media (max-width: 640px) { .rc-tx__clips { grid-template-columns: minmax(0, 1fr); } .rc-tx__top { flex-direction: column; } }

  /* 2.4 "Inside Reachoreo" gallery */
  .rc-in { position: relative; overflow: hidden; isolation: isolate; margin-top: clamp(36px, 5vw, 64px); padding: clamp(22px, 3.4vw, 52px); background: #0E0E0E; color: #fff; border: 2px solid var(--line-d); border-radius: 18px; }
  .rc-in__swoop { position: absolute; z-index: -1; border-radius: 50%; border: clamp(40px, 6vw, 90px) solid var(--y); pointer-events: none; }
  .rc-in__swoop--a { width: clamp(420px, 52vw, 820px); aspect-ratio: 1; top: clamp(-560px, -36vw, -300px); right: clamp(-520px, -32vw, -280px); }
  .rc-in__swoop--b { width: clamp(420px, 48vw, 760px); aspect-ratio: 1; bottom: clamp(-520px, -34vw, -300px); left: clamp(-500px, -32vw, -280px); }
  .rc-in__hero { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr); gap: clamp(20px, 3vw, 44px); align-items: center; }
  .rc-in__k { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; font: 700 12px/1.3 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,.7); }
  .rc-in__k b { padding: 5px 8px; background: var(--y); color: var(--ink); }
  .rc-in__h { margin: 0; color: var(--y); font: 900 clamp(40px, 5vw, 84px)/0.9 var(--font-body); letter-spacing: -0.05em; }
  .rc-in__h span { display: block; }
  .rc-in__say { margin: 18px 0 0; max-width: 34ch; font: 400 clamp(16px, 1.5vw, 21px)/1.4 var(--font-body); color: rgba(255,255,255,.88); }
  .rc-in__feat { margin: 0; border: 4px solid #FBF1E4; border-radius: 18px; overflow: hidden; background: #000; }
  .rc-in__feat img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; }
  .rc-in__hint { margin: clamp(26px, 3.4vw, 44px) 0 12px; font: 600 13.5px/1.4 var(--font-body); color: rgba(255,255,255,.7); }
  .rc-in .rc-chips { gap: clamp(10px, 1.4vw, 18px); margin-bottom: clamp(18px, 2.4vw, 30px); }
  .rc-in .rc-chips button { min-height: 50px; padding: 10px clamp(16px, 2vw, 30px); border: 2px solid #FBF1E4; border-radius: 8px; background: #0E0E0E; color: #fff; font: 800 clamp(13px, 1.1vw, 16px)/1 var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; }
  .rc-in .rc-chips button:hover { background: #222; }
  .rc-in .rc-chips button[aria-pressed="true"] { background: var(--y); border-color: var(--y); color: var(--ink); }
  .rc-in .rc-chips button span { color: inherit; }
  .rc-gal__grid--cards { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: clamp(14px, 1.8vw, 24px) !important; }
  .rc-gal__grid--cards .rc-gcard { position: relative; display: flex; flex-direction: column; width: 100%; height: 100%; padding: 0; border: 3px solid #FBF1E4; border-radius: 14px; background: #FBF1E4; color: var(--ink); text-align: left; cursor: zoom-in; overflow: hidden; transition: transform .25s var(--ease), box-shadow .25s var(--ease); }
  .rc-gal__grid--cards .rc-gcard:hover { transform: translateY(-4px); box-shadow: 0 10px 0 var(--y); }
  .rc-gal__grid--cards .rc-gcard img { aspect-ratio: 16/10; border-radius: 10px 10px 0 0; background: #000; }
  .rc-gal__grid--cards .rc-gcard:hover img { transform: none; }
  .rc-gcard__txt { display: flex !important; flex-direction: column; gap: 4px; margin: 0 !important; padding: 14px 64px 16px 18px; color: var(--ink) !important; }
  .rc-gcard__txt b { font: 800 clamp(17px, 1.6vw, 24px)/1.15 var(--font-body); letter-spacing: -0.02em; }
  .rc-gcard__txt small { font: 400 clamp(13px, 1.1vw, 15.5px)/1.35 var(--font-body); color: rgba(31,41,55,.8); }
  .rc-gcard__go { position: absolute; right: 16px; bottom: 16px; display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: var(--y); color: var(--ink); font: 800 18px/1 var(--font-body); font-style: normal; transition: transform .2s var(--ease); }
  .rc-gcard:hover .rc-gcard__go { transform: translateX(3px); }
  @media (max-width: 900px) { .rc-in__hero { grid-template-columns: minmax(0, 1fr); } .rc-gcard__txt { padding-right: 56px; } }
  @media (max-width: 680px) { .rc-gal__grid--cards { grid-template-columns: minmax(0, 1fr) !important; } .rc-in .rc-chips button { min-height: 44px; letter-spacing: 0.1em; } }

  /* 4.1 tool board */
  .rc-tb { margin-top: clamp(24px, 3vw, 36px); padding: clamp(18px, 2.6vw, 36px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--r); }
  .rc-tb__key { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; padding-bottom: 16px; margin-bottom: 6px; border-bottom: 2px solid var(--ink); font: 700 12px/1.2 var(--font-body); letter-spacing: 0.1em; text-transform: uppercase; }
  .rc-tb__key span { display: inline-flex; align-items: center; gap: 7px; }
  .rc-tb__key i { width: 12px; height: 12px; background: var(--c); }
  .rc-tb__key b { margin-left: auto; padding: 6px 10px; background: var(--ink); color: #FBF1E4; }
  .rc-tb__group { padding: clamp(16px, 2vw, 24px) 0; }
  .rc-tb__group + .rc-tb__group { border-top: 2px dashed rgba(17,17,17,.25); }
  .rc-tb__group h4 { display: flex; align-items: center; gap: 12px; margin: 0 0 14px; font: 800 clamp(20px, 2vw, 28px)/1.1 var(--font-body); letter-spacing: -0.02em; }
  .rc-tb__group h4 i { width: 18px; height: 18px; background: var(--c); }
  .rc-tb__group h4 small { padding: 3px 8px; border: 2px solid var(--ink); font: 700 12px/1 var(--font-body); }
  .rc-tb__group ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); gap: 12px; }
  .rc-tb__group li { display: flex; }
  .rc-tb__tile { display: flex; align-items: flex-start; gap: 12px; width: 100%; padding: 12px; background: #FFFDF7; border: 2px solid var(--ink); color: var(--ink); text-decoration: none; transition: transform .2s var(--ease), box-shadow .2s var(--ease); }
  a.rc-tb__tile:hover, a.rc-tb__tile:focus-visible { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--c); }
  .rc-tb__ico { flex: none; display: grid; place-items: center; width: 48px; height: 48px; background: var(--c); color: var(--f, #fff); }
  .rc-tb__ico svg { width: 30px; height: 30px; }
  .rc-tb__txt { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
  .rc-tb__txt b { font: 800 15.5px/1.2 var(--font-body); }
  .rc-tb__txt b em { font-style: normal; color: var(--b); }
  .rc-tb__txt small { font: 400 13.5px/1.4 var(--font-body); color: rgba(17,17,17,.78); }
  @media (max-width: 600px) { .rc-tb__key span { display: none; } .rc-tb__key b { margin-left: 0; } .rc-tb__group ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .rc-tb__tile { flex-direction: column; gap: 8px; padding: 10px; } .rc-tb__ico { width: 40px; height: 40px; } .rc-tb__ico svg { width: 24px; height: 24px; } .rc-tb__txt b { font-size: 14px; } .rc-tb__txt small { font-size: 12.5px; } }

  /* Reel: night-blue player with a side list (Reachy's first reactions) */
  .rc-reel { position: relative; margin-top: clamp(24px, 3vw, 40px); padding: clamp(18px, 2.6vw, 36px); background: radial-gradient(120% 80% at 20% 0%, #13306B 0%, #0A1633 55%, #070E22 100%); color: #fff; border: 1px solid rgba(56,189,248,.35); border-radius: 16px; box-shadow: 0 0 0 1px rgba(56,189,248,.08), 0 20px 60px rgba(7,14,34,.35); }
  .rc-reel__top { display: flex; align-items: center; gap: 16px; margin-bottom: clamp(16px, 2vw, 26px); }
  .rc-reel__top i { flex: none; width: 0; height: 0; border-left: 22px solid #38BDF8; border-top: 14px solid transparent; border-bottom: 14px solid transparent; filter: drop-shadow(0 0 8px rgba(56,189,248,.7)); }
  .rc-reel__top h3 { margin: 0; font: 800 clamp(24px, 3vw, 44px)/1.05 var(--font-body); letter-spacing: -0.03em; color: #fff; }
  .rc-reel__top span { flex: 1; height: 2px; min-width: 40px; background: linear-gradient(90deg, rgba(56,189,248,.8), rgba(56,189,248,0)); }
  .rc-reel__grid { display: grid; grid-template-columns: minmax(0, 2.2fr) minmax(220px, 1fr); gap: clamp(14px, 1.8vw, 24px); align-items: start; }
  .rc-reel__stage .cs-video { display: block; width: 100%; aspect-ratio: 16/9; background: #000; border: 1px solid rgba(56,189,248,.45); border-radius: 12px; }
  .rc-reel__now { margin: 12px 0 0; font: 600 14px/1.4 var(--font-body); color: rgba(255,255,255,.85); }
  .rc-reel__now b { color: #38BDF8; margin-right: 4px; }
  .rc-reel__note { margin: 6px 0 0; max-width: 62ch; font: 400 14.5px/1.55 var(--font-body); color: rgba(255,255,255,.72); }
  .rc-reel__list { list-style: none; margin: 0; padding: 0 6px 0 0; display: flex; flex-direction: column; gap: 10px; max-height: clamp(320px, 33vw, 480px); overflow-y: auto; scrollbar-color: rgba(56,189,248,.5) transparent; }
  .rc-reel__list button { display: flex; align-items: center; gap: 14px; width: 100%; padding: 8px; background: rgba(10,22,51,.7); border: 1px solid rgba(255,255,255,.12); border-radius: 12px; color: #fff; text-align: left; cursor: pointer; transition: background .2s, border-color .2s; }
  .rc-reel__list button:hover { border-color: rgba(56,189,248,.6); }
  .rc-reel__list button[aria-pressed="true"] { background: linear-gradient(135deg, #1747C9, #0F2E8A); border-color: #38BDF8; box-shadow: 0 0 18px rgba(56,189,248,.35); }
  .rc-reel__thumb { position: relative; flex: none; width: 46%; max-width: 150px; aspect-ratio: 16/10; border-radius: 8px; overflow: hidden; background: #000; }
  .rc-reel__thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .rc-reel__thumb i { position: absolute; left: 6px; bottom: 6px; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 6px; background: rgba(10,22,51,.85); font-style: normal; font-size: 11px; }
  .rc-reel__thumb em { position: absolute; right: 6px; bottom: 6px; padding: 3px 6px; border-radius: 6px; background: rgba(0,0,0,.7); font: 700 11.5px/1 var(--font-body); font-style: normal; }
  .rc-reel__txt { display: flex; flex-direction: column; gap: 4px; font: 700 clamp(14px, 1.2vw, 17px)/1.2 var(--font-body); }
  .rc-reel__txt b { color: #38BDF8; font: 800 clamp(18px, 1.7vw, 24px)/1 var(--font-body); }
  .rc-reel__h4 { margin: clamp(24px, 3vw, 36px) 0 14px; padding-top: clamp(18px, 2.4vw, 28px); border-top: 1px solid rgba(56,189,248,.3); font: 800 clamp(18px, 1.8vw, 24px)/1.2 var(--font-body); color: #fff; }
  .rc-reel__extras { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
  .rc-reel__media { position: relative; border: 1px solid rgba(56,189,248,.4); border-radius: 12px; overflow: hidden; background: #000; }
  .rc-reel__media .cs-video, .rc-reel__media img { display: block; width: 100%; aspect-ratio: 16/10; object-fit: cover; }
  .rc-reel__media .rc-pv { left: 10px; right: auto; bottom: 10px; min-height: 38px; padding: 6px 12px; border: 1px solid rgba(255,255,255,.7); border-radius: 8px; background: rgba(10,22,51,.85); font-size: 15px; }
  .rc-reel__extras p { display: flex; align-items: baseline; gap: 10px; margin: 10px 0 2px; font: 800 16px/1.25 var(--font-body); }
  .rc-reel__extras p em { font: 700 12px/1 var(--font-body); font-style: normal; color: #38BDF8; }
  .rc-reel__extras small { font: 400 13.5px/1.4 var(--font-body); color: rgba(255,255,255,.7); }
  @media (max-width: 860px) {
    .rc-reel__grid { grid-template-columns: minmax(0, 1fr); }
    .rc-reel__list { flex-direction: row; max-height: none; overflow-x: auto; overflow-y: hidden; padding: 0 0 6px; }
    .rc-reel__list li { flex: none; width: 220px; }
    .rc-reel__list button { flex-direction: column; align-items: stretch; gap: 8px; }
    .rc-reel__thumb { width: 100%; max-width: none; }
    .rc-reel__txt { flex-direction: row; align-items: baseline; gap: 8px; }
  }
  @media (max-width: 600px) { .rc-reel__extras { grid-template-columns: minmax(0, 1fr); } }

  /* 4.1 Projects I studied */
  .rc-st { margin-top: clamp(36px, 5vw, 60px); padding: clamp(18px, 2.6vw, 36px); background: #FBF1E4; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--c); transition: box-shadow .3s var(--ease); }
  .rc-st__top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; padding-bottom: 18px; border-bottom: 2px solid var(--ink); }
  .rc-st__top h3 { margin: 0; font: 800 clamp(26px, 3.2vw, 46px)/1.02 var(--font-body); letter-spacing: -0.03em; }
  .rc-st__top h3 span { display: block; margin-top: 8px; font: 400 clamp(15px, 1.4vw, 19px)/1.35 var(--font-body); letter-spacing: 0; color: rgba(17,17,17,.75); }
  .rc-st__loop { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
  .rc-st__loop li { display: inline-flex; align-items: center; gap: 7px; padding: 6px 10px 6px 6px; border: 2px solid var(--ink); background: #FFFDF7; font: 700 12.5px/1 var(--font-body); }
  .rc-st__loop li + li::before { content: "→"; margin: 0 2px 0 -2px; font-weight: 800; }
  .rc-st__loop b { display: grid; place-items: center; width: 20px; height: 20px; background: var(--ink); color: #FBF1E4; font: 800 11px/1 var(--font-body); }
  .rc-st__tabs { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0; }
  .rc-st__tabs button { display: inline-flex; align-items: center; gap: 10px; min-height: 46px; padding: 8px 16px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); font: 800 14px/1.1 var(--font-body); cursor: pointer; transition: transform .15s var(--ease), box-shadow .15s var(--ease); }
  .rc-st__tabs button i { width: 14px; height: 14px; background: var(--s); }
  .rc-st__tabs button small { padding: 3px 7px; background: rgba(17,17,17,.08); font: 700 11.5px/1 var(--font-body); }
  .rc-st__tabs button:hover { transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--s); }
  .rc-st__tabs button[aria-selected="true"] { background: var(--ink); color: #FBF1E4; box-shadow: 4px 4px 0 var(--s); }
  .rc-st__tabs button[aria-selected="true"] small { background: rgba(251,241,228,.18); }
  .rc-st__panel { animation: rc-fade .35s var(--ease); }
  .rc-st__games { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 1.8vw, 22px); }
  .rc-st__games li { border: 2px solid var(--ink); background: #FFFDF7; }
  .rc-st__vid .cs-video { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; background: #000; border-bottom: 2px solid var(--ink); }
  .rc-st__cap { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; padding: 12px 14px 14px; }
  .rc-st__cap b { font: 800 clamp(17px, 1.6vw, 22px)/1.15 var(--font-body); letter-spacing: -0.02em; }
  .rc-st__cap small { font: 400 13px/1.3 var(--font-body); color: rgba(17,17,17,.65); }
  .rc-st__kept { display: flex; align-items: center; gap: 8px; width: 100%; margin-top: 6px; font: 600 14px/1.35 var(--font-body); }
  .rc-st__kept em { flex: none; padding: 3px 7px; background: var(--c); color: #fff; font: 800 10.5px/1 var(--font-body); font-style: normal; letter-spacing: 0.12em; text-transform: uppercase; }
  .rc-st[style*="yellow"] .rc-st__kept em { color: var(--ink); }
  .rc-st__repos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 12px; }
  .rc-st__repos a { position: relative; display: flex; gap: 14px; height: 100%; padding: 16px 44px 16px 16px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); text-decoration: none; transition: transform .2s var(--ease), box-shadow .2s var(--ease); }
  .rc-st__repos a:hover, .rc-st__repos a:focus-visible { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--c); }
  .rc-st__gh { flex: none; display: grid; place-items: center; width: 48px; height: 48px; background: var(--ink); color: #FBF1E4; }
  .rc-st__gh svg { width: 28px; height: 28px; }
  .rc-st__rtxt { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .rc-st__rtxt small { font: 600 12.5px/1.2 var(--font-geist-mono), monospace; color: rgba(17,17,17,.6); overflow-wrap: anywhere; }
  .rc-st__rtxt b { font: 800 16.5px/1.2 var(--font-body); overflow-wrap: anywhere; }
  .rc-st__line { font: 400 14px/1.4 var(--font-body); color: rgba(17,17,17,.8); }
  .rc-st__go { position: absolute; top: 14px; right: 14px; font: 800 18px/1 var(--font-body); color: var(--b); }
  .rc-st__note { margin: 16px 0 0; font: 400 13px/1.45 var(--font-body); color: rgba(17,17,17,.65); }
  @media (max-width: 760px) { .rc-st__games { grid-template-columns: minmax(0, 1fr); } .rc-st__tabs { gap: 8px; } .rc-st__tabs button { flex: 1 1 100%; justify-content: flex-start; } .rc-st__tabs button small { margin-left: auto; } }

  /* First user testing sessions (Beat in Sync) */
  .rc-lx { margin-top: clamp(28px, 4vw, 48px); padding: clamp(18px, 2.6vw, 36px); background: #FFFDF7; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-lx__top { padding-bottom: 16px; margin-bottom: 18px; border-bottom: 2px solid var(--ink); }
  .rc-lx__k { display: flex; align-items: center; gap: 10px; margin: 0 0 10px; font: 700 12px/1.2 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(17,17,17,.7); }
  .rc-lx__k b { padding: 5px 8px; background: var(--y); color: var(--ink); }
  .rc-lx__top h3 { margin: 0; font: 800 clamp(26px, 3.2vw, 46px)/1.04 var(--font-body); letter-spacing: -0.03em; }
  .rc-lx__sub { margin: 8px 0 0; font: 400 clamp(15px, 1.35vw, 19px)/1.4 var(--font-body); color: rgba(17,17,17,.75); }
  .rc-reel--bare { margin-top: 0; }
  .rc-reel__note p { margin: 0; }
  .rc-lx__h4 { display: flex; align-items: center; gap: 12px; margin: clamp(24px, 3vw, 36px) 0 14px; font: 800 clamp(20px, 2vw, 28px)/1.1 var(--font-body); letter-spacing: -0.02em; }
  .rc-lx__h4 i { width: 18px; height: 18px; border-radius: 50%; background: var(--r); }
  .rc-lx__cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .rc-lx__cards li { display: flex; flex-direction: column; gap: 8px; padding: 16px; background: #FBF1E4; border: 2px solid var(--ink); border-top: 10px solid var(--c); }
  .rc-lx__cards small { font: 800 11px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: rgba(17,17,17,.6); }
  .rc-lx__cards b { font: 800 clamp(17px, 1.6vw, 22px)/1.15 var(--font-body); letter-spacing: -0.02em; }
  .rc-lx__cards .rc-lx__big { font-size: clamp(36px, 3.8vw, 56px); line-height: 1; letter-spacing: -0.04em; }
  .rc-lx__big span { font-size: .45em; letter-spacing: 0; opacity: .7; }
  .rc-lx__cards p { margin: auto 0 0; font: 400 14px/1.45 var(--font-body); color: rgba(17,17,17,.8); }
  .rc-lx__pipe { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 14px; padding: 12px 14px; border: 2px dashed rgba(17,17,17,.35); }
  .rc-lx__pipe > span { font: 800 11.5px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; }
  .rc-lx__pipe ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .rc-lx__pipe li { padding: 6px 10px; background: var(--ink); color: #FBF1E4; font: 600 13px/1.2 var(--font-body); }
  .rc-lx__take { display: flex; align-items: center; gap: clamp(14px, 2vw, 26px); margin: 16px 0 0; padding: clamp(16px, 2.2vw, 24px) clamp(16px, 2.4vw, 28px); background: var(--b); color: #fff; border: 2px solid var(--ink); }
  .rc-lx__take b { flex: none; padding-right: clamp(14px, 2vw, 26px); border-right: 2px solid rgba(255,255,255,.7); font-family: var(--font-display); font-weight: 400; font-size: clamp(22px, 2.4vw, 36px); line-height: 1; text-transform: uppercase; }
  .rc-lx__take span { font: 700 clamp(15px, 1.4vw, 20px)/1.4 var(--font-body); }
  @media (max-width: 960px) { .rc-lx__cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .rc-lx__cards { grid-template-columns: minmax(0, 1fr); } .rc-lx__take { flex-direction: column; align-items: flex-start; gap: 8px; } .rc-lx__take b { padding-right: 0; border-right: 0; } }

  /* ── Space & logistics: one organized panel ── */
  .rc-sp { margin-top: clamp(24px, 4vw, 48px); padding: clamp(18px, 2.6vw, 36px); background: #FFFDF7; color: var(--ink); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--r); }
  .rc-sp__top { padding-bottom: 20px; border-bottom: 2px solid var(--ink); }
  .rc-sp__k { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 10px; font: 700 12px/1.2 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(17,17,17,.7); }
  .rc-sp__k b { padding: 5px 8px; background: var(--r); color: #fff; }
  .rc-sp__top h3 { margin: 0; font: 800 clamp(26px, 3.2vw, 46px)/1.04 var(--font-body); letter-spacing: -0.03em; max-width: 22ch; }
  .rc-sp__time { list-style: none; margin: 20px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 2px solid var(--ink); }
  .rc-sp__time li { position: relative; padding: 14px 16px 14px 20px; border-left: 2px solid var(--ink); background: #FBF1E4; }
  .rc-sp__time li:first-child { border-left: 0; }
  .rc-sp__time li::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 6px; background: var(--c); }
  .rc-sp__time span { display: block; margin-bottom: 6px; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(17,17,17,.65); }
  .rc-sp__time b { display: block; font: 700 15.5px/1.3 var(--font-body); }
  .rc-sp__say { margin: 16px 0 0; max-width: 70ch; font: 400 16px/1.6 var(--font-body); }
  .rc-sp__row { padding-top: clamp(20px, 3vw, 32px); }
  .rc-sp__row + .rc-sp__row { margin-top: clamp(20px, 3vw, 32px); border-top: 2px dashed rgba(17,17,17,.25); }
  .rc-sp__h { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; margin: 0 0 16px; font: 800 clamp(20px, 2vw, 26px)/1.1 var(--font-body); letter-spacing: -0.02em; }
  .rc-sp__h i { font: 700 12px/1 var(--font-geist-mono), monospace; font-style: normal; padding: 5px 7px; background: var(--ink); color: #fff; align-self: center; }
  .rc-sp__h span { margin-left: auto; font: 500 13px/1.3 var(--font-body); letter-spacing: 0; color: rgba(17,17,17,.62); }
  /* plan: tall portrait image beside a note and a one-column list that fill its height */
  .rc-sp .rc-hot { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: stretch; gap: clamp(16px, 2.4vw, 32px); }
  .rc-sp .rc-hot__img { border-color: var(--ink); max-height: 760px; aspect-ratio: 2 / 3; justify-self: center; width: 100%; }
  .rc-sp .rc-hot__img img { height: 100%; object-fit: contain; }
  .rc-sp .rc-hot__side { display: flex; flex-direction: column; gap: 14px; }
  .rc-sp .rc-hot__note { background: #FBF1E4; border-color: var(--ink); min-height: 0; box-shadow: 6px 6px 0 var(--y); }
  .rc-sp .rc-hot__note h4 { margin: 4px 0 8px; }
  .rc-sp .rc-hot__list { margin: 0; flex: 1; grid-template-columns: minmax(0, 1fr); grid-auto-rows: 1fr; gap: 6px; }
  .rc-sp .rc-hot__list button { height: 100%; border-color: rgba(17,17,17,.22); background: #fff; color: var(--ink); font-size: 15px; }
  .rc-sp .rc-hot__list button b { display: grid; place-items: center; flex: none; width: 28px; height: 28px; border-radius: 50%; background: var(--r); color: #fff; }
  .rc-sp .rc-hot__list button[aria-pressed="true"] { border-color: var(--ink); background: var(--y); }
  .rc-sp .rc-hot__list button[aria-pressed="true"] b { background: var(--ink); }
  /* compare + two videos */
  .rc-sp__duo { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: clamp(14px, 2vw, 24px); align-items: start; }
  .rc-sp .rc-compare__btns { display: none; }
  .rc-sp .rc-compare figcaption { color: rgba(17,17,17,.7); }
  .rc-sp__vids { display: grid; gap: clamp(14px, 2vw, 20px); }
  .rc-sp__vid { margin: 0; border: 2px solid var(--ink); background: #fff; }
  .rc-sp__vid > div, .rc-sp__media { position: relative; aspect-ratio: 16 / 9; background: #000; overflow: hidden; }
  .rc-sp__vid video { display: block; width: 100%; height: 100%; object-fit: cover; }
  .rc-sp__media .rc-pv { right: 8px; bottom: 8px; padding: 6px 12px; }
  .rc-sp__vid figcaption { display: flex; flex-wrap: wrap; gap: 4px 8px; padding: 10px 12px; border-top: 2px solid var(--ink); font: 400 14px/1.4 var(--font-body); }
  .rc-sp__vid figcaption b { font-weight: 800; }
  @media (max-width: 860px) {
    .rc-sp__time { grid-template-columns: minmax(0, 1fr); }
    .rc-sp__time li { border-left: 0; border-top: 2px solid var(--ink); }
    .rc-sp__time li:first-child { border-top: 0; }
    .rc-sp__h span { margin-left: 0; flex-basis: 100%; }
    .rc-sp .rc-hot { grid-template-columns: minmax(0, 1fr); }
    .rc-sp .rc-hot__img { max-width: 440px; }
    .rc-sp__duo { grid-template-columns: minmax(0, 1fr); }
    .rc-sp__vids { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 520px) { .rc-sp__vids { grid-template-columns: minmax(0, 1fr); } }

  /* ── Mocap reference before the move library ── */
  .rc-src { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: clamp(16px, 2.4vw, 28px); align-items: center; margin: 0 0 clamp(20px, 3vw, 32px); padding: clamp(14px, 2vw, 22px); border: 2px solid var(--line-d); border-left: 8px solid var(--y); }
  .rc-src__k { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 10px; font: 700 11.5px/1.2 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; opacity: .8; }
  .rc-src__k b { padding: 4px 7px; background: var(--y); color: var(--ink); }
  .rc-src__txt p:last-child { margin: 0; font: 400 15.5px/1.6 var(--font-body); }
  .rc-src__clips { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .rc-src__clips li > div { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #000; border: 2px solid var(--line-d); }
  .rc-src__clips video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-src__clips span { display: block; margin-top: 6px; font: 600 13px/1.3 var(--font-body); }
  @media (max-width: 860px) { .rc-src { grid-template-columns: minmax(0, 1fr); } }

  /* ── 4.3 Risk board ── */
  .rc-rk { display: grid; grid-template-columns: minmax(220px, 0.8fr) minmax(0, 2.2fr); border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-rk__list { display: flex; flex-direction: column; border-right: 2px solid var(--ink); background: #FBF1E4; }
  .rc-rk__list button { position: relative; display: flex; align-items: center; gap: 12px; flex: 1; min-height: 56px; padding: 12px 16px; border: 0; border-bottom: 2px solid var(--ink); background: transparent; color: var(--ink); cursor: pointer; text-align: left; font: 700 15px/1.3 var(--font-body); transition: background .15s; }
  .rc-rk__list button:last-child { border-bottom: 0; }
  .rc-rk__list button b { display: grid; place-items: center; flex: none; width: 34px; height: 34px; background: var(--c); color: #fff; font: 700 12px/1 var(--font-geist-mono), monospace; }
  .rc-rk__list button:hover { background: #fff; }
  .rc-rk__list button[aria-selected="true"] { background: var(--ink); color: #fff; }
  .rc-rk__list button[aria-selected="true"]::after { content: ""; position: absolute; right: -2px; top: 0; bottom: 0; width: 6px; background: var(--c); }
  .rc-rk__list button:focus-visible { outline: 3px solid var(--b); outline-offset: -3px; }
  .rc-rk__stage { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
  .rc-rk__media { position: relative; min-height: 100%; background: #000; border-right: 2px solid var(--ink); }
  .rc-rk__media > div, .rc-rk__media > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .rc-rk__media img, .rc-rk__media video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-rk__body { padding: clamp(18px, 2.4vw, 28px); }
  .rc-rk__k { margin: 0 0 8px; font: 700 11.5px/1 var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c); }
  .rc-rk__body h4 { margin: 0 0 18px; font: 800 clamp(22px, 2.2vw, 30px)/1.1 var(--font-body); letter-spacing: -0.02em; }
  .rc-rk__pair { display: grid; gap: 12px; }
  .rc-rk__pair > div { padding: 14px 16px; border: 2px solid var(--ink); background: #fff; }
  .rc-rk__pair span { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 8px; padding: 4px 8px; font: 800 11px/1 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: #fff; }
  .rc-rk__pair i { font-style: normal; font-size: 10px; }
  .rc-rk__cost span { background: var(--r); }
  .rc-rk__gain span { background: var(--b); }
  .rc-rk__cost { box-shadow: 5px 5px 0 var(--r); }
  .rc-rk__gain { box-shadow: 5px 5px 0 var(--b); }
  .rc-rk__pair p { margin: 0; font: 400 15.5px/1.55 var(--font-body); }
  @media (max-width: 1000px) {
    .rc-rk { grid-template-columns: minmax(0, 1fr); }
    .rc-rk__list { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 2px solid var(--ink); }
    .rc-rk__list button { flex: 0 0 auto; min-width: 180px; border-bottom: 0; border-right: 2px solid var(--ink); }
    .rc-rk__list button[aria-selected="true"]::after { right: 0; left: 0; top: auto; bottom: -2px; width: auto; height: 6px; }
  }
  @media (max-width: 700px) {
    .rc-rk__stage { grid-template-columns: minmax(0, 1fr); }
    .rc-rk__media { aspect-ratio: 16 / 10; border-right: 0; border-bottom: 2px solid var(--ink); }
    .rc-rk__list button { min-width: 150px; font-size: 14px; }
  }

  /* ── 4.4 Tension board ── */
  .rc-tn { margin-top: 8px; border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 10px 10px 0 var(--c); transition: box-shadow .2s; }
  .rc-tn__tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-bottom: 2px solid var(--ink); }
  .rc-tn__tabs button { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; align-items: center; min-height: 64px; padding: 14px 18px; border: 0; border-left: 2px solid var(--ink); background: #FBF1E4; color: var(--ink); cursor: pointer; text-align: left; }
  .rc-tn__tabs button:first-child { border-left: 0; }
  .rc-tn__tabs b { grid-column: 1; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(17,17,17,.6); }
  .rc-tn__tabs span { grid-column: 1; font: 800 clamp(15px, 1.4vw, 19px)/1.2 var(--font-body); }
  .rc-tn__tabs em { grid-column: 2; grid-row: 1 / 3; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--c); color: #fff; font: 700 12px/1 var(--font-geist-mono), monospace; font-style: normal; }
  .rc-tn__tabs button::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 6px; background: var(--c); opacity: .35; }
  .rc-tn__tabs button[aria-selected="true"] { background: #FFFDF7; }
  .rc-tn__tabs button[aria-selected="true"]::before { opacity: 1; }
  .rc-tn__tabs button[aria-selected="true"]::after { content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px; background: #FFFDF7; }
  .rc-tn__tabs button:focus-visible { outline: 3px solid var(--b); outline-offset: -3px; }
  .rc-tn__grid { list-style: none; margin: 0; padding: clamp(16px, 2.2vw, 26px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 1.8vw, 20px); }
  .rc-tn__grid[data-n="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .rc-tn__grid li { display: flex; flex-direction: column; border: 2px solid var(--ink); background: #fff; }
  .rc-tn__media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #000; border-bottom: 2px solid var(--ink); }
  .rc-tn__media > div, .rc-tn__media > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .rc-tn__media img, .rc-tn__media video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-tn__txt { padding: 14px 16px 16px; }
  .rc-tn__txt h4 { margin: 0 0 10px; font: 800 18px/1.2 var(--font-body); }
  .rc-tn__flip { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 10px; }
  .rc-tn__flip span { padding: 4px 8px; border: 2px solid var(--ink); font: 700 12.5px/1.2 var(--font-body); }
  .rc-tn__flip span:last-child { background: var(--c); border-color: var(--c); color: #fff; }
  .rc-tn__flip i { font-style: normal; font-weight: 800; }
  .rc-tn__txt p:last-child { margin: 0; font: 400 14.5px/1.55 var(--font-body); }
  .rc-tn__close { margin: 0; padding: 16px clamp(16px, 2.2vw, 26px); border-top: 2px solid var(--ink); background: var(--ink); color: #fff; font: 600 16px/1.5 var(--font-body); }
  @media (max-width: 1100px) { .rc-tn__grid[data-n="4"] { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 860px) { .rc-tn__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 620px) {
    .rc-tn__tabs { grid-template-columns: minmax(0, 1fr); }
    .rc-tn__tabs button { border-left: 0; border-top: 2px solid var(--ink); min-height: 52px; }
    .rc-tn__tabs button:first-child { border-top: 0; }
    .rc-tn__grid, .rc-tn__grid[data-n="4"] { grid-template-columns: minmax(0, 1fr); }
  }

  /* ── 5.1 Reading shelf ── */
  .rc-sh { border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 10px 10px 0 var(--b); }
  .rc-sh__spines { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border-bottom: 2px solid var(--ink); background: #FBF1E4; }
  .rc-sh__spines button { position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; min-height: 104px; padding: 16px 14px 14px; border: 0; border-left: 2px solid var(--ink); background: transparent; color: var(--ink); cursor: pointer; text-align: left; transition: background .15s, transform .15s var(--ease); }
  .rc-sh__spines button:first-child { border-left: 0; }
  .rc-sh__spines button::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 10px; background: var(--c); }
  .rc-sh__spines small { font: 700 11px/1.2 var(--font-geist-mono), monospace; letter-spacing: 0.08em; text-transform: uppercase; opacity: .7; }
  .rc-sh__spines b { font: 800 clamp(14px, 1.3vw, 17px)/1.2 var(--font-body); }
  .rc-sh__spines button:hover { background: #fff; }
  .rc-sh__spines button[aria-selected="true"] { background: var(--c); color: #fff; }
  .rc-sh__spines button[aria-selected="true"] small { opacity: .9; }
  .rc-sh__spines button:focus-visible { outline: 3px solid var(--ink); outline-offset: -4px; }
  .rc-sh__open { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(18px, 2.6vw, 32px); padding: clamp(18px, 2.6vw, 32px); }
  .rc-sh__k { margin: 0 0 6px; font: 700 12px/1 var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c); }
  .rc-sh__txt h4 { margin: 0 0 8px; font: 800 clamp(24px, 2.6vw, 36px)/1.05 var(--font-body); letter-spacing: -0.02em; }
  .rc-sh__src { margin: 0 0 14px; font: 400 13px/1.5 var(--font-body); color: rgba(17,17,17,.65); }
  .rc-sh__why { margin: 0 0 14px; font: 600 16.5px/1.5 var(--font-body); }
  .rc-sh__pts { list-style: none; counter-reset: pt; margin: 0; padding: 0; display: grid; gap: 8px; }
  .rc-sh__pts li { counter-increment: pt; display: grid; grid-template-columns: 28px 1fr; gap: 10px; align-items: start; font: 400 15px/1.5 var(--font-body); }
  .rc-sh__pts li::before { content: counter(pt); display: grid; place-items: center; width: 26px; height: 26px; background: var(--c); color: #fff; font: 700 12px/1 var(--font-geist-mono), monospace; }
  .rc-sh__txt blockquote { margin: 18px 0 0; padding: 12px 16px; border-left: 6px solid var(--c); background: #FBF1E4; }
  .rc-sh__txt blockquote p { margin: 0; font: 600 italic 16px/1.5 var(--font-body); }
  .rc-sh__txt blockquote cite { display: block; margin-top: 6px; font: 400 normal 13px/1.3 var(--font-body); opacity: .7; }
  .rc-sh__fig { margin: 0; align-self: start; border: 2px solid var(--ink); background: #fff; box-shadow: 6px 6px 0 var(--c); }
  .rc-sh__media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #000; }
  .rc-sh__media > div, .rc-sh__media > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .rc-sh__media img, .rc-sh__media video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-sh__fig figcaption { display: grid; gap: 4px; padding: 12px 14px; border-top: 2px solid var(--ink); font: 400 14.5px/1.45 var(--font-body); }
  .rc-sh__fig figcaption b { font: 800 11px/1 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: var(--c); }
  @media (max-width: 860px) {
    .rc-sh__spines { display: flex; overflow-x: auto; }
    .rc-sh__spines button { flex: 0 0 150px; min-height: 92px; }
    .rc-sh__open { grid-template-columns: minmax(0, 1fr); }
  }

  /* ── 6.6 Team and self-evaluation ── */
  .rc-ev { display: grid; gap: clamp(20px, 3vw, 32px); }
  .rc-ev__k { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 10px; font: 700 11.5px/1.2 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(17,17,17,.7); }
  .rc-ev__k b { padding: 4px 8px; background: var(--y); color: var(--ink); }
  .rc-ev h3 { margin: 0 0 12px; font: 800 clamp(24px, 2.8vw, 38px)/1.08 var(--font-body); letter-spacing: -0.02em; }
  .rc-ev__vic { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: clamp(18px, 2.6vw, 32px); padding: clamp(18px, 2.6vw, 30px); border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 8px 8px 0 var(--y); }
  .rc-ev__vtxt > p { margin: 0 0 14px; font: 400 16px/1.6 var(--font-body); }
  .rc-ev__vtxt > p:last-child { margin: 14px 0 0; }
  .rc-ev__chips { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .rc-ev__chips li { padding: 12px 14px; border: 2px solid var(--ink); border-top: 6px solid var(--y); background: #fff; font: 400 14px/1.45 var(--font-body); }
  .rc-ev__chips b { display: block; margin-bottom: 4px; font: 800 15px/1.2 var(--font-body); }
  .rc-ev__vimg { display: grid; gap: 14px; align-content: center; }
  .rc-ev__me { padding: clamp(18px, 2.6vw, 30px); border: 2px solid var(--ink); background: #FFFDF7; box-shadow: 10px 10px 0 var(--r); }
  .rc-ev__me .rc-ev__k b { background: var(--r); color: #fff; }
  .rc-ev__lead { margin: 0 0 20px; max-width: 70ch; font: 400 16.5px/1.6 var(--font-body); }
  .rc-ev__path { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; counter-reset: none; }
  .rc-ev__path li { position: relative; border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #fff; padding-bottom: 12px; }
  .rc-ev__path li:not(:last-child)::after { content: "→"; position: absolute; right: -14px; top: 40%; z-index: 1; display: grid; place-items: center; width: 22px; height: 22px; background: var(--ink); color: #fff; font: 700 12px/1 var(--font-body); }
  .rc-ev__m { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #000; border-bottom: 2px solid var(--ink); }
  .rc-ev__m > div { position: absolute; inset: 0; }
  .rc-ev__m video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-ev__path span { display: block; margin: 10px 12px 4px; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(17,17,17,.6); }
  .rc-ev__path b { display: block; margin: 0 12px 4px; font: 800 16px/1.25 var(--font-body); }
  .rc-ev__path p { margin: 0 12px; font: 400 13.5px/1.45 var(--font-body); }
  .rc-ev__path li:last-child { background: var(--ink); color: #fff; }
  .rc-ev__path li:last-child span { color: rgba(255,255,255,.7); }
  .rc-ev__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; margin-top: 18px; }
  .rc-ev__roles { padding: 14px 16px; border: 2px solid var(--ink); background: #FBF1E4; }
  .rc-ev__roles h4 { margin: 0 0 10px; font: 800 16px/1.2 var(--font-body); }
  .rc-ev__roles ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
  .rc-ev__roles li { padding: 5px 10px; border: 2px solid var(--ink); background: #fff; font: 700 13px/1.2 var(--font-body); }
  .rc-ev__nums { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 2px solid var(--ink); }
  .rc-ev__nums li { display: grid; align-content: center; padding: 10px 12px; border-left: 2px solid var(--ink); border-top: 2px solid var(--ink); font: 600 13px/1.2 var(--font-body); background: #fff; }
  .rc-ev__nums li:nth-child(3n+1) { border-left: 0; }
  .rc-ev__nums li:nth-child(-n+3) { border-top: 0; }
  .rc-ev__nums b { font: 400 clamp(28px, 3vw, 40px)/1 var(--font-display); color: var(--r); }
  .rc-ev__nums li:last-child { background: var(--y); }
  .rc-ev__nums li:last-child b { color: var(--ink); }
  .rc-ev__grade { margin-top: 18px; padding: clamp(16px, 2.2vw, 24px); background: var(--b); color: #fff; border: 2px solid var(--ink); }
  .rc-ev__gk { margin: 0 0 8px; font: 800 12px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: var(--y); }
  .rc-ev__grade p { margin: 0; font: 500 17px/1.6 var(--font-body); }
  .rc-ev__grade .rc-ev__fix { margin-top: 12px; padding-top: 12px; border-top: 2px solid rgba(255,255,255,.35); font-size: 15px; }
  .rc-ev__fix b { margin-right: 8px; padding: 3px 7px; background: #fff; color: var(--ink); font: 800 11px/1 var(--font-body); letter-spacing: 0.1em; text-transform: uppercase; }
  @media (max-width: 1000px) { .rc-ev__path { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rc-ev__path li::after { display: none; } }
  @media (max-width: 860px) { .rc-ev__vic, .rc-ev__grid { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 520px) { .rc-ev__chips, .rc-ev__path { grid-template-columns: minmax(0, 1fr); } }

  /* ── Section jump bars (7, 8) ── */
  .rc-jump { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 clamp(18px, 3vw, 30px); }
  .rc-jump a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 14px; border: 2px solid var(--line-d); color: inherit; text-decoration: none; font: 700 14px/1.2 var(--font-body); transition: background .15s, color .15s; }
  .rc-jump a b { font: 700 12px/1 var(--font-geist-mono), monospace; color: var(--y); }
  .rc-jump a:hover { background: var(--y); color: var(--ink); border-color: var(--y); }
  .rc-jump a:hover b { color: var(--ink); }
  .rc-jump a:focus-visible { outline: 3px solid var(--y); outline-offset: 3px; }
  .rc-jump--light a { border-color: var(--ink); }
  .rc-jump--light a b { color: var(--r); }
  /* tension board, 5 cards: 3 then 2 */
  .rc-tn__grid[data-n="5"] { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .rc-tn__grid[data-n="5"] li { grid-column: span 2; }
  .rc-tn__grid[data-n="5"] li:nth-child(n+4) { grid-column: span 3; }
  .rc-tn__grid[data-n="5"] li:nth-child(n+4) .rc-tn__media { aspect-ratio: 16 / 9; }
  .rc-tn__tag { background: var(--c) !important; border-color: var(--c) !important; color: #fff; }
  @media (max-width: 860px) { .rc-tn__grid[data-n="5"] { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rc-tn__grid[data-n="5"] li, .rc-tn__grid[data-n="5"] li:nth-child(n+4) { grid-column: auto; } .rc-tn__grid[data-n="5"] li:last-child { grid-column: 1 / -1; } }
  @media (max-width: 620px) { .rc-tn__grid[data-n="5"] { grid-template-columns: minmax(0, 1fr); } }

  /* ── 7.1 Verdict ── */
  .rc-vd { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 10px 10px 0 var(--y); }
  .rc-vd__txt { padding: clamp(18px, 2.6vw, 32px); }
  .rc-vd__yes { margin: 0 0 8px; font: 400 clamp(34px, 4vw, 58px)/0.95 var(--font-display); text-transform: uppercase; color: var(--r); }
  .rc-vd__q { margin: 0 0 18px; font: 500 italic 16px/1.5 var(--font-body); color: rgba(17,17,17,.75); }
  .rc-vd__ba { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 10px; align-items: stretch; }
  .rc-vd__ba > div { padding: 12px 14px; border: 2px solid var(--ink); background: #fff; }
  .rc-vd__ba > div.on { background: var(--b); color: #fff; }
  .rc-vd__ba span { display: block; margin-bottom: 6px; font: 700 11px/1.2 var(--font-body); letter-spacing: 0.1em; text-transform: uppercase; opacity: .75; }
  .rc-vd__ba p { margin: 0; font: 700 15.5px/1.4 var(--font-body); }
  .rc-vd__ba i { align-self: center; font: 800 20px/1 var(--font-body); font-style: normal; }
  .rc-vd__nums { list-style: none; margin: 14px 0 20px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border: 2px solid var(--ink); }
  .rc-vd__nums li { padding: 10px 12px; border-left: 2px solid var(--ink); font: 600 13px/1.2 var(--font-body); }
  .rc-vd__nums li:first-child { border-left: 0; }
  .rc-vd__nums b { display: block; font: 400 clamp(28px, 3vw, 40px)/1 var(--font-display); color: var(--r); }
  .rc-vd__txt h4 { margin: 0 0 10px; font: 800 18px/1.2 var(--font-body); }
  .rc-vd__did { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .rc-vd__did li { padding: 10px 12px 10px 14px; border-left: 6px solid var(--c); background: #FBF1E4; font: 400 14.5px/1.45 var(--font-body); }
  .rc-vd__fig { margin: 0; display: flex; flex-direction: column; border-left: 2px solid var(--ink); background: var(--ink); color: #fff; }
  .rc-vd__m { position: relative; flex: 1; min-height: 320px; }
  .rc-vd__m > div { position: absolute; inset: 0; }
  .rc-vd__m video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-vd__fig figcaption { padding: 16px 18px; font: 600 16px/1.5 var(--font-body); border-top: 6px solid var(--y); }
  @media (max-width: 900px) { .rc-vd { grid-template-columns: minmax(0, 1fr); } .rc-vd__fig { border-left: 0; border-top: 2px solid var(--ink); } .rc-vd__m { min-height: 0; aspect-ratio: 4 / 3; } }
  @media (max-width: 560px) { .rc-vd__ba { grid-template-columns: minmax(0, 1fr); } .rc-vd__ba i { transform: rotate(90deg); justify-self: center; } .rc-vd__nums { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rc-vd__nums li:nth-child(3) { border-left: 0; } .rc-vd__nums li:nth-child(n+3) { border-top: 2px solid var(--ink); } .rc-vd__did { grid-template-columns: minmax(0, 1fr); } }

  /* ── 7.3 Learned ── */
  .rc-lc { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 18px); }
  .rc-lc li { border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #FFFDF7; color: var(--ink); padding-bottom: 14px; }
  .rc-lc__m { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #000; border-bottom: 2px solid var(--ink); }
  .rc-lc__m > div, .rc-lc__m > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .rc-lc__m img, .rc-lc__m video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-lc b { display: inline-block; margin: 12px 14px 0; padding: 4px 7px; background: var(--c); color: #fff; font: 700 11px/1 var(--font-geist-mono), monospace; }
  .rc-lc h4 { margin: 8px 14px 6px; font: 800 17px/1.25 var(--font-body); }
  .rc-lc p { margin: 0 14px; font: 400 14.5px/1.5 var(--font-body); }
  @media (max-width: 1000px) { .rc-lc { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .rc-lc { grid-template-columns: minmax(0, 1fr); } }

  /* ── 7.4 Next ── */
  .rc-nx { padding: clamp(18px, 2.6vw, 32px); border: 2px solid var(--ink); background: #FFFDF7; color: var(--ink); box-shadow: 10px 10px 0 var(--b); }
  .rc-nx__k { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; font: 700 12px/1.2 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; color: rgba(17,17,17,.7); }
  .rc-nx__k b { padding: 4px 8px; background: var(--b); color: #fff; }
  .rc-nx__hero h3 { margin: 0 0 10px; max-width: 24ch; font: 800 clamp(26px, 3vw, 42px)/1.05 var(--font-body); letter-spacing: -0.02em; }
  .rc-nx__hero p:last-child { margin: 0; max-width: 72ch; font: 400 16px/1.6 var(--font-body); }
  .rc-nx__strip { list-style: none; margin: 20px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  .rc-nx figure { margin: 0; }
  .rc-nx figcaption { color: rgba(17,17,17,.75) !important; }
  .rc-nx__cols { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(18px, 2.6vw, 32px); margin-top: clamp(20px, 3vw, 32px); padding-top: clamp(20px, 3vw, 28px); border-top: 2px dashed rgba(17,17,17,.25); }
  .rc-nx__h { margin: 0 0 12px; font: 800 18px/1.2 var(--font-body); }
  .rc-nx > .rc-nx__h { margin-top: clamp(20px, 3vw, 28px); padding-top: clamp(18px, 2.6vw, 24px); border-top: 2px dashed rgba(17,17,17,.25); }
  .rc-nx__road { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  .rc-nx__road li { display: grid; grid-template-columns: 40px 1fr; gap: 12px; align-items: start; padding: 10px 12px; border: 2px solid var(--ink); background: #fff; }
  .rc-nx__road b { display: grid; place-items: center; height: 40px; background: var(--c); color: #fff; font: 700 13px/1 var(--font-geist-mono), monospace; }
  .rc-nx__road h5 { margin: 0 0 2px; font: 800 15.5px/1.25 var(--font-body); }
  .rc-nx__road p { margin: 0; font: 400 14px/1.45 var(--font-body); }
  .rc-nx__refs { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .rc-nx__refs a { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 12px; border: 2px solid var(--ink); background: #fff; color: var(--ink); text-decoration: none; box-shadow: 4px 4px 0 var(--c); transition: transform .12s, box-shadow .12s; }
  .rc-nx__refs a:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--c); }
  .rc-nx__refs a:focus-visible { outline: 3px solid var(--b); outline-offset: 3px; }
  .rc-nx__refs i { display: grid; place-items: center; height: 44px; background: var(--c); color: #fff; font-style: normal; }
  .rc-nx__refs span b { display: block; font: 800 15px/1.25 var(--font-body); }
  .rc-nx__refs span { font: 400 13.5px/1.4 var(--font-body); }
  .rc-nx__refs em { font: 700 12px/1 var(--font-body); font-style: normal; white-space: nowrap; }
  .rc-nx__sk { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
  @media (max-width: 860px) { .rc-nx__strip { grid-template-columns: minmax(0, 1fr); } .rc-nx__cols { grid-template-columns: minmax(0, 1fr); } .rc-nx__sk { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  /* ── 8.1 Growth ── */
  .rc-gw { display: grid; gap: 0; }
  .rc-gw__ba { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 14px; align-items: stretch; }
  .rc-gw__ba > div { padding: clamp(16px, 2vw, 22px); border: 2px solid var(--ink); background: #FFFDF7; }
  .rc-gw__ba > div.on { background: var(--r); color: #fff; box-shadow: 8px 8px 0 var(--y); }
  .rc-gw__ba span { display: block; margin-bottom: 6px; font: 700 11.5px/1 var(--font-geist-mono), monospace; letter-spacing: 0.12em; text-transform: uppercase; opacity: .75; }
  .rc-gw__ba h4 { margin: 0 0 8px; font: 800 clamp(20px, 2vw, 26px)/1.15 var(--font-body); }
  .rc-gw__ba p { margin: 0; font: 400 15.5px/1.55 var(--font-body); }
  .rc-gw__ba i { align-self: center; font: 800 26px/1 var(--font-body); font-style: normal; }
  .rc-gw__h { margin: clamp(24px, 3.4vw, 36px) 0 14px; font: 800 clamp(19px, 1.9vw, 24px)/1.2 var(--font-body); }
  .rc-gw__steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
  .rc-gw__steps li { border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #FFFDF7; padding-bottom: 14px; }
  .rc-gw__m { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #000; border-bottom: 2px solid var(--ink); }
  .rc-gw__m > div, .rc-gw__m > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .rc-gw__m img, .rc-gw__m video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .rc-gw__k { display: flex; align-items: center; gap: 8px; margin: 12px 14px 4px; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(17,17,17,.65); }
  .rc-gw__k b { display: grid; place-items: center; width: 22px; height: 22px; background: var(--c); color: #fff; }
  .rc-gw__steps h5 { margin: 0 14px 6px; font: 800 17px/1.25 var(--font-body); }
  .rc-gw__steps li > p:last-child { margin: 0 14px; font: 400 14.5px/1.5 var(--font-body); }
  .rc-gw__roots { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); margin-top: clamp(24px, 3.4vw, 36px); border: 2px solid var(--ink); background: var(--b); color: #fff; }
  .rc-gw__roots img { width: 100%; height: 100%; min-height: 240px; object-fit: cover; display: block; border-right: 2px solid var(--ink); }
  .rc-gw__roots > div { padding: clamp(18px, 2.6vw, 30px); }
  .rc-gw__rk { margin: 0 0 8px; font: 800 12px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: var(--y); }
  .rc-gw__big { margin: 0 0 12px; font: 400 clamp(26px, 3vw, 40px)/1 var(--font-display); text-transform: uppercase; }
  .rc-gw__roots p:last-child { margin: 0; font: 400 16px/1.6 var(--font-body); }
  .rc-gw__fail { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .rc-gw__fail li { display: grid; gap: 8px; padding: 14px; border: 2px solid var(--ink); background: #FFFDF7; }
  .rc-gw__fail span { font: 400 14.5px/1.4 var(--font-body); text-decoration: line-through; text-decoration-color: var(--r); text-decoration-thickness: 2px; }
  .rc-gw__fail i { font-style: normal; font-weight: 800; color: var(--r); }
  .rc-gw__fail b { font: 800 15.5px/1.35 var(--font-body); }
  @media (max-width: 1000px) { .rc-gw__steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 760px) { .rc-gw__ba { grid-template-columns: minmax(0, 1fr); } .rc-gw__ba i { transform: rotate(90deg); justify-self: center; } .rc-gw__roots { grid-template-columns: minmax(0, 1fr); } .rc-gw__roots img { border-right: 0; border-bottom: 2px solid var(--ink); aspect-ratio: 16 / 9; min-height: 0; } .rc-gw__fail { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 520px) { .rc-gw__steps { grid-template-columns: minmax(0, 1fr); } }

  /* ── 8.2 Vision loop, Lanier, both directions ── */
  .rc-gl { list-style: none; margin: 8px 0 24px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px; }
  .rc-gl li { position: relative; display: grid; gap: 4px; padding-bottom: 14px; border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #FFFDF7; }
  .rc-gl li:not(:last-child)::after { content: "→"; position: absolute; right: -19px; top: 30%; z-index: 1; display: grid; place-items: center; width: 22px; height: 22px; background: var(--ink); color: #fff; font: 700 12px/1 var(--font-body); }
  .rc-gl img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; display: block; border-bottom: 2px solid var(--ink); margin-bottom: 8px; }
  .rc-gl b { margin: 0 14px; font: 700 11px/1 var(--font-geist-mono), monospace; letter-spacing: 0.1em; text-transform: uppercase; color: var(--c); }
  .rc-gl span { margin: 0 14px; font: 800 17px/1.25 var(--font-body); }
  .rc-gl small { margin: 0 14px; font: 400 14px/1.45 var(--font-body); }
  .rc-gq { display: grid; gap: 10px; padding: clamp(16px, 2.2vw, 24px); border: 2px solid var(--ink); border-left: 10px solid var(--y); background: #FFFDF7; }
  .rc-gq__k { margin: 0; font: 800 12px/1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: var(--r); }
  .rc-gq p { margin: 0; font: 400 16px/1.6 var(--font-body); }
  .rc-gq .rc-gq__a { font: 800 clamp(18px, 1.8vw, 22px)/1.35 var(--font-body); }
  .rc-gb { list-style: none; margin: 0 0 28px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .rc-gb li { padding: 14px 16px; border: 2px solid var(--ink); border-top: 8px solid var(--c); background: #FFFDF7; }
  .rc-gb b { display: block; margin-bottom: 6px; font: 400 24px/1 var(--font-display); text-transform: uppercase; }
  .rc-gb p { margin: 0; font: 400 14.5px/1.5 var(--font-body); }
  @media (max-width: 1000px) { .rc-gl, .rc-gb { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rc-gl li::after { display: none; } }
  @media (max-width: 520px) { .rc-gl, .rc-gb { grid-template-columns: minmax(0, 1fr); } }

  .rc-ev__vic { box-shadow: none; }
  .rc-ev__vic h3 { font-size: clamp(20px, 2vw, 26px); }
  .rc-ev__vic .rc-ev__chips { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  @media (max-width: 1000px) { .rc-ev__vic .rc-ev__chips { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .rc-ev__vic .rc-ev__chips { grid-template-columns: minmax(0, 1fr); } }

  /* ── 6.3 Norms ── */
  .rc-nm { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .rc-nm li { display: grid; grid-template-columns: auto 1fr; gap: 6px 12px; align-items: baseline; padding: 14px 16px; border: 2px solid var(--ink); border-left: 8px solid var(--b); background: #FFFDF7; color: var(--ink); }
  .rc-nm li.no { border-left-color: var(--r); }
  .rc-nm__v { grid-row: 1; padding: 4px 8px; background: var(--b); color: #fff; font: 800 11px/1 var(--font-body); letter-spacing: 0.12em; text-transform: uppercase; }
  .rc-nm li.no .rc-nm__v { background: var(--r); }
  .rc-nm b { grid-row: 1; font: 800 16px/1.3 var(--font-body); }
  .rc-nm p { grid-column: 1 / -1; margin: 0; font: 400 15px/1.55 var(--font-body); }
  .rc-nm p em { font-style: normal; font-weight: 800; margin-right: 4px; }
  @media (max-width: 760px) { .rc-nm { grid-template-columns: minmax(0, 1fr); } }

`;

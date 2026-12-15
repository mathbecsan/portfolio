"use client";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import BauhausScrollOrnament from "@/components/BauhausScrollOrnament";
import SiteNav from "@/components/SiteNav";
import { SOCIALS, TOPICS } from "@/components/EighthScreen";
import { useReveal } from "@/components/useReveal";


// Topics and social links are shared with the homepage contact section and /contact.


// Real YouTube thumbnails (self-hosted, cropped to 16:9) with the title set as live text.
const VIDEO_CARDS = [
  { thumb: "/experience-screen5/thumb-polyglot.webp",    kind: "Talk",      title: "Scientist? Polyglot? Why not both?",                     venue: "Polyglot Science × TEDx Barrios Altos",   accent: "#FBBF24", url: "https://youtu.be/ejLeOqRVCW0" },
  { thumb: "/experience-screen5/thumb-quechua.webp",     kind: "Talk",      title: "Quechua and community-led transcreation",                venue: "Unicode Technology Workshop 2025",        accent: "#E63329", url: "https://www.youtube.com/watch?v=ROownOToAvk" },
  { thumb: "/experience-screen5/thumb-scholarship.webp", kind: "Interview", title: "Full-ride scholarship to Stanford",                      venue: "Peruvian-North American Cultural Center", accent: "#005CAA", url: "https://www.youtube.com/watch?v=WGzLBY6mQx0" },
  { thumb: "/experience-screen5/thumb-becarios.webp",    kind: "Interview", title: "Entrevista entre becarios peruanos de Stanford",         venue: "Leslie, Mathias y Valentina",             accent: "#FBBF24", url: "https://www.youtube.com/watch?v=wlxoo4pVtw4" },
  { thumb: "/experience-screen5/thumb-extranjero.webp",  kind: "Panel",     title: "¿Cómo obtener un pregrado, posgrado o estancia en el extranjero?", venue: "Science Clubs International", accent: "#E63329", url: "https://www.youtube.com/watch?v=ywOGJ8Qfo1o" },
  { thumb: "/experience-screen5/thumb-inclusion.webp",   kind: "Talk",      title: "Redefining digital inclusion from Peru to the world",    venue: "Abundant Intelligences",                  accent: "#005CAA", url: "https://www.youtube.com/watch?v=1FEWTn7qaqk" },
];

export default function ExperiencePage() {
  const [topic,   setTopic]   = useState("Mentoring");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [message, setMessage] = useState("");
  const [sent,    setSent]    = useState(false);
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`mailto:mathbecsan@gmail.com?subject=${encodeURIComponent(`[${topic}] from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`);
    setSent(true);
  };

  const inputCls: React.CSSProperties = {
    flex: "1 1 150px", padding: "14px 20px",
    borderRadius: 999, border: "1.5px solid #1a1a2e",
    background: "transparent", fontFamily: "Georgia, serif",
    fontSize: "clamp(13px,1.1vw,15px)", color: "#1a1a2e",
    outline: "none", minWidth: 0,
  };

  return (
    <main
      ref={root}
      className="xp"
      style={{
        background: "#FFF3DE",
        minHeight: "100vh",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <BauhausScrollOrnament hideOnMobile />

      <SiteNav current="Experience" />

      {/* ── Top Bauhaus Strip (small) ── */}
      <div
        style={{ width: "100%", overflow: "hidden", lineHeight: 0, paddingTop: "var(--site-nav-h)", maxHeight: "calc(var(--site-nav-h) + 62px)",
          transition: "filter 0.3s ease, transform 0.3s ease", cursor: "default" }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = "brightness(1.08) saturate(1.15)"; (e.currentTarget as HTMLElement).style.transform = "scaleY(1.04)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = ""; (e.currentTarget as HTMLElement).style.transform = ""; }}
      >
        <img decoding="async" src="/experience-screen1/group-4.svg" alt="" className="xp-strip-in" style={{ width: "100%", height: "120px", objectFit: "cover", objectPosition: "top", display: "block" }} />
      </div>

      {/* ── Center Content ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(40px, 6vw, 80px) clamp(40px, 8vw, 140px)",
          gap: 20,
        }}
      >
        {/* Download My Resume */}
        <button
          type="button"
          onClick={() => alert("Request via email")}
          style={{ display: "block", textDecoration: "none", maxWidth: 760, transition: "transform 0.2s ease, filter 0.2s ease", background: "none", border: "none", padding: 0, cursor: "pointer" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px) scale(1.02)"; (e.currentTarget as HTMLElement).style.filter = "drop-shadow(0 8px 24px rgba(230,51,41,0.35))"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.filter = ""; }}
        >
          <img loading="lazy" decoding="async"
            src="/experience-screen1/download-resume.svg"
            alt="Download My Resume"
            data-rv="pop"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </button>

        {/* Hire Me + Arrow row */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a
            href="mailto:mathbecsan@gmail.com"
            style={{ display: "block", textDecoration: "none", maxWidth: 240, transition: "transform 0.2s ease" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px) scale(1.04)"; (e.currentTarget as HTMLElement).style.filter = "drop-shadow(0 8px 20px rgba(59,130,246,0.4))"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.filter = ""; }}
          >
            <img loading="lazy" decoding="async"
              src="/experience-screen1/hire-me.svg"
              alt="Hire Me!"
              data-rv="up" data-rv-d="2"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </a>
          <span data-rv="pop" data-rv-d="4" style={{ display: "block", lineHeight: 0 }}>
            <img loading="lazy" decoding="async" src="/experience-screen1/arrow-circle.svg" alt="" className="xp-arrow" />
          </span>
        </div>
      </div>

      {/* ── Bottom Bauhaus Strip ── */}
      <div
        className="rv-drift"
        style={{
          width: "100%",
          overflow: "hidden",
          lineHeight: 0,
          maxHeight: 120,
        }}
      >
        <img loading="lazy" decoding="async"
          src="/experience-screen1/group-1.svg"
          alt=""
          style={{
            width: "100%",
            height: "120px",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
      </div>

      {/* ── Interim: Work Experience Timeline ── */}
      <div
        style={{
          width: "100%",
          background: "#FFF3DE",
          padding: "clamp(40px, 5vw, 60px) 0",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <img loading="lazy" decoding="async"
          src="/experience-interim/work-experience-timeline.svg"
          alt="Work Experience Timeline"
          data-rv="draw"
          style={{ width: "78%", height: "auto", display: "block" }}
        />
      </div>

      {/* ── Screen 2: Top Bauhaus Strips ── */}
      <div className="rv-drift rv-drift--rev" style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <img loading="lazy" decoding="async"
          src="/experience-screen2/group-4.svg"
          alt=""
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* ── Screen 2: Timeline ── */}
      <div style={{ width: "100%", background: "#FFF3DE", padding: "clamp(30px, 5vw, 200px) 0", overflowX: "auto" }}>
        <img loading="lazy" decoding="async"
          src="/experience-screen2/timeline-4e99a868.svg"
          alt="Work Experience Timeline"
          data-rv="draw"
          style={{ width: "135%", minWidth: 1100, height: "auto", display: "block", marginLeft: "3%" }}
        />
      </div>

      {/* ── Interim 4–5: Media Releases ── */}
      <div className="rv-drift" style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <img loading="lazy" decoding="async" src="/experience-interim45/group.svg" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
      </div>
      <div style={{ width: "100%", background: "#FFF3DE", padding: "clamp(32px, 5vw, 60px) 0", display: "flex", justifyContent: "flex-start" }}>
        <img loading="lazy" decoding="async" src="/experience-interim45/media-releases.svg" alt="Media Releases" data-rv="left" style={{ width: "55%", height: "auto", display: "block" }} />
      </div>
      <div className="rv-drift rv-drift--rev" style={{ width: "100%", overflow: "hidden", lineHeight: 0, transform: "scaleY(-1)" }}>
        <img loading="lazy" decoding="async" src="/experience-interim45/group-1.svg" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
      </div>

      {/* ── Screen 5: Video Interviews & Presentations ── */}
      <style>{`
        .vc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); }
        @media (max-width: 960px) { .vc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { .vc-grid { grid-template-columns: minmax(0, 1fr); } }
        .video-card { position: relative; display: flex; flex-direction: column; text-decoration: none; color: var(--ink);
          background: #fff; border: 2px solid var(--ink); border-radius: 4px; overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s cubic-bezier(0.22,1,0.36,1); }
        .vc-thumb { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: var(--ink); border-bottom: 2px solid var(--ink); }
        .vc-thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.6s cubic-bezier(0.22,1,0.36,1), filter 0.4s; }
        .vc-thumb::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(13,13,13,0.45), rgba(13,13,13,0) 45%);
          opacity: 0.6; transition: opacity 0.3s; pointer-events: none; }
        .vc-corner { position: absolute; top: 0; left: 0; width: 18px; height: 18px; background: var(--accent); z-index: 1;
          transition: width 0.4s cubic-bezier(0.22,1,0.36,1), height 0.4s cubic-bezier(0.22,1,0.36,1); }
        .vc-kind { position: absolute; top: 10px; right: 10px; z-index: 1; padding: 4px 9px; border-radius: 999px; background: rgba(13,13,13,0.78);
          color: #fff; font: 700 10px var(--font-geist-mono, monospace); letter-spacing: 0.14em; text-transform: uppercase; }
        .vc-play { position: absolute; left: 12px; bottom: 12px; z-index: 1; display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px 7px 10px; border-radius: 999px;
          background: var(--accent); color: var(--ink); font: 800 12px var(--font-body); letter-spacing: 0.14em; text-transform: uppercase;
          opacity: 0; transform: translateY(12px); transition: opacity 0.3s, transform 0.4s cubic-bezier(0.34,1.56,0.64,1); pointer-events: none; }
        .vc-play[data-dark] { color: #fff; }
        .vc-play svg { width: 14px; height: 14px; }
        .vc-body { display: flex; flex-direction: column; gap: 6px; padding: 14px 16px 16px; flex: 1; }
        .vc-venue { margin: 0; font: 600 11px var(--font-geist-mono, monospace); letter-spacing: 0.1em; text-transform: uppercase; color: rgba(13,13,13,0.6); }
        .vc-title { margin: 0; font: 700 clamp(16px, 1.35vw, 19px)/1.25 var(--font-body); color: var(--ink); text-wrap: balance; }
        /* fluid motion: lift with a Bauhaus offset shadow in the card's colour, corner square grows, Watch chip slides in */
        .video-card:hover, .video-card:focus-visible { transform: translate(-4px, -4px); box-shadow: 8px 8px 0 var(--accent); }
        .video-card:active { transform: translate(1px, 1px); box-shadow: 2px 2px 0 var(--accent); transition-duration: 0.1s; }
        .video-card:hover .vc-thumb img, .video-card:focus-visible .vc-thumb img { transform: scale(1.06); }
        .video-card:hover .vc-thumb::after, .video-card:focus-visible .vc-thumb::after { opacity: 1; }
        .video-card:hover .vc-corner, .video-card:focus-visible .vc-corner { width: 34px; height: 34px; }
        .video-card:hover .vc-play, .video-card:focus-visible .vc-play { opacity: 1; transform: none; }
        .video-card:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
        @media (hover: none) { .vc-play { opacity: 1; transform: none; } }

        .xp-strip-in { animation: xp-strip 1.1s cubic-bezier(0.22,1,0.36,1) 0.1s backwards; }
        @keyframes xp-strip { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        .xp-arrow { width: 80px; height: 80px; display: block; cursor: pointer; animation: xp-bob 3.2s ease-in-out infinite; transition: filter 0.25s; }
        .xp-arrow:hover { animation: xp-spin 0.7s cubic-bezier(0.34,1.56,0.64,1); filter: drop-shadow(0 4px 12px rgba(31,41,55,0.25)); }
        @keyframes xp-bob { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-6px) rotate(-8deg); } }
        @keyframes xp-spin { from { transform: rotate(0) scale(1); } 60% { transform: rotate(-320deg) scale(1.15); } to { transform: rotate(-360deg) scale(1.1); } }
        .xp-quarter { transform-origin: top left; animation: xp-grow 1.2s cubic-bezier(0.22,1,0.36,1) backwards; animation-timeline: view(); animation-range: entry 0% cover 35%; }
        .xp-eye { animation: xp-eye 6s ease-in-out infinite; }
        @keyframes xp-grow { from { transform: scale(0); } }
        @keyframes xp-eye { 0%, 100% { transform: translate(-50%, -50%) rotate(0); } 50% { transform: translate(-46%, -54%) rotate(18deg); } }
        @media (prefers-reduced-motion: reduce) {
          .video-card, .vc-thumb img, .vc-corner, .vc-play { transition: none; }
          .xp-strip-in, .xp-arrow, .xp-arrow:hover, .xp-quarter, .xp-eye { animation: none; }
        }
      `}</style>

      <div style={{ width: "100%", background: "#FFF3DE", padding: "clamp(40px, 5vw, 72px) clamp(24px, 6vw, 80px) clamp(48px, 6vw, 80px)" }}>

        {/* Header */}
        <div style={{ marginBottom: "clamp(24px, 3vw, 40px)" }}>
          <img loading="lazy" decoding="async" src="/experience-screen5/header.svg" alt="Video Interviews & Presentations" data-rv="left"
            style={{ width: "clamp(320px, 70%, 780px)", height: "auto", display: "block" }} />
        </div>

        {/* 3×2 grid of video cards */}
        <div className="vc-grid">
          {VIDEO_CARDS.map((card, i) => (
            <a key={card.url} href={card.url} target="_blank" rel="noopener noreferrer"
              className="video-card"
              aria-label={`${card.kind}: ${card.title}, ${card.venue} (YouTube, opens in a new tab)`}
              data-rv="up" data-rv-d={String((i % 3) + Math.floor(i / 3))}
              style={{ "--accent": card.accent } as CSSProperties}
            >
              <div className="vc-thumb">
                <img loading="lazy" decoding="async" src={card.thumb} alt="" width={960} height={540} />
                <span className="vc-corner" aria-hidden="true" />
                <span className="vc-kind" aria-hidden="true">{card.kind}</span>
                <span className="vc-play" aria-hidden="true" data-dark={card.accent === "#FBBF24" ? undefined : ""}>
                  <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>Watch
                </span>
              </div>
              <div className="vc-body" aria-hidden="true">
                <p className="vc-venue">{card.venue}</p>
                <h3 className="vc-title">{card.title}</h3>
              </div>
            </a>
          ))}
        </div>

      </div>

      {/* ── Interim 5–6: Press Features ── */}
      <div className="rv-drift" style={{ width: "100%", overflow: "hidden", lineHeight: 0 }}>
        <img loading="lazy" decoding="async" src="/experience-interim56/group.svg" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
      </div>
      <div style={{ width: "100%", background: "#FFF3DE", padding: "clamp(32px, 5vw, 60px) 0", display: "flex", justifyContent: "flex-end" }}>
        <img loading="lazy" decoding="async" src="/experience-interim56/press-features.svg" alt="Press Features" data-rv="right" style={{ width: "55%", height: "auto", display: "block" }} />
      </div>
      <div className="rv-drift rv-drift--rev" style={{ width: "100%", overflow: "hidden", lineHeight: 0, transform: "scaleY(-1)" }}>
        <img loading="lazy" decoding="async" src="/experience-interim56/group-1.svg" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
      </div>

      {/* ── Screen 6: Press Features ── */}
      <style>{`
        .press-card {
          display: block; text-decoration: none; cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
          border-radius: 6px; overflow: hidden;
        }
        .press-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.15);
          filter: brightness(1.04);
        }
        .press-card img { width: 100%; height: auto; display: block; transition: transform 0.3s ease; }
        .press-card:hover img { transform: scale(1.03); }
        .press-header {
          transition: filter 0.25s ease, transform 0.25s ease;
          cursor: default;
        }
        .press-header:hover { filter: brightness(1.06) saturate(1.1); transform: scale(1.01); }
      `}</style>

      <div style={{ width: "100%", background: "#F5F1E8", padding: "clamp(40px, 5vw, 72px) clamp(24px, 6vw, 80px)" }}>

        {/* Two-column top section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 4vw, 48px)", marginBottom: "clamp(40px, 5vw, 64px)" }}>

          {/* Left — Website Featurings */}
          <div>
            <img loading="lazy" decoding="async" src="/experience-screen6/websitefeaturings.svg" alt="Website Featurings" className="press-header" data-rv="wipe" style={{ width: "100%", height: "auto", display: "block", marginBottom: 24 }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <a href="https://abundant-intelligences.net/news/redefining-digital-inclusion-from-peru-to-the-world-virtual-talk-with-mathias-becerra-sanchez/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="1"><img loading="lazy" decoding="async" src="/experience-screen6/abundantintelligences.svg" alt="Redefining Digital Inclusion" /></a>
              <a href="https://undergradresearch.stanford.edu/people/mathias-becerra-sanchez" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="2"><img loading="lazy" decoding="async" src="/experience-screen6/vpuefellowundergraduateresearch.svg" alt="Undergraduate Research Profile" /></a>
              <a href="https://silicon.stanford.edu/2025-silicon-unicode-interns/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="3"><img loading="lazy" decoding="async" src="/experience-screen6/siliconunicode.svg" alt="Silicon Unicode Interns 2025" /></a>
              <a href="https://www.ampglobalyouth.org/global-youth-visionaries/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="0"><img loading="lazy" decoding="async" src="/experience-screen6/globalyouthvisionares.svg" alt="Global Youth Visionaries" /></a>
            </div>
          </div>

          {/* Right — Social Media Featurings */}
          <div>
            <img loading="lazy" decoding="async" src="/experience-screen6/SocialMediaFeaturing.svg" alt="Social Media Featurings" className="press-header" data-rv="wipe" style={{ width: "100%", height: "auto", display: "block", marginBottom: 24 }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {/* Instagram header + LinkedIn header */}
              <img loading="lazy" decoding="async" src="/experience-screen6/Instagram.svg" alt="Instagram" data-rv="pop" style={{ width: "100%", height: "auto", display: "block" }} />
              <img loading="lazy" decoding="async" src="/experience-screen6/Linkedin.svg" alt="LinkedIn" data-rv="pop" data-rv-d="1" style={{ width: "100%", height: "auto", display: "block" }} />
              {/* Instagram posts */}
              <a href="https://www.instagram.com/p/DQuISp-EREc/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="1"><img loading="lazy" decoding="async" src="/experience-screen6/scienceclubsinternational.svg" alt="Science Clubs International" /></a>
              <a href="https://www.linkedin.com/posts/tsmullaney_new-white-paper-over-6000-of-the-activity-7432847139535241216-dw5x" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="2"><img loading="lazy" decoding="async" src="/experience-screen6/HAIpaper.svg" alt="HAI Paper Acknowledgment" /></a>
              <a href="https://www.instagram.com/p/DXq0wv6G6nv/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="3"><img loading="lazy" decoding="async" src="/experience-screen6/stanfordperuVSO.svg" alt="Stanford Peru VSO" /></a>
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7439346856062693376/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="0"><img loading="lazy" decoding="async" src="/experience-screen6/africacenterfellows.svg" alt="Africa Center Fellows" /></a>
              <a href="https://www.instagram.com/abundantintelligences/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="1"><img loading="lazy" decoding="async" src="/experience-screen6/abundanttechnologies.svg" alt="Abundant Technologies" /></a>
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7439375355313844225/" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="2"><img loading="lazy" decoding="async" src="/experience-screen6/Mwirelabs.svg" alt="MWIRE Labs" /></a>
            </div>
          </div>

        </div>

        {/* Articles & Publications */}
        <img loading="lazy" decoding="async" src="/experience-screen6/articlesandpublications.svg" alt="Articles & Publications" className="press-header" data-rv="wipe" style={{ width: "100%", height: "auto", display: "block", marginBottom: 24 }} />
        <a href="https://drclas.harvard.edu/revista" target="_blank" rel="noopener noreferrer" className="press-card" data-rv="up" data-rv-d="3" style={{ maxWidth: 700 }}>
          <img loading="lazy" decoding="async" src="/experience-screen6/harvardarticle.svg" alt="Harvard DRCLAS Revista" />
        </a>

      </div>

      {/* ── Screen 8: Contact (same as home) ── */}
      <div style={{ background: "#F5E6C0", textAlign: "center", padding: "clamp(32px,5vw,64px) 20px", lineHeight: 1 }}>
        <a href="mailto:mathbecsan@gmail.com" data-rv="up" style={{ display: "inline-block", fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(28px,6vw,88px)", fontWeight: 700, color: "#364153", textDecoration: "none", letterSpacing: "-.02em", transition: "color .2s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#E7000B"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#364153"; }}>
          mathbecsan@gmail.com
        </a>
      </div>

      <div style={{ height: "clamp(90px, 12vw, 155px)", backgroundImage: "url('/bauhaus-pattern.svg')", backgroundSize: "cover", backgroundPosition: "center top" }} />

      <div style={{ background: "#FFE4B4", position: "relative", overflow: "hidden" }}>
        <div className="xp-quarter" style={{ position: "absolute", top: 0, left: 0, width: "clamp(100px,16vw,240px)", height: "clamp(100px,16vw,240px)", background: "#E7000B", borderRadius: "0 0 100% 0", zIndex: 0 }} />
        <div style={{ position: "absolute", top: 0, right: 0, zIndex: 0, display: "flex", alignItems: "stretch" }}>
          <div style={{ width: "clamp(60px,8vw,120px)", background: "#E7000B" }} />
          <div style={{ width: "clamp(120px,18vw,280px)", background: "#155DFC", position: "relative", paddingBottom: "clamp(120px,18vw,280px)" }}>
            <div className="xp-eye" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "62%", height: "62%", borderRadius: "50%", background: "#F0B100", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: "38%", height: "38%", borderRadius: "50%", background: "#0d0d0d" }} />
            </div>
          </div>
        </div>
        <img loading="lazy" decoding="async" src="/second-screen/word-2.svg" aria-hidden alt="" style={{ position: "absolute", bottom: 0, left: 0, width: "clamp(80px,14vw,220px)", zIndex: 0 }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,8vw,100px) clamp(28px,6vw,80px) clamp(48px,7vw,80px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "clamp(24px,4vw,56px)", marginBottom: "clamp(24px,4vw,40px)" }}>
            <h2 data-rv="left" style={{ fontFamily: "monospace", fontWeight: 900, fontSize: "clamp(56px,10vw,130px)", color: "#0d0d0d", margin: 0, lineHeight: .88, letterSpacing: "-.02em", flexShrink: 0 }}>
              LET&apos;S<br /><span style={{ color: "#E7000B" }}>TALK</span>
            </h2>
            <p data-rv="up" data-rv-d="2" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(16px,1.8vw,24px)", color: "#364153", lineHeight: 1.6, margin: "clamp(8px,1vw,16px) 0 0", maxWidth: 380, flex: "1 1 220px" }}>
              Have a project in mind or just want to say hello?<br />I&apos;d love to hear from you.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: "clamp(20px,3vw,36px)" }}>
            {[
              { label: "GITHUB",          href: "https://github.com/mathbecsan",       bg: "#fff",    border: "#1a1a2e", color: "#1a1a2e", hoverBg: "#1a1a2e", hoverColor: "#fff",    icon: "⊞" },
              { label: "BOOK A CALL",     href: "https://calendly.com/mathbecsan",     bg: "#155DFC", border: "#155DFC", color: "#fff",    hoverBg: "#0d47d9", hoverColor: "#fff",    icon: "📅" },
              { label: "BUY ME A COFFEE", href: "https://buymeacoffee.com/mathbecsan", bg: "#E7000B", border: "#E7000B", color: "#fff",    hoverBg: "#c00",    hoverColor: "#fff",    icon: "☕" },
              { label: "RESUME →",        href: "",                                   bg: "#F0B100", border: "#F0B100", color: "#1a1a2e", hoverBg: "#d49e00", hoverColor: "#1a1a2e", icon: "↗" },
            ].map(b => {
              const sharedProps = {
                style: { padding: "11px 22px", borderRadius: 6, border: `2px solid ${b.border}`, background: b.bg, color: b.color, fontFamily: "monospace", fontWeight: 700, fontSize: "clamp(10px, 1vw, 13px)", letterSpacing: ".08em", textDecoration: "none", display: "inline-flex" as const, alignItems: "center" as const, gap: 6, transition: "transform .18s, box-shadow .18s, background .18s, color .18s", cursor: "pointer" },
                onMouseEnter: (e: MouseEvent<HTMLElement>) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-3px) scale(1.03)";
                  el.style.boxShadow = `0 8px 24px rgba(0,0,0,.18)`;
                  el.style.background = b.hoverBg;
                  el.style.color = b.hoverColor;
                },
                onMouseLeave: (e: MouseEvent<HTMLElement>) => {
                  const el = e.currentTarget;
                  el.style.transform = ""; el.style.boxShadow = "";
                  el.style.background = b.bg; el.style.color = b.color;
                },
              };
              if (b.label === "RESUME →") {
                return (
                  <button key={b.label} type="button" {...sharedProps} onClick={() => alert("Request via email")}>
                    {b.icon && <span>{b.icon}</span>}{b.label}
                  </button>
                );
              }
              return (
                <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" {...sharedProps}>
                  {b.icon && <span>{b.icon}</span>}{b.label}
                </a>
              );
            })}
          </div>

          {sent ? (
            <div style={{ padding: "24px 0" }}>
              <p style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#1a1a2e", margin: "0 0 12px" }}>✉️ Mail client opened — talk soon!</p>
              <button onClick={() => { setSent(false); setName(""); setEmail(""); setMessage(""); }}
                style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: ".1em", background: "none", border: "1.5px solid #1a1a2e", padding: "9px 22px", borderRadius: 999, cursor: "pointer", color: "#1a1a2e" }}>SEND ANOTHER</button>
            </div>
          ) : (
            <form onSubmit={send} style={{ maxWidth: 760 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
                <select value={topic} onChange={e => setTopic(e.target.value)} style={{ ...inputCls, flex: "0 1 180px", cursor: "pointer" }}>
                  {TOPICS.map(t => <option key={t}>{t}</option>)}
                </select>
                <input type="text"  placeholder="Your name"  value={name}  onChange={e => setName(e.target.value)}  style={inputCls} />
                <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} style={inputCls} required />
              </div>
              <div style={{ display: "flex", borderRadius: 999, border: "1.5px solid #1a1a2e", overflow: "hidden" }}>
                <input type="text" placeholder="How may I help you?" value={message} onChange={e => setMessage(e.target.value)} required
                  style={{ flex: 1, padding: "14px 22px", border: "none", background: "transparent", fontFamily: "Georgia, serif", fontSize: "clamp(13px,1.1vw,15px)", color: "#1a1a2e", outline: "none" }} />
                <button type="submit"
                  style={{ padding: "14px 22px", background: "#1a1a2e", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", transition: "background .2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#155DFC"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#1a1a2e"; }}>→</button>
              </div>
            </form>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: "clamp(28px,4vw,48px)" }}>
            <span style={{ fontFamily: "monospace", fontSize: "clamp(10px,.9vw,13px)", color: "#4A5565", letterSpacing: ".08em" }}>© 2026 MATHIAS BECERRA</span>
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  style={{ width: "clamp(32px,2.8vw,42px)", height: "clamp(32px,2.8vw,42px)", borderRadius: "50%", background: "#101828", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "transform .2s, background .2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.15)"; (e.currentTarget as HTMLElement).style.background = "#E7000B"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.background = "#101828"; }}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="#fff"><path d={s.svg} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}

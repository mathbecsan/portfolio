"use client";

import Link from "next/link";
import type { CSSProperties } from "react";

const INTERESTS = [
  { title: "Human-Centered AI & HCI for Education", line: "AI tutors and learning tools co-designed with the students and teachers who use them.", color: "#E63329", shape: "circle" },
  { title: "Multilingual NLP & Speech for Low-Resource Languages", line: "Speech and language technology that works in Quechua and other Indigenous languages.", color: "#2952A3", shape: "square" },
  { title: "Social & Assistive Robotics, HRI & Embodied AI", line: "Robots that co-teach, coach and move with people, in classrooms and beyond.", color: "#F5C500", shape: "triangle" },
  { title: "Participatory AI Governance, Fairness & Accountability", line: "Communities shaping, auditing and owning the AI systems that affect them.", color: "#0d0d0d", shape: "circle" },
  { title: "Accessible Interface Design & UX", line: "Interfaces that work seated or standing, in any language, for every ability.", color: "#E63329", shape: "square" },
  { title: "Human Augmentation, Flourishing & Performance", line: "Heartbeats, dance and motion capture as material for prototypes that help people thrive.", color: "#2952A3", shape: "triangle" },
];

const SKILLS = [
  "UX research", "Product & interaction design", "Figma", "React & Next.js", "React Native & Expo",
  "TypeScript", "Python", "Unity & C#", "Meta Quest VR", "Reachy Mini robotics", "Motion capture", "Physical computing",
];

const NOW = [
  { what: "Reachoreo", href: "/experience/human-robot-interaction/reachoreo", detail: "A VR dance game with Reachy Mini robots, playable seated or standing.", color: "#38BDF8" },
  { what: "Human-Centered Robotics", href: "/experience/human-robot-interaction/reachy-polyglot-science", detail: "Preparing Reachy Mini science workshops for rural schools in Junín, Peru.", color: "#F5C500" },
  { what: "Speak.io", href: "/experience/app-development/speakio", detail: "Taking the AI language app further with a Learning Futures grant.", color: "#E63329" },
  { what: "Stanford Department of Psychology", detail: "Quality Assurance Specialist.", color: "#2952A3" },
];

export default function ThirdScreen() {
  return (
    <section style={{ overflow: "hidden", background: "#F5E6C0" }}>
      {/* Top Bauhaus strip */}
      <div
        style={{
          height: "clamp(90px, 12vw, 155px)",
          backgroundImage: "url('/bauhaus-pattern.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />

      {/* Main row: centered, fills full height between strips */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "stretch",
          minHeight: "clamp(480px, 62vw, 720px)",
        }}
      >
        {/* Photo — framed, no awkward clipping across breakpoints */}
        <div
          style={{
            flex: "1 1 320px",
            minHeight: "clamp(280px, 40vw, 480px)",
            padding: "clamp(20px, 3vw, 40px)",
            display: "flex",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              borderRadius: "16px",
              overflow: "hidden",
              border: "4px solid #0d0d0d",
              boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
            }}
          >
            <img loading="lazy" decoding="async"
              src="/screen3/mathias-profile2.webp"
              alt="Mathias Becerra"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 22%",
                aspectRatio: "4 / 5",
                display: "block",
              }}
            />
            {/* Stanford S — badge over the bottom-right corner */}
            <img loading="lazy" decoding="async"
              src="/screen3/image-136.svg"
              alt="Stanford"
              style={{
                position: "absolute",
                bottom: "clamp(8px, 1.5vw, 16px)",
                right: "clamp(8px, 1.5vw, 16px)",
                width: "clamp(110px, 20vw, 200px)",
                height: "auto",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: "1 1 380px",
            padding: "clamp(20px, 3vw, 40px) clamp(24px, 3.5vw, 52px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "clamp(14px, 1.6vw, 22px)",
          }}
        >
          {/* "I AM A SENIOR MAJORING IN" */}
          <img loading="lazy" decoding="async"
            src="/screen3/senior-majoring.svg"
            alt="I am a senior majoring in"
            style={{ width: "clamp(380px, 100%, 720px)", height: "auto" }}
          />

          {/* "SYMBOLIC SYSTEMS" */}
          <img loading="lazy" decoding="async"
            src="/screen3/symbolic-systems.svg"
            alt="Symbolic Systems"
            style={{ width: "clamp(320px, 88%, 720px)", height: "auto" }}
          />

          {/* HCI / HAI */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-geist-sans), sans-serif",
                fontWeight: 500,
                fontSize: "clamp(13px,1.3vw,17px)",
                color: "#364153",
              }}
            >
              (HCI
            </span>
            <img loading="lazy" decoding="async"
              src="/screen3/hci-logo.svg"
              alt="HCI"
              style={{ width: "clamp(20px,2.4vw,30px)", height: "auto" }}
            />
            <span
              style={{
                fontFamily: "var(--font-geist-sans), sans-serif",
                fontWeight: 500,
                fontSize: "clamp(13px,1.3vw,17px)",
                color: "#364153",
              }}
            >
              /
            </span>
            <img loading="lazy" decoding="async"
              src="/screen3/hai-logo.svg"
              alt="HAI"
              style={{ width: "clamp(20px,2.4vw,30px)", height: "auto" }}
            />
            <span
              style={{
                fontFamily: "var(--font-geist-sans), sans-serif",
                fontWeight: 500,
                fontSize: "clamp(13px,1.3vw,17px)",
                color: "#364153",
              }}
            >
              Concentration)
            </span>
          </div>

          {/* AT STANFORD */}
          <p
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(12px, 1.4vw, 18px)",
              color: "#E63329",
              margin: 0,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            At Stanford University
          </p>

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
              fontWeight: 400,
              fontSize: "clamp(15px, 1.4vw, 19px)",
              color: "#364153",
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 480,
            }}
          >
            An interdisciplinary Bachelor of Science degree program designed to
            explore the relationship between the human mind and artificial
            systems.
          </p>

          {/* Key Principles */}
          <div style={{ marginTop: "clamp(-8px, -0.4vw, -2px)" }}>
            <p
              style={{
                fontFamily: "var(--font-bebas), sans-serif",
                fontWeight: 400,
                fontSize: "clamp(20px, 2.6vw, 32px)",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "#0d0d0d",
                margin: "0 0 12px",
              }}
            >
              Key Principles
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(160px, 1fr))",
                gap: "clamp(10px, 1.2vw, 16px)",
                maxWidth: 520,
              }}
            >
              {[
                { text: "Get started with a rough draft, refine later.", color: "#E63329", shape: "circle" },
                { text: "Design for accessibility.", color: "#2952A3", shape: "square" },
                { text: "Lead with kindness.", color: "#F5C500", shape: "triangle" },
                { text: "Stay open to feedback.", color: "#0d0d0d", shape: "circle" },
              ].map(({ text, color, shape }) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    border: "1px solid #0d0d0d",
                    borderRadius: 10,
                    padding: "clamp(10px, 1.2vw, 14px)",
                    background: "rgba(13,13,13,0.03)",
                  }}
                >
                  {shape === "circle" && (
                    <span style={{
                      flexShrink: 0,
                      width: "clamp(12px,1.4vw,18px)",
                      height: "clamp(12px,1.4vw,18px)",
                      borderRadius: "50%",
                      background: color,
                    }} />
                  )}
                  {shape === "square" && (
                    <span style={{
                      flexShrink: 0,
                      width: "clamp(12px,1.4vw,18px)",
                      height: "clamp(12px,1.4vw,18px)",
                      background: color,
                    }} />
                  )}
                  {shape === "triangle" && (
                    <span style={{
                      flexShrink: 0,
                      width: 0,
                      height: 0,
                      borderLeft: "clamp(7px,0.8vw,9px) solid transparent",
                      borderRight: "clamp(7px,0.8vw,9px) solid transparent",
                      borderBottom: "clamp(12px,1.4vw,18px) solid " + color,
                    }} />
                  )}
                  <p
                    style={{
                      fontFamily: "var(--font-geist-sans), sans-serif",
                      fontWeight: 600,
                      fontSize: "clamp(13px, 1.1vw, 15.5px)",
                      color: "#364153",
                      lineHeight: 1.4,
                      margin: 0,
                    }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Research interests, skills and what I'm doing now — the homepage's short,
          professional take. The life story lives on /about, so nothing here repeats it. */}
      <div className="ts-more">
        <div className="ts-more__head">
          <p className="ts-more__title">Research interests</p>
          <Link href="/about" className="ts-more__link">My story <span aria-hidden="true">→</span></Link>
        </div>
        <ol className="ts-int">
          {INTERESTS.map((it, i) => (
            <li key={it.title} style={{ "--c": it.color, "--i": i } as CSSProperties}>
              <span className={`ts-int__shape ts-int__shape--${it.shape}`} aria-hidden="true" />
              <span className="ts-int__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{it.title}</h3>
              <p>{it.line}</p>
            </li>
          ))}
        </ol>

        <div className="ts-more__row">
          <div>
            <p className="ts-more__sub">Skills</p>
            <ul className="ts-skills">
              {SKILLS.map((sk) => <li key={sk}>{sk}</li>)}
            </ul>
          </div>
          <div>
            <p className="ts-more__sub">Currently</p>
            <ul className="ts-now">
              {NOW.map((n) => (
                <li key={n.what}>
                  <span className="ts-now__dot" style={{ background: n.color }} aria-hidden="true" />
                  <span>
                    {n.href ? <Link href={n.href}>{n.what}</Link> : <b>{n.what}</b>}
                    <em>{n.detail}</em>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <style>{`
        .ts-more { max-width: 1100px; margin: 0 auto; padding: 0 clamp(20px, 3vw, 40px) clamp(40px, 5vw, 68px); }
        .ts-more__head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin: 0 0 12px; }
        .ts-more__title, .ts-more__sub {
          font-family: var(--font-bebas), sans-serif; font-weight: 400; letter-spacing: 0.04em;
          text-transform: uppercase; color: #0d0d0d; margin: 0;
        }
        .ts-more__title { font-size: clamp(20px, 2.6vw, 32px); }
        .ts-more__sub { font-size: clamp(18px, 2vw, 24px); margin-bottom: 12px; }
        .ts-more__link {
          font-family: var(--font-geist-sans), sans-serif; font-weight: 700; font-size: 13px;
          letter-spacing: 0.1em; text-transform: uppercase; color: #E63329; text-decoration: none;
        }
        .ts-more__link span { display: inline-block; transition: transform .25s ease; }
        .ts-more__link:hover span { transform: translateX(4px); }

        .ts-int {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.2vw, 16px);
        }
        .ts-int li {
          position: relative; display: grid; grid-template-columns: auto 1fr; column-gap: 10px; align-content: start;
          border: 1px solid #0d0d0d; border-radius: 10px; padding: clamp(12px, 1.3vw, 16px);
          background: rgba(13,13,13,0.03);
          transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s cubic-bezier(.22,1,.36,1), background .3s;
        }
        .ts-int li:hover { transform: translate(-3px, -3px); box-shadow: 5px 5px 0 var(--c); background: rgba(255,255,255,0.45); }
        .ts-int__shape { grid-row: 1; width: 14px; height: 14px; background: var(--c); align-self: center; }
        .ts-int__shape--circle { border-radius: 50%; }
        .ts-int__shape--triangle { background: none; width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-bottom: 14px solid var(--c); }
        .ts-int__num { grid-row: 1; justify-self: end; font-family: var(--font-geist-mono), monospace; font-size: 11px; color: rgba(13,13,13,0.45); letter-spacing: 0.08em; align-self: center; }
        .ts-int h3 {
          grid-column: 1 / -1; margin: 10px 0 4px;
          font-family: var(--font-geist-sans), sans-serif; font-weight: 700; font-size: clamp(14px, 1.15vw, 16px);
          line-height: 1.3; color: #0d0d0d;
        }
        .ts-int p { grid-column: 1 / -1; margin: 0; font-family: var(--font-geist-sans), sans-serif; font-size: clamp(13px, 1.02vw, 14.5px); line-height: 1.5; color: #364153; }

        .ts-more__row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 44px); margin-top: clamp(24px, 3vw, 40px); }
        .ts-skills { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .ts-skills li {
          font-family: var(--font-geist-sans), sans-serif; font-weight: 600; font-size: clamp(12.5px, 1vw, 14px);
          color: #364153; border: 1px solid #0d0d0d; border-radius: 999px; padding: 6px 12px;
          transition: background .2s, color .2s, transform .2s;
        }
        .ts-skills li:hover { background: #0d0d0d; color: #F5E6C0; transform: translateY(-2px); }
        .ts-now { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
        .ts-now li { display: grid; grid-template-columns: 12px 1fr; gap: 12px; align-items: start; }
        .ts-now__dot { width: 12px; height: 12px; border-radius: 50%; margin-top: 5px; }
        .ts-now b, .ts-now a {
          display: block; font-family: var(--font-geist-sans), sans-serif; font-weight: 700; font-size: clamp(14px, 1.1vw, 15.5px);
          color: #0d0d0d; text-decoration: none; line-height: 1.35;
        }
        .ts-now a { width: fit-content; background: linear-gradient(#F5C500, #F5C500) 0 100% / 0 2px no-repeat; transition: background-size .3s ease; }
        .ts-now a:hover, .ts-now a:focus-visible { background-size: 100% 2px; }
        .ts-now em { display: block; font-style: normal; font-family: var(--font-geist-sans), sans-serif; font-size: clamp(13px, 1vw, 14px); color: #364153; line-height: 1.45; }

        @media (max-width: 900px) { .ts-int { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) {
          .ts-int { grid-template-columns: 1fr; }
          .ts-more__row { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ts-int li, .ts-skills li, .ts-more__link span, .ts-now a { transition: none; }
          .ts-int li:hover, .ts-skills li:hover { transform: none; }
        }
      `}</style>
      {/* Bottom Bauhaus strip */}
      <div
        style={{
          height: "clamp(90px, 12vw, 155px)",
          backgroundImage: "url('/screen7/bauhaus-top.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          transform: "scaleY(-1)",
        }}
      />
    </section>
  );
}

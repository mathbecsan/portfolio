"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Group = "pr" | "ccc";
type Work = {
  slug: string;
  title: string;
  meta: string;
  href: string;
  poster: string;
  video?: string;
  color: string;
  role: string;
  built: string;
  studied: string;
  outcome: string;
  why: Partial<Record<Group, string>>;
};

export const GROUPS: Record<Group, { name: string; short: string; color: string }> = {
  pr: { name: "Personal Robots", short: "PR", color: "var(--bauhaus-red)" },
  ccc: { name: "Center for Constructive Communication", short: "CCC", color: "var(--bauhaus-blue)" },
};

const WORKS: Work[] = [
  {
    slug: "hcr", title: "Human-Centered Robotics", meta: "Honors thesis · 2026 · Embodied AI", href: "/experience/human-robot-interaction/reachy-polyglot-science",
    poster: "/home/polyglot-poster.jpg", video: "/home/polyglot.mp4", color: "var(--bauhaus-yellow)",
    role: "Robot programming, study design, facilitation and curriculum",
    built: "A Reachy Mini robot that listens and answers in 30 languages and acts out its replies with its head and antennas (Reachy Mini SDK, ElevenLabs Agents, Whisper).",
    studied: "First user sessions at Stanford on December 1: nine recorded conversations with transcripts, five explorations (role play, math, music, heartbeat, robot to robot) and a survey.",
    outcome: "A 60-minute, three-module embodied-AI workshop for rural schools in Junín, Peru, in late December, with Quechua and Aymara next.",
    why: {
      pr: "An embodied conversational agent for K-12 science, studied with real users before it reaches classrooms.",
      ccc: "Translational research with community partners: Polyglot Science and rural schools in Junín.",
    },
  },
  {
    slug: "reachoreo", title: "Reachoreo", meta: "2026 · VR dance game · Reachy Mini", href: "/experience/human-robot-interaction/reachoreo",
    poster: "/home/reachoreo-poster.jpg", video: "/home/reachoreo.mp4", color: "#38BDF8",
    role: "Design, code, choreography, research, set and hosting",
    built: "A Meta Quest 3 dance game: follow a coach through eight dance styles beside Reachy Mini robots, or lead a real Reachy with your body. Arms-only scoring makes seated play the full game.",
    studied: "Playtests before and after a public showcase, and feedback from researchers and visitors at the Stanford Robotics Center.",
    outcome: "Four ways to play, eight levels and a companion web app, designed for people with mobility disabilities and older adults.",
    why: { pr: "Social robots as dance partners for aging and accessibility: health and wellness through play." },
  },
  {
    slug: "speakio", title: "Speak.io", meta: "2026 · Conversational AI for language learning", href: "/experience/app-development/speakio",
    poster: "/app-dev/demo-poster.jpg", video: "/app-dev/tile.mp4", color: "#F0B100",
    role: "UX research lead and front-end developer",
    built: "An AI language-learning app you talk to: AI tutors, real-life scenes, human teachers and a multilingual community (React Native, TypeScript, Expo).",
    studied: "Interviews and contextual inquiry, then a 14-day field study with 62 learners, with product analytics.",
    outcome: "Best Generative Research Award and Best Project in Stanford's CS377U, and a Learning Futures grant from the Stanford Accelerator for Learning.",
    why: { pr: "Conversational AI for learning, evaluated with a longitudinal field study." },
  },
  {
    slug: "bitbybit", title: "Bit by Bit", meta: "2026 · Puzzle game for kids · Robot vision", href: "/experience/human-robot-interaction/aruco-markers",
    poster: "/case-studies/aruco-markers/thumb-8dfb90da.jpg", color: "#6B73FF",
    role: "Game design, code and photos",
    built: "A 12-level puzzle game where children design their own ArUco markers: their parts, their data, how a robot reads them and where to put them.",
    studied: "Grounded in real markers photographed around the Stanford Robotics Center.",
    outcome: "A playable game that turns how robots see into something kids build themselves.",
    why: { pr: "Constructionist computational thinking and K-12 AI literacy: children learn how robots perceive by making." },
  },
  {
    slug: "beat", title: "Beat in Sync", meta: "2026 · Biosignals · Reachy Mini", href: "/experience/human-robot-interaction/beat-in-sync",
    poster: "/case-studies/beat-in-sync/thumb-poster-97ca0eb0.jpg", video: "/case-studies/beat-in-sync/thumb-976401c1.mp4", color: "#F472B6",
    role: "Robot assembly, conversation app and session scripts",
    built: "An installation where people talk and play music with Reachy Mini while a heart-rate circuit listens, and their pulse turns the room into moving light.",
    studied: "Built and tested week by week: assembling the robots, first reactions, other robots and a safe heart circuit.",
    outcome: "The heartbeat-driven prototype that grew into Reachoreo.",
    why: { pr: "Affective computing with a social robot: a body signal shaping a shared experience." },
  },
  {
    slug: "connection", title: "Connection", meta: "2026 · Motion capture · Humanoid dance", href: "/experience/human-robot-interaction/connection",
    poster: "/home/connection-poster.jpg", video: "/home/connection.mp4", color: "var(--bauhaus-red)",
    role: "Co-creator and performer: concept, choreography, motion capture, 3D animation",
    built: "A motion-captured salsa duet turned into skeletons in TinyPilot and 3D animation with Claude and Blender via MCP.",
    studied: "Five capture takes and ten BVH skeleton files, set against twenty years of robots learning to dance.",
    outcome: "Latin dance movement data, and a plan to retarget it onto a simulated humanoid.",
    why: { pr: "Culture in robot training data: teaching humanoids the movement of Latin dance." },
  },
];

export default function MediaLabWorks() {
  const [filter, setFilter] = useState<"all" | Group>("all");
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  // Clips play only while their card is on screen.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.35 });
    vids.current.forEach((v) => v && io.observe(v));
    // Cards rise in as they enter.
    const cards = root.current?.querySelectorAll(".mlw__card") ?? [];
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io2.unobserve(e.target); } });
    }, { threshold: 0.12 });
    cards.forEach((c) => io2.observe(c));
    return () => { io.disconnect(); io2.disconnect(); };
  }, []);

  return (
    <div className="mlw" ref={root} data-filter={filter}>
      <div className="mlw__filters" role="group" aria-label="Show work relevant to">
        {(["all", "pr", "ccc"] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            style={{ "--c": f === "all" ? "var(--ink)" : GROUPS[f].color } as CSSProperties}
          >
            {f === "all" ? "All work" : GROUPS[f].name}
          </button>
        ))}
      </div>

      <ol className="mlw__list">
        {WORKS.map((w, i) => {
          const dim = filter !== "all" && !w.why[filter];
          return (
            <li key={w.slug} className="mlw__card" data-dim={dim ? "" : undefined} style={{ "--c": w.color, "--i": i } as CSSProperties}>
              <Link href={w.href} className="mlw__media" tabIndex={-1} aria-hidden="true">
                {w.video ? (
                  <video ref={(v) => { vids.current[i] = v; }} src={w.video} poster={w.poster} muted loop playsInline preload="none" />
                ) : (
                  <img src={w.poster} alt="" loading="lazy" />
                )}
                <span className="mlw__num">{String(i + 1).padStart(2, "0")}</span>
              </Link>
              <div className="mlw__body">
                <p className="mlw__meta">{w.meta}</p>
                <h3><Link href={w.href}>{w.title} <span aria-hidden="true">→</span></Link></h3>
                <dl className="mlw__facts">
                  <div><dt>My role</dt><dd>{w.role}</dd></div>
                  <div><dt>Built</dt><dd>{w.built}</dd></div>
                  <div><dt>Studied</dt><dd>{w.studied}</dd></div>
                  <div><dt>Outcome</dt><dd>{w.outcome}</dd></div>
                </dl>
                <div className="mlw__why">
                  {(Object.keys(w.why) as Group[]).map((g) => (
                    <p key={g} data-g={g} data-hl={filter === g ? "" : undefined} style={{ "--g": GROUPS[g].color } as CSSProperties}>
                      <b>{GROUPS[g].short}</b>{w.why[g]}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

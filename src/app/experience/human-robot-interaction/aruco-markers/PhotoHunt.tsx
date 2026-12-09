"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PHOTOS } from "./data";
import s from "./game.module.css";

/* Marker hunt: the photos I took around the SRC. Picking one runs a "robot camera" beam down the photo; each marker
 * outline draws itself as the beam passes it. The outlines are real: OpenCV (cv2.aruco) found them in these photos,
 * trying every predefined dictionary; three false hits were removed by hand (see data.ts). */

const M = "/case-studies/aruco-markers";

const NOTES: Record<number, { where: string; text: string }> = {
  1: { where: "Lab bench", text: "Tags mark the stations on a lab bench, so a robot arm knows where each one is. The camera found three of the four here." },
  2: { where: "Inside a robot frame", text: "One tag on dark aluminium rails. Its white margin is what makes the black square stand out." },
  3: { where: "Bookshelf", text: "ID 30 on a small clear cube and ID 32 taped to a card, with its number written above it." },
  4: { where: "Puck on the floor", text: "Four tags around one puck, each turned a different way. The camera caught two of them in this shot." },
  5: { where: "Tag on a stand", text: "A single tag on its own stand, next to a mobile robot." },
  6: { where: "Mobile base", text: "The mobile bases wear AprilTag 36h11 tags, the same family Student Robotics uses." },
  7: { where: "Mobile base", text: "Two tags on one side of a base, 116 and 117. A camera seeing both knows exactly which side it's looking at." },
  8: { where: "Robot arm, from above", text: "Two tags on the arm's base, 130 and 131." },
  9: { where: "Robot arm, from above", text: "ID 134 on top of a joint. Seen from straight above, it's an easy read." },
  10: { where: "Mobile base", text: "Another base, tags 162 and 163. Each robot gets its own numbers." },
  11: { where: "Test sheet", text: "A printed sheet of ArUco 6×6 tags, IDs 10 to 13, with a 100 mm line to check the print size. The camera found 10, 12 and 13, but not 11." },
  12: { where: "Robot arm, from above", text: "Tags on the wrist and gripper: 130, 133 and 135. Some are small and tilted, and still found." },
};

const BEAM_S = 1.3;

export default function PhotoHunt() {
  const [cur, setCur] = useState(3);
  const [run, setRun] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const p = PHOTOS[cur - 1];
  const note = NOTES[cur];

  useEffect(() => {
    const on = (e: Event) => {
      const n = (e as CustomEvent<number>).detail;
      setCur(n); setRun((r) => r + 1);
      root.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener("bitbybit:photo", on);
    return () => window.removeEventListener("bitbybit:photo", on);
  }, []);

  const pick = (n: number) => { setCur(n); setRun((r) => r + 1); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); pick((cur % PHOTOS.length) + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); pick(((cur + PHOTOS.length - 2) % PHOTOS.length) + 1); }
  };

  const fams = [...new Set(p.markers.map((m) => m.fam))];

  return (
    <div ref={root} className={`${s.root} ${s.hunt}`} onKeyDown={onKey}>
      <div className={s.viewer}>
        <div key={`${cur}-${run}`} className={s.shot} style={{ "--r": p.w / p.h } as CSSProperties}>
          <img src={`${M}/${p.src}`} alt={`Photo ${cur} from the Stanford Robotics Center: ${note.where.toLowerCase()}, with ${p.markers.length} marker${p.markers.length === 1 ? "" : "s"} detected`} />
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
            {p.markers.map((m, k) => {
              const y = Math.min(...m.c.map((c) => c[1]));
              const delay = 0.15 + y * BEAM_S;
              return (
                <g key={k} className={s.hit}>
                  <path d={`M${m.c.map((c) => c.join(" ")).join("L")}Z`} pathLength={1} style={{ animationDelay: `${delay}s` }} />
                  <circle cx={m.c[0][0]} cy={m.c[0][1]} r={0.008} style={{ animationDelay: `${delay + 0.4}s` }} />
                </g>
              );
            })}
          </svg>
          {p.markers.map((m, k) => {
            const y = Math.min(...m.c.map((c) => c[1]));
            return (
              <span key={k} className={s.tag} style={{ left: `${m.c[0][0] * 100}%`, top: `${m.c[0][1] * 100}%`, animationDelay: `${0.15 + y * BEAM_S + 0.45}s` }}>
                ID {m.id}<small>{m.fam}</small>
              </span>
            );
          })}
          <span className={s.beam} style={{ animationDuration: `${BEAM_S + 0.2}s` }} />
        </div>
        <span className={s.hudLine}>SRC · Photo {String(cur).padStart(2, "0")}/12 · {p.markers.length} found</span>
      </div>

      <div className={s.huntSide}>
        <div key={cur} className={s.huntText}>
          <p className={s.kicker}>{note.where}</p>
          <p className={s.body}>{note.text}</p>
          <ul className={s.found} aria-label="Markers found">
            {p.markers.map((m, k) => <li key={k} data-fam={m.fam}>{m.fam} · {m.id}</li>)}
          </ul>
          <p className={s.keys}>{fams.join(" + ")} · ← → to flip through</p>
        </div>
        <div className={s.strip} role="list" aria-label="Photos">
          {PHOTOS.map((ph) => (
            <button key={ph.n} type="button" role="listitem" className={s.thumb} aria-current={ph.n === cur} aria-label={`Photo ${ph.n}: ${NOTES[ph.n].where}`} onClick={() => pick(ph.n)}>
              <img src={`${M}/${ph.src}`} alt="" loading="lazy" decoding="async" />
              <b>{String(ph.n).padStart(2, "0")}</b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

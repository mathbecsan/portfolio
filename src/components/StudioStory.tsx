"use client";
import { useEffect, useRef, useState } from "react";
import type { Story, StoryMedia } from "./studioStories";

/* ── Studio story pop-up ────────────────────────────────────────────────
 * Opened by clicking an object in the Interactive Studio. Shows the
 * object's photo (or video, which starts playing with sound), a title and a
 * one- or two-line description. Escape, the ✕ button or the backdrop close it. */

function Media({ m }: { m: StoryMedia }) {
  const vid = useRef<HTMLVideoElement>(null);
  const yt = useRef<HTMLIFrameElement>(null);
  const [muted, setMuted] = useState(false);
  const speedTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (speedTimer.current) clearInterval(speedTimer.current); }, []);

  // The YouTube player only accepts commands once it is ready, so keep asking for
  // the faster playback rate for a few seconds after the iframe loads.
  const speedUp = () => {
    const send = (func: string, args: unknown[] = []) =>
      yt.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    let tries = 0;
    if (speedTimer.current) clearInterval(speedTimer.current);
    speedTimer.current = setInterval(() => {
      send("setPlaybackRate", [m.rate]);
      if (++tries > 16 && speedTimer.current) clearInterval(speedTimer.current);
    }, 500);
    yt.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening" }), "*");
  };

  // The click that opened the pop-up lets the video play with sound. If the
  // browser still refuses (e.g. strict autoplay settings), play muted and
  // offer an unmute button instead of showing a frozen frame.
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => { v.muted = true; setMuted(true); v.play().catch(() => {}); });
  }, [m.src]);

  if (m.type === "youtube") {
    // Privacy-friendly embed; the click that opened the pop-up allows autoplay with sound.
    // With `rate`, the player is sped up through YouTube's iframe API (YouTube caps it at 2×).
    return (
      <div className="story__media" style={{ aspectRatio: "16 / 9" }}>
        <iframe
          key={m.src}
          ref={yt}
          onLoad={m.rate ? speedUp : undefined}
          src={`https://www.youtube-nocookie.com/embed/${m.src}?autoplay=1&rel=0&playsinline=1&modestbranding=1${m.rate ? "&enablejsapi=1" : ""}`}
          title={m.alt}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      </div>
    );
  }
  if (m.type === "video") {
    return (
      <div className="story__media" style={{ aspectRatio: `${m.w} / ${m.h}` }}>
        <video ref={vid} key={m.src} src={m.src} poster={m.poster} playsInline controls loop preload="auto" aria-label={m.alt} />
        {muted && (
          <button type="button" className="story__unmute" onClick={() => { const v = vid.current; if (v) { v.muted = false; setMuted(false); } }}>
            🔊 Tap for sound
          </button>
        )}
      </div>
    );
  }
  return (
    <div className="story__media" style={{ aspectRatio: `${m.w} / ${m.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={m.src} src={m.src} alt={m.alt} width={m.w} height={m.h} decoding="async" />
    </div>
  );
}

export default function StudioStory({ story, onClose }: { story: Story; onClose: () => void }) {
  const [i, setI] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const m = story.media[i] ?? story.media[0];

  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (story.media.length > 1 && e.key === "ArrowRight") setI((n) => (n + 1) % story.media.length);
      if (story.media.length > 1 && e.key === "ArrowLeft") setI((n) => (n - 1 + story.media.length) % story.media.length);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose, story.media.length]);

  return (
    <div className="story" role="presentation" onClick={onClose}>
      <style>{`
        .story {
          position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 16px;
          background: rgba(13, 13, 13, 0.55); backdrop-filter: blur(3px); animation: storyFade 0.2s ease;
        }
        .story__card {
          position: relative; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: center; gap: clamp(16px, 2.4vw, 32px);
          width: min(920px, 100%); max-height: calc(100svh - 32px); padding: clamp(14px, 2vw, 24px);
          background: var(--cream); color: var(--ink); border: 3px solid var(--ink); border-radius: 18px; box-shadow: 8px 8px 0 var(--ink);
          animation: storyPop 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .story__media { position: relative; width: 100%; max-height: min(70svh, 620px); margin: 0 auto; border: 2px solid var(--ink); border-radius: 12px; overflow: hidden; background: #111; }
        .story__media img, .story__media video { display: block; width: 100%; height: 100%; object-fit: contain; }
        .story__media:has(img) { background: var(--paper, #fff); }
        .story__body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
        .story__eyebrow { margin: 0; font-family: var(--font-body); font-size: 12px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--bauhaus-red); }
        .story__title { margin: 0; font-family: var(--font-display); font-size: clamp(24px, 3vw, 38px); line-height: 1.02; text-transform: uppercase; }
        .story__text { margin: 0; font-family: var(--font-body); font-size: clamp(15px, 1.25vw, 17px); line-height: 1.5; }
        .story__strip { display: flex; gap: 6px; margin-top: 4px; }
        .story__strip i { width: 28px; height: 8px; border-radius: 2px; }
        .story__thumbs { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
        .story__thumbs button { width: 52px; height: 52px; padding: 0; border: 2px solid var(--ink); border-radius: 8px; overflow: hidden; background: #fff; cursor: pointer; opacity: 0.55; transition: opacity 0.2s, transform 0.2s; }
        .story__thumbs button[aria-current="true"], .story__thumbs button:hover { opacity: 1; transform: translateY(-2px); }
        .story__thumbs img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .story__close {
          position: absolute; top: -16px; right: -16px; width: 40px; height: 40px; border-radius: 50%;
          border: 3px solid var(--ink); background: var(--bauhaus-yellow); color: var(--ink); font: 800 18px/1 var(--font-body); cursor: pointer;
          box-shadow: 3px 3px 0 var(--ink); transition: transform 0.15s;
        }
        .story__close:hover { transform: rotate(90deg); }
        .story__close:focus-visible, .story__thumbs button:focus-visible, .story__unmute:focus-visible { outline: 3px solid var(--bauhaus-blue); outline-offset: 3px; }
        .story__unmute {
          position: absolute; left: 50%; top: 12px; transform: translateX(-50%); padding: 8px 14px; border: 2px solid var(--ink); border-radius: 999px;
          background: var(--cream); color: var(--ink); font: 800 12px/1 var(--font-body); letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; box-shadow: 2px 2px 0 var(--ink);
        }
        @media (max-width: 720px) {
          .story { align-items: end; padding: 12px; }
          .story__card { grid-template-columns: 1fr; gap: 14px; max-height: calc(100svh - 24px); overflow-y: auto; }
          .story__media { max-height: 52svh; }
          .story__close { top: 8px; right: 8px; z-index: 2; }
        }
        @keyframes storyFade { from { opacity: 0 } }
        @keyframes storyPop { from { opacity: 0; transform: translateY(16px) scale(0.96) } }
        @media (prefers-reduced-motion: reduce) { .story, .story__card { animation: none } }
      `}</style>

      <div className="story__card" role="dialog" aria-modal="true" aria-labelledby="story-title" onClick={(e) => e.stopPropagation()}>
        <button ref={closeBtn} type="button" className="story__close" onClick={onClose} aria-label="Close">✕</button>
        <Media m={m} />
        <div className="story__body">
          <p className="story__eyebrow">✦ From the studio</p>
          <h2 id="story-title" className="story__title">{story.title}</h2>
          <p className="story__text">{story.text}</p>
          {story.media.length > 1 && (
            <div className="story__thumbs" role="group" aria-label="More photos">
              {story.media.map((t, n) => (
                <button key={t.src} type="button" onClick={() => setI(n)} aria-current={n === i} aria-label={`Show photo ${n + 1}: ${t.alt}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.poster ?? t.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <div className="story__strip" aria-hidden="true">
            <i style={{ background: "var(--bauhaus-red)" }} /><i style={{ background: "var(--bauhaus-yellow)" }} /><i style={{ background: "var(--bauhaus-blue)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type MockupSpeed = "slow" | "normal" | "fast";

export interface MacbookMockupProps {
  /** Path or URL to the full-page 1280px-wide screenshot */
  src?: string;
  /** Accessible description of the screenshot */
  alt?: string;
  /** Optional wrapper className (controls max-width / alignment) */
  className?: string;
  /** Initial playback speed preset */
  initialSpeed?: MockupSpeed;
  /** Hold duration at each stop in ms (default: 1500) */
  holdMs?: number;
  /** Glide speed in unscaled pixels per second (default: 350) */
  scrollSpeedPxPerSec?: number;
  /** Return-to-top duration in ms (default: 1800) */
  returnMs?: number;
  /** Vertical stop spacing as a fraction of the 800px screen height (default: 0.85) */
  stepRatio?: number;
  /** Surface theme for controls underneath the laptop */
  theme?: "light" | "dark";
  /** Show playback controls below the laptop (default: true) */
  showControls?: boolean;
}

const STAGE_WIDTH = 1280;
const STAGE_HEIGHT = 800;

const SPEED_RATES: Record<MockupSpeed, number> = {
  slow: 0.55,
  normal: 1,
  fast: 1.75,
};

const SPEED_LABELS: { id: MockupSpeed; label: string }[] = [
  { id: "slow", label: "Slow" },
  { id: "normal", label: "Normal" },
  { id: "fast", label: "Fast" },
];

/**
 * Builds Web Animations API keyframes for an auto-scrolling screenshot.
 * All distances are measured in unscaled pixels (relative to the 1280x800 stage).
 */
function buildScrollTimeline(
  contentHeight: number,
  holdMs: number,
  scrollSpeedPxPerSec: number,
  returnMs: number,
  stepRatio: number
): { keyframes: Keyframe[]; totalDuration: number } | null {
  const maxScroll = Math.max(0, Math.round(contentHeight - STAGE_HEIGHT));
  if (maxScroll <= 10) return null;

  const stepPx = Math.round(STAGE_HEIGHT * stepRatio);
  const stops: number[] = [0];

  let next = stepPx;
  while (next < maxScroll) {
    // Avoid a tiny final micro-step if we are very close to the bottom
    if (maxScroll - next < stepPx * 0.25) {
      break;
    }
    stops.push(next);
    next += stepPx;
  }
  if (stops[stops.length - 1] !== maxScroll) {
    stops.push(maxScroll);
  }

  // Build timed segments: [hold -> glide -> hold -> glide ... -> hold at bottom -> return to top]
  const events: { time: number; y: number; easingToNext: string }[] = [];
  let t = 0;

  for (let i = 0; i < stops.length; i++) {
    const y = stops[i];
    // Arrive at stop (or start at 0) and hold for holdMs
    events.push({ time: t, y, easingToNext: "linear" });
    t += holdMs;

    if (i < stops.length - 1) {
      const nextY = stops[i + 1];
      const distance = nextY - y;
      const travelMs = Math.max(400, Math.round((distance / scrollSpeedPxPerSec) * 1000));
      events.push({
        time: t,
        y,
        easingToNext: "cubic-bezier(0.65, 0, 0.3, 1)",
      });
      t += travelMs;
    } else {
      // At the bottom: after holding, ease smoothly back to the top over returnMs
      events.push({
        time: t,
        y,
        easingToNext: "cubic-bezier(0.65, 0, 0.3, 1)",
      });
      t += returnMs;
      events.push({ time: t, y: 0, easingToNext: "linear" });
    }
  }

  const totalDuration = t;
  const keyframes: Keyframe[] = events.map((ev, idx) => ({
    transform: `translate3d(0, ${-ev.y}px, 0)`,
    offset: idx === events.length - 1 ? 1 : ev.time / totalDuration,
    easing: ev.easingToNext,
  }));

  return { keyframes, totalDuration };
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function MacbookMockup({
  src = "/site.png",
  alt = "Website preview inside MacBook mockup",
  className = "",
  initialSpeed = "normal",
  holdMs = 1500,
  scrollSpeedPxPerSec = 350,
  returnMs = 1800,
  stepRatio = 0.85,
  theme = "light",
  showControls = true,
}: MacbookMockupProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const animationRef = useRef<Animation | null>(null);

  const [scale, setScale] = useState<number>(1);
  const [contentHeight, setContentHeight] = useState<number>(0);
  const [speed, setSpeed] = useState<MockupSpeed>(initialSpeed);
  const [isInView, setIsInView] = useState<boolean>(true);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const isPlaying = playOverride ?? !reducedMotion;

  // Pause WAAPI timeline when scrolled off-screen to save mobile GPU/battery
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Measure screen width and compute scale = screenWidth / 1280
  useEffect(() => {
    const screenEl = screenRef.current;
    if (!screenEl) return;

    const updateScale = () => {
      const width = screenEl.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / STAGE_WIDTH);
      }
    };

    updateScale();

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        if (width > 0) {
          setScale(width / STAGE_WIDTH);
        }
      }
    });

    observer.observe(screenEl);
    return () => observer.disconnect();
  }, []);

  // Measure unscaled screenshot height once loaded
  const handleImageLoad = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    const unscaledHeight = (img.naturalHeight / img.naturalWidth) * STAGE_WIDTH;
    setContentHeight(unscaledHeight);
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const unscaledHeight = (img.naturalHeight / img.naturalWidth) * STAGE_WIDTH;
      setContentHeight(unscaledHeight);
    }
  }, [src]);

  // Create / rebuild the Web Animations API timeline when screenshot height or timing changes
  useEffect(() => {
    const img = imgRef.current;
    if (!img || contentHeight <= STAGE_HEIGHT) return;

    const timeline = buildScrollTimeline(
      contentHeight,
      holdMs,
      scrollSpeedPxPerSec,
      returnMs,
      stepRatio
    );
    if (!timeline) return;

    animationRef.current?.cancel();

    const anim = img.animate(timeline.keyframes, {
      duration: timeline.totalDuration,
      iterations: Infinity,
      fill: "both",
    });

    anim.playbackRate = SPEED_RATES[speed];

    // isPlaying already defaults to false under prefers-reduced-motion
    if (!isPlaying || !isInView) {
      anim.pause();
    }

    animationRef.current = anim;

    return () => {
      anim.cancel();
      if (animationRef.current === anim) {
        animationRef.current = null;
      }
    };
    // Rebuild only when content or timeline parameters change; play/pause & speed are handled smoothly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentHeight, holdMs, scrollSpeedPxPerSec, returnMs, stepRatio]);

  // Sync play / pause state without resetting scroll position
  useEffect(() => {
    const anim = animationRef.current;
    if (!anim) return;
    if (isPlaying && isInView) {
      anim.play();
    } else {
      anim.pause();
    }
  }, [isPlaying, isInView]);

  // Sync playback rate smoothly without resetting scroll position
  useEffect(() => {
    const anim = animationRef.current;
    if (!anim) return;
    anim.playbackRate = SPEED_RATES[speed];
  }, [speed]);

  const togglePlay = () => {
    setPlayOverride(!isPlaying);
  };

  return (
    <div
      ref={rootRef}
      className={`w-full max-w-[960px] mx-auto overflow-x-clip select-none ${className}`}
    >
      {/* Container-query root so every MacBook dimension scales cleanly via cqw */}
      <div
        className="w-full"
        style={{ containerType: "inline-size" }}
      >
        <div className="relative mx-auto flex flex-col items-center w-full">
          {/* === MACBOOK LID === */}
          <div
            className="relative bg-[#0d0d0f] border border-[#2a2a2e] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
            style={{
              width: "84cqw",
              padding: "2.3cqw 2.1cqw 2.6cqw 2.1cqw",
              borderTopLeftRadius: "2.6cqw",
              borderTopRightRadius: "2.6cqw",
              borderBottomLeftRadius: "0.4cqw",
              borderBottomRightRadius: "0.4cqw",
            }}
          >
            {/* Camera dot centered in top bezel */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#1f2429] ring-1 ring-[#353b42]"
              style={{
                top: "0.92cqw",
                width: "0.55cqw",
                height: "0.55cqw",
                boxShadow: "inset 0 0 0.15cqw rgba(96, 165, 250, 0.45)",
              }}
            />

            {/* Screen viewport locked to 1280/800 aspect ratio */}
            <div
              ref={screenRef}
              className="relative w-full overflow-hidden bg-[#111113]"
              style={{
                aspectRatio: "1280 / 800",
                borderRadius: "0.55cqw",
              }}
            >
              {/* Fixed 1280x800 unscaled stage, scaled down via CSS transform */}
              <div
                style={{
                  width: `${STAGE_WIDTH}px`,
                  height: `${STAGE_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={imgRef}
                  src={src}
                  alt={alt}
                  onLoad={handleImageLoad}
                  draggable={false}
                  style={{
                    width: `${STAGE_WIDTH}px`,
                    maxWidth: "none",
                    height: "auto",
                    display: "block",
                    willChange: "transform",
                  }}
                />
              </div>

              {/* Subtle diagonal screen glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 26%, rgba(255,255,255,0) 48%, rgba(255,255,255,0.02) 100%)",
                }}
              />
            </div>
          </div>

          {/* === MACBOOK SILVER BASE === */}
          <div
            className="relative w-full"
            style={{
              height: "3.1cqw",
              background:
                "linear-gradient(90deg, #a7abb1 0%, #dcdfe4 4%, #eceef1 14%, #d5d8dd 50%, #eceef1 86%, #dcdfe4 96%, #a7abb1 100%)",
              borderTopLeftRadius: "0.25cqw",
              borderTopRightRadius: "0.25cqw",
              borderBottomLeftRadius: "1.9cqw",
              borderBottomRightRadius: "1.9cqw",
              boxShadow:
                "inset 0 0.14cqw 0.1cqw rgba(255,255,255,0.75), inset 0 -0.45cqw 0.55cqw rgba(0,0,0,0.22)",
            }}
          >
            {/* Subtle top lip divider */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0"
              style={{
                height: "0.18cqw",
                background: "rgba(255,255,255,0.55)",
              }}
            />

            {/* Thumb notch at top center */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 -translate-x-1/2"
              style={{
                width: "13.5cqw",
                height: "1.05cqw",
                background:
                  "linear-gradient(180deg, #8e9299 0%, #b3b7bd 75%, #c8ccd1 100%)",
                borderBottomLeftRadius: "0.85cqw",
                borderBottomRightRadius: "0.85cqw",
                boxShadow: "inset 0 0.12cqw 0.25cqw rgba(0,0,0,0.35)",
              }}
            />
          </div>

          {/* Faint blurred shadow beneath base */}
          <div
            aria-hidden="true"
            className="pointer-events-none"
            style={{
              width: "92cqw",
              height: "2.4cqw",
              marginTop: "-0.7cqw",
              borderRadius: "9999px",
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0) 76%)",
              filter: "blur(0.85cqw)",
            }}
          />
        </div>
      </div>

      {/* === CONTROLS UNDER THE LAPTOP === */}
      {showControls && (
      <div
        className="mt-4 flex flex-wrap items-center justify-center gap-2.5"
        aria-label="Mockup playback controls"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? "Pause auto-scroll" : "Play auto-scroll"}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
            theme === "dark"
              ? "border-white/15 bg-white/10 text-white hover:bg-white/15 focus-visible:outline-mint-brand"
              : "border-black/10 bg-white text-ink hover:border-emerald-brand/40 hover:text-emerald-brand focus-visible:outline-emerald-brand"
          }`}
        >
          {isPlaying ? (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-3 w-3"
              >
                <rect x="3" y="2.5" width="3.5" height="11" rx="0.75" />
                <rect x="9.5" y="2.5" width="3.5" height="11" rx="0.75" />
              </svg>
              <span>Pause</span>
            </>
          ) : (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-3 w-3"
              >
                <path d="M4 2.75a.75.75 0 0 1 1.14-.64l8.25 5.25a.75.75 0 0 1 0 1.28l-8.25 5.25A.75.75 0 0 1 4 13.25V2.75Z" />
              </svg>
              <span>Play</span>
            </>
          )}
        </button>

        <div
          role="group"
          aria-label="Scroll speed"
          className={`inline-flex items-center rounded-full border p-0.5 ${
            theme === "dark"
              ? "border-white/15 bg-white/5"
              : "border-black/10 bg-white shadow-xs"
          }`}
        >
          {SPEED_LABELS.map(({ id, label }) => {
            const active = speed === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSpeed(id)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  theme === "dark"
                    ? active
                      ? "bg-mint-brand text-ink shadow-xs focus-visible:outline-mint-brand"
                      : "text-white/65 hover:text-white focus-visible:outline-mint-brand"
                    : active
                      ? "bg-emerald-brand text-white shadow-xs focus-visible:outline-emerald-brand"
                      : "text-muted hover:text-ink focus-visible:outline-emerald-brand"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {reducedMotion && !isPlaying && (
          <span
            className={`text-xs ${
              theme === "dark" ? "text-white/50" : "text-neutral-500"
            }`}
          >
            Paused (reduced motion)
          </span>
        )}
      </div>
      )}
    </div>
  );
}

export default MacbookMockup;

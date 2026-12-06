"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Laptop, Pause, Play, Smartphone } from "lucide-react";
import type { CategoryLabel, ProjectHighlight } from "@/lib/projects-types";
import { ProjectVisual } from "@/components/ProjectVisual";

interface CaseStudyShowcaseProps {
  title: string;
  category: CategoryLabel;
  thumbnailUrl?: string | null;
  mobileScreenshotUrl?: string | null;
  highlights?: ProjectHighlight[];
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

const PHONE_STAGE_WIDTH = 390;
const PHONE_STAGE_HEIGHT = 844;

function MobilePhonePreview({ src, alt }: { src: string; alt: string }) {
  const screenRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const animRef = useRef<Animation | null>(null);

  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(0);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const isPlaying = playOverride ?? !reducedMotion;

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setScale(w / PHONE_STAGE_WIDTH);
    };
    update();
    const obs = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setScale(w / PHONE_STAGE_WIDTH);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleLoad = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    setContentHeight((img.naturalHeight / img.naturalWidth) * PHONE_STAGE_WIDTH);
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setContentHeight((img.naturalHeight / img.naturalWidth) * PHONE_STAGE_WIDTH);
    }
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || contentHeight <= PHONE_STAGE_HEIGHT) return;

    const maxScroll = Math.max(0, Math.round(contentHeight - PHONE_STAGE_HEIGHT));
    if (maxScroll <= 10) return;

    const stepPx = Math.round(PHONE_STAGE_HEIGHT * 0.8);
    const stops: number[] = [0];
    let next = stepPx;
    while (next < maxScroll) {
      if (maxScroll - next < stepPx * 0.25) break;
      stops.push(next);
      next += stepPx;
    }
    if (stops[stops.length - 1] !== maxScroll) stops.push(maxScroll);

    const events: { time: number; y: number; easing: string }[] = [];
    let t = 0;
    for (let i = 0; i < stops.length; i++) {
      const y = stops[i];
      events.push({ time: t, y, easing: "linear" });
      t += 1400;
      if (i < stops.length - 1) {
        const dist = stops[i + 1] - y;
        events.push({ time: t, y, easing: "cubic-bezier(0.65, 0, 0.3, 1)" });
        t += Math.max(400, Math.round((dist / 320) * 1000));
      } else {
        events.push({ time: t, y, easing: "cubic-bezier(0.65, 0, 0.3, 1)" });
        t += 1500;
        events.push({ time: t, y: 0, easing: "linear" });
      }
    }

    const total = t;
    const keyframes: Keyframe[] = events.map((ev, idx) => ({
      transform: `translate3d(0, ${-ev.y}px, 0)`,
      offset: idx === events.length - 1 ? 1 : ev.time / total,
      easing: ev.easing,
    }));

    animRef.current?.cancel();
    const anim = img.animate(keyframes, {
      duration: total,
      iterations: Infinity,
      fill: "both",
    });
    if (!isPlaying) anim.pause();
    animRef.current = anim;

    return () => {
      anim.cancel();
      if (animRef.current === anim) animRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentHeight]);

  useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (isPlaying) anim.play();
    else anim.pause();
  }, [isPlaying]);

  return (
    <div className="flex flex-col items-center justify-center py-8 sm:py-10">
      {/* Pure CSS iPhone Frame */}
      <div className="relative w-[240px] sm:w-[270px] rounded-[2.6rem] border-[7px] border-[#1c1c1f] bg-[#111113] p-1.5 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.12)]">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="absolute top-3.5 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
        />

        {/* 390/844 Screen */}
        <div
          ref={screenRef}
          className="relative w-full overflow-hidden rounded-[2rem] bg-black"
          style={{ aspectRatio: "390 / 844" }}
        >
          <div
            style={{
              width: `${PHONE_STAGE_WIDTH}px`,
              height: `${PHONE_STAGE_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              onLoad={handleLoad}
              draggable={false}
              style={{
                width: `${PHONE_STAGE_WIDTH}px`,
                maxWidth: "none",
                height: "auto",
                display: "block",
                willChange: "transform",
              }}
            />
          </div>

          {/* Subtle glass glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 30%, rgba(255,255,255,0) 55%)",
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPlayOverride(!isPlaying)}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-ink shadow-xs transition-colors hover:border-emerald-brand/40 hover:text-emerald-brand cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand"
      >
        {isPlaying ? (
          <>
            <Pause className="h-3 w-3" />
            <span>Pause Mobile Scroll</span>
          </>
        ) : (
          <>
            <Play className="h-3 w-3" />
            <span>Play Mobile Scroll</span>
          </>
        )}
      </button>
    </div>
  );
}

export function CaseStudyShowcase({
  title,
  category,
  thumbnailUrl,
  mobileScreenshotUrl,
  highlights,
}: CaseStudyShowcaseProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const hasMobile = Boolean(mobileScreenshotUrl);
  const isWebsite = category === "Websites";

  return (
    <div className="mt-10 space-y-6">
      <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-paper shadow-[0_24px_60px_-24px_rgba(10,79,61,0.16)]">
        {/* Integrated Techify Studio Preview Bar */}
        {hasMobile && (
          <div className="flex flex-col items-center justify-between gap-3 border-b border-black/[0.06] bg-white/85 px-5 py-3.5 backdrop-blur-sm sm:flex-row sm:px-7">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-brand" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Live Interactive Preview
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Preview viewport"
              className="inline-flex items-center rounded-full border border-black/10 bg-paper p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={device === "desktop"}
                onClick={() => setDevice("desktop")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand ${
                  device === "desktop"
                    ? "bg-emerald-brand text-white shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Laptop className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={device === "mobile"}
                onClick={() => setDevice("mobile")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand ${
                  device === "mobile"
                    ? "bg-emerald-brand text-white shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <span className="hidden font-mono text-[11px] text-emerald-brand sm:inline">
              {device === "desktop" ? "1280px Desktop" : "390px Mobile"}
            </span>
          </div>
        )}

        {device === "mobile" && mobileScreenshotUrl ? (
          <MobilePhonePreview
            src={mobileScreenshotUrl}
            alt={`${title} mobile view`}
          />
        ) : (
          <ProjectVisual
            title={title}
            category={category}
            thumbnailUrl={thumbnailUrl}
            fit={isWebsite ? "cover" : "contain"}
            showControls={isWebsite}
            className={isWebsite ? "w-full py-6 sm:py-10" : "aspect-[16/9] w-full"}
          />
        )}
      </div>

      {highlights && highlights.length > 0 && (
        <div
          className={`mx-auto grid gap-4 ${
            highlights.length === 2
              ? "max-w-2xl sm:grid-cols-2"
              : highlights.length === 1
                ? "max-w-sm grid-cols-1"
                : "sm:grid-cols-3"
          }`}
        >
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-black/[0.06] bg-paper px-6 py-4 text-center"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-sm font-bold text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

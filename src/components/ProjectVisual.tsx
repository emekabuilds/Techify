import React from "react";
import Image from "next/image";
import type { CategoryLabel } from "@/lib/projects-types";
import { TechifyMonogram } from "@/components/BrandMark";
import { MacbookMockup } from "@/components/MacbookMockup";

interface ProjectVisualProps {
  title: string;
  category: CategoryLabel;
  thumbnailUrl?: string | null;
  darkSurface?: boolean;
  fit?: "cover" | "contain";
  naturalAspect?: boolean;
  showControls?: boolean;
  className?: string;
}

const VIDEO_EXT_RE = /\.(webm|mp4|mov)(\?.*)?$/i;

// Map transparent WebM laptop captures to full-page screenshots rendered in our
// pure-CSS MacbookMockup so transparency works identically on iOS/macOS Safari
// (which renders VP9 WebM alpha channels as solid black).
const MACBOOK_VIDEO_TO_SCREENSHOT: Record<string, string> = {
  "/videos/5senses-macbook-scroll-transparent.webm": "/site.png",
  "/videos/finesse-touch-macbook-scroll-transparent.webm":
    "/screenshots/finesse-touch.png",
  "/videos/vericalis-macbook-scroll-transparent.webm":
    "/screenshots/vericalis.png",
  "/videos/rm-events-macbook-scroll-transparent.webm":
    "/screenshots/rmevents.png",
};

export function ProjectVisual({
  title,
  category,
  thumbnailUrl,
  darkSurface = false,
  fit = "contain",
  naturalAspect = false,
  showControls = false,
  className = "",
}: ProjectVisualProps) {
  if (thumbnailUrl) {
    const mockupScreenshot = MACBOOK_VIDEO_TO_SCREENSHOT[thumbnailUrl];
    if (mockupScreenshot) {
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden p-5 sm:p-7 ${
            darkSurface ? "bg-transparent" : "bg-paper"
          } ${className}`}
        >
          <div className="w-full transition-transform duration-500 group-hover:scale-[1.02]">
            <MacbookMockup
              src={mockupScreenshot}
              alt={`${title} website preview`}
              theme={darkSurface ? "dark" : "light"}
              showControls={showControls}
            />
          </div>
        </div>
      );
    }

    if (VIDEO_EXT_RE.test(thumbnailUrl)) {
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden p-4 sm:p-6 ${
            darkSurface ? "bg-transparent" : "bg-paper"
          } ${className}`}
        >
          <video
            src={thumbnailUrl}
            aria-label={title}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      );
    }

    if (naturalAspect) {
      return (
        <div
          className={`relative overflow-hidden ${
            darkSurface ? "bg-[#0b1210]" : "bg-paper"
          } ${className}`}
        >
          <Image
            src={thumbnailUrl}
            alt={title}
            width={808}
            height={1010}
            quality={95}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative overflow-hidden ${
          darkSurface ? "bg-[#0b1210]" : "bg-paper"
        } ${className}`}
      >
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          quality={95}
          sizes="(max-width: 1024px) 100vw, 640px"
          className={`${
            fit === "contain" ? "object-contain p-2" : "object-cover"
          } transition-transform duration-500 group-hover:scale-[1.02]`}
        />
      </div>
    );
  }

  // Bespoke Apple-style architectural frame for placeholders (no grids, no pills)
  if (category === "Websites") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden p-8 transition-transform duration-500 group-hover:scale-[1.02] ${
          darkSurface ? "bg-[#141716]" : "bg-emerald-deep"
        } ${className}`}
      >
        <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#0b1210] shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <div className="space-y-3 p-5">
            <div className="h-2.5 w-24 rounded bg-mint-brand" />
            <div className="h-4 w-3/4 rounded bg-white/85" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="h-14 rounded-lg bg-white/10" />
              <div className="h-14 rounded-lg bg-white/10" />
              <div className="h-14 rounded-lg bg-emerald-brand" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (category === "Mobile Applications") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden p-8 transition-transform duration-500 group-hover:scale-[1.02] ${
          darkSurface ? "bg-[#141716]" : "bg-ink"
        } ${className}`}
      >
        <div className="w-44 rounded-[1.75rem] border border-white/15 bg-emerald-brand p-4 shadow-2xl">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/25" />
          <div className="space-y-2.5">
            <div className="rounded-xl bg-white/15 p-3">
              <div className="h-2 w-14 rounded bg-mint-brand" />
              <div className="mt-2 h-3 w-20 rounded bg-white" />
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <div className="h-2 w-16 rounded bg-white/70" />
              <div className="mt-1.5 h-1.5 w-24 rounded bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (category === "Branding") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden p-8 transition-transform duration-500 group-hover:scale-[1.02] bg-emerald-brand ${className}`}
      >
        <div className="flex w-full max-w-sm items-center justify-between rounded-2xl border border-white/15 bg-emerald-deep p-6 text-white shadow-xl">
          <div className="space-y-2">
            <TechifyMonogram size="md" />
            <p className="font-mono text-[11px] text-mint-brand pt-2">
              Identity System
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 w-10 rounded-lg bg-mint-brand" />
            <div className="h-10 w-10 rounded-lg bg-white" />
            <div className="h-10 w-10 rounded-lg bg-ink" />
            <div className="h-10 w-10 rounded-lg bg-emerald-hover" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden p-8 transition-transform duration-500 group-hover:scale-[1.02] bg-mint-soft ${className}`}
    >
      <div className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-lg">
        <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-brand">
          {category}
        </p>
        <p className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
          {title}
        </p>
        <div className="mt-5 flex gap-2">
          <div className="h-2 w-16 rounded bg-emerald-brand" />
          <div className="h-2 w-10 rounded bg-mint-brand" />
        </div>
      </div>
    </div>
  );
}

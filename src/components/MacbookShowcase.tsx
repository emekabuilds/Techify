"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MacbookMockup } from "@/components/MacbookMockup";

export interface ShowcaseSite {
  /** Tab label */
  label: string;
  /** Full-page 1280px-wide screenshot in /public */
  src: string;
  /** Live URL shown under the laptop */
  url: string;
  /** Optional internal case study slug */
  slug?: string;
}

/**
 * Wraps MacbookMockup with a site switcher. Each site remounts the mockup
 * (via `key`) so the scroll timeline restarts cleanly from the top.
 */
export function MacbookShowcase({
  sites,
  theme = "light",
  compact = false,
}: {
  sites: ShowcaseSite[];
  theme?: "light" | "dark";
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const site = sites[active];
  if (!site) return null;

  const isDark = theme === "dark";

  return (
    <div className="w-full">
      {sites.length > 1 && (
        <div
          role="tablist"
          aria-label="Choose website"
          className={`${compact ? "mb-4" : "mb-7"} flex flex-wrap items-center justify-center gap-2`}
        >
          {sites.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(i)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? selected
                      ? "bg-mint-brand text-ink font-semibold focus-visible:outline-mint-brand"
                      : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline-mint-brand"
                    : selected
                      ? "bg-neutral-900 text-white focus-visible:outline-neutral-900"
                      : "border border-neutral-300 bg-white text-neutral-700 hover:text-neutral-900 focus-visible:outline-neutral-900"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      <MacbookMockup
        key={site.src}
        src={site.src}
        alt={`${site.label} website full-page preview`}
        theme={theme}
        className={compact ? "max-w-[540px]" : ""}
      />

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs">
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isDark
              ? "text-white/60 hover:text-mint-brand focus-visible:outline-mint-brand"
              : "text-neutral-500 hover:text-neutral-900 focus-visible:outline-neutral-900"
          }`}
        >
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
        {site.slug && (
          <Link
            href={`/work/${site.slug}`}
            className={`font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDark
                ? "text-mint-brand focus-visible:outline-mint-brand"
                : "text-emerald-brand focus-visible:outline-emerald-brand"
            }`}
          >
            Read Case Study →
          </Link>
        )}
      </div>
    </div>
  );
}

export default MacbookShowcase;

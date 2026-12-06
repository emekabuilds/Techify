"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calculator,
  Compass,
  FolderKanban,
  Layers,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { PLACEHOLDER_PORTFOLIO } from "@/lib/projects-types";

interface PaletteItem {
  id: string;
  group: "Actions" | "Case Studies" | "Services" | "Pages";
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  keywords: string;
}

const ITEMS: PaletteItem[] = [
  {
    id: "action-estimator",
    group: "Actions",
    title: "Open Project Scope & Budget Estimator",
    subtitle: "Configure scope, timeline, and pre-fill an enquiry",
    href: "/contact#estimator",
    keywords: "estimate budget scope calculator quote price",
  },
  {
    id: "action-whatsapp",
    group: "Actions",
    title: "Chat on WhatsApp",
    subtitle: BRAND.phoneDisplay,
    href: BRAND.whatsappUrl,
    external: true,
    keywords: "whatsapp chat message call phone contact",
  },
  ...PLACEHOLDER_PORTFOLIO.filter((p) => p.category === "Websites").map(
    (project) => ({
      id: `project-${project.slug}`,
      group: "Case Studies" as const,
      title: project.title,
      subtitle: project.subCategory ?? project.category,
      href: `/work/${project.slug}`,
      keywords: `${project.title} ${project.category} ${project.subCategory ?? ""} ${project.clientName ?? ""}`,
    })
  ),
  ...SERVICES.map((service) => ({
    id: `service-${service.id}`,
    group: "Services" as const,
    title: service.title,
    subtitle: service.tagline,
    href: `/services#${service.id}`,
    keywords: `${service.title} ${service.shortTitle} ${service.tagline}`,
  })),
  ...BRAND.navLinks.map((link) => ({
    id: `page-${link.href}`,
    group: "Pages" as const,
    title: link.label,
    subtitle: link.href,
    href: link.href,
    keywords: `${link.label} ${link.href} page navigate`,
  })),
];

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("techify:open-command-palette"));
  }
}

function GroupIcon({ group }: { group: PaletteItem["group"] }) {
  switch (group) {
    case "Actions":
      return <Calculator className="h-4 w-4 text-emerald-brand" />;
    case "Case Studies":
      return <FolderKanban className="h-4 w-4 text-emerald-brand" />;
    case "Services":
      return <Layers className="h-4 w-4 text-emerald-brand" />;
    default:
      return <Compass className="h-4 w-4 text-muted" />;
  }
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS.slice(0, 10);
    return ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      }
    };

    const onOpenEvent = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("techify:open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("techify:open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  function selectItem(item: PaletteItem) {
    setOpen(false);
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      selectItem(filtered[activeIndex]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to case studies, services, estimator..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-paper hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div
              role="listbox"
              aria-label="Quick navigation results"
              className="max-h-[58vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-muted">
                  No matching pages, services, or projects.
                </div>
              ) : (
                filtered.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive ? "bg-mint-soft/80" : "hover:bg-paper"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.06] bg-white">
                          {item.id === "action-whatsapp" ? (
                            <MessageCircle className="h-4 w-4 text-emerald-brand" />
                          ) : (
                            <GroupIcon group={item.group} />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden rounded-md bg-paper px-2 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
                          {item.group}
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-transform ${
                            isActive
                              ? "translate-x-0.5 text-emerald-brand"
                              : "text-muted/50"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Keyboard hint footer */}
            <div className="flex items-center justify-between border-t border-black/[0.06] bg-paper px-4 py-2 text-[11px] text-muted">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-black/15 bg-white px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>{" "}
                  navigate
                </span>
                <span>
                  <kbd className="rounded border border-black/15 bg-white px-1.5 py-0.5 font-mono text-[10px]">
                    Enter
                  </kbd>{" "}
                  open
                </span>
              </div>
              <span>
                <kbd className="rounded border border-black/15 bg-white px-1.5 py-0.5 font-mono text-[10px]">
                  Esc
                </kbd>{" "}
                close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

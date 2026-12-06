"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Globe,
  Layers,
  LayoutGrid,
  Maximize2,
  Palette,
  RotateCcw,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  GRAPHIC_SUBCATEGORIES,
  PORTFOLIO_CATEGORIES,
  type CategoryLabel,
  type PortfolioProject,
} from "@/lib/projects-types";
import { BrandText } from "@/components/BrandMark";
import { ProjectVisual } from "@/components/ProjectVisual";

type FilterOption = "All" | CategoryLabel;
type GraphicSubFilter = "All Graphics" | (typeof GRAPHIC_SUBCATEGORIES)[number];

const FILTERS: FilterOption[] = ["All", ...PORTFOLIO_CATEGORIES];
const GRAPHIC_FILTERS: GraphicSubFilter[] = [
  "All Graphics",
  ...GRAPHIC_SUBCATEGORIES,
];

const CATEGORY_META: Record<
  FilterOption,
  { icon: React.ComponentType<{ className?: string }>; description: string }
> = {
  All: {
    icon: LayoutGrid,
    description:
      "Browse every live website, brand identity system, and graphic design showcase.",
  },
  Websites: {
    icon: Globe,
    description:
      "Custom web platforms, online ordering storefronts, and editorial brand sites.",
  },
  "Mobile Applications": {
    icon: Smartphone,
    description:
      "Native and cross-platform mobile products engineered for clarity and speed.",
  },
  "Graphic Design": {
    icon: Palette,
    description:
      "Campaign visuals, social media series, flyers, and promotional artboards.",
  },
  Branding: {
    icon: Sparkles,
    description:
      "Visual identity systems, logos, and print-ready brand collateral.",
  },
  "Other Creative Projects": {
    icon: Layers,
    description:
      "Multidisciplinary creative direction and bespoke digital builds.",
  },
};

export function WorkGallery({ projects }: { projects: PortfolioProject[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [graphicSubFilter, setGraphicSubFilter] =
    useState<GraphicSubFilter>("All Graphics");
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const isGraphicMode = activeFilter === "Graphic Design";

  const getCategoryCount = (cat: FilterOption) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  const getGraphicSubCount = (sub: GraphicSubFilter) =>
    projects.filter(
      (p) =>
        p.category === "Graphic Design" &&
        (sub === "All Graphics" || p.subCategory === sub)
    ).length;

  const filtered =
    activeFilter === "All"
      ? projects
      : activeFilter === "Graphic Design"
        ? projects.filter(
            (p) =>
              p.category === "Graphic Design" &&
              (graphicSubFilter === "All Graphics" ||
                p.subCategory === graphicSubFilter)
          )
        : projects.filter((p) => p.category === activeFilter);

  const leadProject = !isGraphicMode ? filtered[0] : undefined;
  const secondaryProjects = !isGraphicMode ? filtered.slice(1) : filtered;

  const activeMeta = CATEGORY_META[activeFilter];
  const ActiveIcon = activeMeta.icon;

  return (
    <div>
      {/* Prominent Centered Category Switcher */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
      >
        {FILTERS.map((category) => {
          const isActive = activeFilter === category;
          const Icon = CATEGORY_META[category].icon;
          const count = getCategoryCount(category);
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(category);
                if (category !== "Graphic Design") {
                  setGraphicSubFilter("All Graphics");
                }
              }}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer sm:px-5 sm:text-sm ${
                isActive
                  ? "bg-emerald-brand text-white shadow-[0_10px_24px_-8px_rgba(10,79,61,0.55)] ring-2 ring-emerald-brand/20"
                  : "border border-black/10 bg-white text-ink/75 hover:border-emerald-brand/40 hover:text-emerald-brand"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                  isActive ? "text-mint-brand" : "text-muted"
                }`}
              />
              <span>{category}</span>
              <span
                className={`inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-paper text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Graphic Design Sub-Categories */}
      {isGraphicMode && (
        <div
          role="tablist"
          aria-label="Filter graphic design by type"
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {GRAPHIC_FILTERS.map((sub) => {
            const isActive = graphicSubFilter === sub;
            const subCount = getGraphicSubCount(sub);
            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setGraphicSubFilter(sub)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "border border-emerald-brand/35 bg-emerald-brand/10 text-emerald-brand"
                    : "border border-black/10 bg-white text-muted hover:border-emerald-brand/30 hover:text-ink"
                }`}
              >
                <span>{sub}</span>
                <span className="font-mono text-[10px] opacity-75">
                  ({subCount})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Category Indicator Banner (shown when filtered to a specific category) */}
      {activeFilter !== "All" && (
        <motion.div
          key={`${activeFilter}-${graphicSubFilter}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/[0.07] border-l-4 border-l-emerald-brand bg-white px-5 py-4 shadow-[0_4px_20px_-8px_rgba(10,79,61,0.08)] sm:flex-row sm:items-center sm:px-7 sm:py-5"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-brand/10 text-emerald-brand">
              <ActiveIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                  Active Category
                </span>
                <span className="inline-flex items-center rounded-full bg-mint-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-brand">
                  {filtered.length}{" "}
                  {filtered.length === 1 ? "Project" : "Projects"}
                </span>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {isGraphicMode && graphicSubFilter !== "All Graphics"
                  ? `${activeFilter} · ${graphicSubFilter}`
                  : activeFilter}
              </h2>
              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                {activeMeta.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("All");
              setGraphicSubFilter("All Graphics");
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-emerald-brand/40 hover:text-emerald-brand cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>View All</span>
          </button>
        </motion.div>
      )}

      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-black/10 bg-white p-14 text-center">
            <p className="font-display text-xl font-bold text-ink">
              No projects in {activeFilter} yet.
            </p>
            <p className="mt-2 text-sm text-muted">
              Select another category or get in touch to discuss a new project.
            </p>
          </div>
        ) : isGraphicMode ? (
          /* VISUAL-FIRST ARTBOARD GALLERY FOR GRAPHIC DESIGN */
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setLightboxProject(project)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-black/[0.06] bg-white text-left shadow-[0_4px_20px_-6px_rgba(10,79,61,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand/30 hover:shadow-[0_18px_40px_-14px_rgba(10,79,61,0.16)] cursor-pointer"
              >
                <div className="relative w-full overflow-hidden">
                  <ProjectVisual
                    title={project.title}
                    category={project.category}
                    thumbnailUrl={project.thumbnailUrl}
                    naturalAspect
                    className="w-full"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/65 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-emerald-brand">
                      {project.subCategory ?? project.category}
                    </span>
                    {project.isPlaceholder && (
                      <span className="font-mono text-muted">Placeholder</span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-ink">
                    <BrandText text={project.title} />
                  </h3>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* CASE STUDY SHOWCASE FOR WEBSITES, MOBILE APPS, BRANDING, ALL */
          <div className="space-y-10">
            {leadProject && (
              <Link
                href={`/work/${leadProject.slug}`}
                className="group block overflow-hidden rounded-3xl bg-[#0b1210] text-white shadow-[0_24px_60px_-24px_rgba(10,79,61,0.3)] transition-shadow hover:shadow-[0_32px_72px_-24px_rgba(10,79,61,0.4)]"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold uppercase tracking-[0.14em] text-mint-brand">
                          {leadProject.category}
                        </span>
                        {leadProject.isPlaceholder && (
                          <span className="font-mono text-white/40">
                            Placeholder
                          </span>
                        )}
                      </div>

                      <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        <BrandText text={leadProject.title} />
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                        <BrandText
                          text={leadProject.shortDescription}
                          brandClassName="text-white"
                        />
                      </p>
                    </div>

                    <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
                      <p className="text-xs text-white/50">
                        {leadProject.deliverables.slice(0, 3).join(" · ")}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-mint-brand transition-colors group-hover:text-white">
                        <span>View Case Study</span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="order-first lg:order-none lg:col-span-7 flex items-center justify-center min-h-[240px] sm:min-h-[360px]">
                    <ProjectVisual
                      title={leadProject.title}
                      category={leadProject.category}
                      thumbnailUrl={leadProject.thumbnailUrl}
                      darkSurface
                      fit={leadProject.category === "Websites" ? "cover" : "contain"}
                      className="h-full w-full min-h-[240px] sm:min-h-[360px]"
                    />
                  </div>
                </div>
              </Link>
            )}

            {secondaryProjects.length > 0 && (
              <div className="grid gap-8 md:grid-cols-2">
                {secondaryProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/work/${project.slug}`}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_4px_24px_-8px_rgba(10,79,61,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand/25 hover:shadow-[0_20px_48px_-16px_rgba(10,79,61,0.14)]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ProjectVisual
                        title={project.title}
                        category={project.category}
                        thumbnailUrl={project.thumbnailUrl}
                        fit={project.category === "Websites" ? "cover" : "contain"}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-8">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-emerald-brand">
                            {project.subCategory ?? project.category}
                          </span>
                          {project.isPlaceholder && (
                            <span className="font-mono text-muted">
                              Placeholder
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                          <BrandText text={project.title} />
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          <BrandText
                            text={project.shortDescription}
                            brandClassName="text-ink"
                          />
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col items-start gap-2.5 border-t border-black/[0.06] pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="text-xs leading-relaxed text-muted">
                          {project.deliverables.slice(0, 2).join(" · ")}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-emerald-brand">
                          <span>View Case Study</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FULL-SCREEN GRAPHIC DESIGN LIGHTBOX */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/10 text-ink transition-colors hover:bg-black/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="lg:col-span-7 flex items-center justify-center bg-paper p-4">
                <div className="w-full max-h-[75vh] overflow-hidden rounded-xl">
                  <ProjectVisual
                    title={lightboxProject.title}
                    category={lightboxProject.category}
                    thumbnailUrl={lightboxProject.thumbnailUrl}
                    naturalAspect
                    className="mx-auto max-h-[75vh] w-auto"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                    {lightboxProject.subCategory ?? lightboxProject.category}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                    <BrandText text={lightboxProject.title} />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    <BrandText
                      text={lightboxProject.shortDescription}
                      brandClassName="text-ink"
                    />
                  </p>
                  <div className="mt-6 border-t border-black/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Deliverables
                    </p>
                    <p className="text-xs text-ink">
                      {lightboxProject.deliverables.join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      "Graphic Design"
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
                  >
                    <span>Request Similar Design</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/work/${lightboxProject.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand hover:underline"
                  >
                    <span>Full Details</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

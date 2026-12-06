import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { getProjectBySlug, getPublishedProjects } from "@/lib/projects";
import { CaseStudyShowcase } from "@/components/CaseStudyShowcase";
import { BrandText } from "@/components/BrandMark";
import { Reveal } from "@/components/MotionPrimitives";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  const paragraphs = project.caseStudy
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  const isWebsite = project.category === "Websites";

  return (
    <>
      {/* 1. APPLE-INSPIRED PROJECT OVERVIEW HEADER */}
      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-emerald-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Our Work</span>
            </Link>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                  {project.subCategory
                    ? `${project.category} · ${project.subCategory}`
                    : project.category}
                </p>
                <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] leading-[1.06] text-ink sm:text-6xl">
                  <BrandText text={project.title} />
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
                  <BrandText text={project.shortDescription} brandClassName="text-ink" />
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Clean Metadata Strip */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-black/10 py-5 sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Client
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  <BrandText text={project.clientName ?? "Confidential"} />
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Category
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {project.category}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Scope
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {project.subCategory ?? project.deliverables[0] ?? "Digital"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Status
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-brand">
                  {project.isPlaceholder ? "Concept Showcase" : "Live Project"}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Hero Showcase Visual — Desktop / Mobile Switcher + Highlights */}
          <Reveal delay={0.1}>
            <CaseStudyShowcase
              title={project.title}
              category={project.category}
              thumbnailUrl={project.thumbnailUrl}
              mobileScreenshotUrl={project.mobileScreenshotUrl}
              highlights={project.highlights}
            />
          </Reveal>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW & DELIVERABLES */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Project Overview
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Built for clarity, speed, and real-world conversion.
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-ink/80">
                {paragraphs.map((para, i) => (
                  <p key={i}>
                    <BrandText text={para} brandClassName="text-ink" />
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-black/[0.06] bg-white p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                  Key Deliverables
                </p>
                <ul className="mt-5 divide-y divide-black/10">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 py-3.5 text-sm font-medium text-ink"
                    >
                      <Check className="h-4 w-4 text-emerald-brand shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-black/10 pt-6">
                  <p className="text-xs text-muted">
                    Planning a similar build for your business?
                  </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      isWebsite ? "Website Development" : "Graphic Design"
                    )}`}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
                  >
                    <span>Start a Similar Project</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3. PROJECT GALLERY */}
          {project.galleryUrls.length > 0 && (
            <div className="mt-16 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Visual Gallery
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                {project.galleryUrls.map((url, idx) => (
                  <div
                    key={url}
                    className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-sm ${
                      idx === 0 && project.galleryUrls.length % 2 === 1
                        ? "md:col-span-2"
                        : ""
                    }`}
                  >
                    <Image
                      src={url}
                      alt={`${project.title} showcase ${idx + 1}`}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 100vw, 1024px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. NEXT PROJECT */}
      {nextProject && (
        <section className="border-t border-black/10 bg-white py-14">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Next Project
              </p>
              <p className="mt-1 font-display text-xl font-bold text-ink">
                <BrandText text={nextProject.title} />
              </p>
            </div>
            <Link
              href={`/work/${nextProject.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand"
            >
              <span>View Case Study</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}

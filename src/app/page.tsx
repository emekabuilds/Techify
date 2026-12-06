import React from "react";
import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { getPublishedProjects } from "@/lib/projects";
import { BrandText, TechifyBrand, TechifyMonogram } from "@/components/BrandMark";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const WHY_TECHIFY = [
  {
    title: "Design as Communication",
    description:
      "Every layout, identity system, and interface is structured to communicate your value clearly—never decorative clutter.",
  },
  {
    title: "Unified Design & Engineering",
    description:
      "Brand identity, product design, web and mobile development, and social presence work together under one cohesive direction.",
  },
  {
    title: "Cross-Market Perspective",
    description:
      "We partner with ambitious businesses across Nigeria, the United States, the United Kingdom, South Africa, and Canada.",
  },
  {
    title: "Accountable Delivery",
    description:
      "Clear milestones, clean codebases, and direct communication from initial discovery through launch and ongoing support.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We clarify your business objectives, audience, and success criteria before proposing a solution.",
  },
  {
    step: "02",
    title: "Strategy & Design",
    description:
      "We define the visual direction, information architecture, and interactive prototypes with intention.",
  },
  {
    step: "03",
    title: "Build & Refine",
    description:
      "Engineering and creative execution bring the product to life with responsive precision and speed.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy cleanly, verify production readiness, and support your continued growth.",
  },
];

export default async function HomePage() {
  const allProjects = await getPublishedProjects();
  const featured = allProjects.filter((p) => p.featured);
  const showcaseProjects = (featured.length > 0 ? featured : allProjects).slice(0, 3);
  const leadFeatured = showcaseProjects[0];
  const secondaryFeatured = showcaseProjects.slice(1, 3);

  return (
    <>
      {/* 1. APPLE-INSPIRED HERO (SOLID WHITE) */}
      <section className="bg-white pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              <TechifyBrand className="text-sm" /> Network
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-bold tracking-[-0.035em] leading-[1.05] text-ink sm:text-6xl lg:text-[4.5rem]">
              Digital presence,
              <br />
              <span className="text-emerald-brand">
                engineered for clarity.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              Web and mobile engineering, brand identity, product design, and
              social media management for businesses built to grow.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-emerald-hover hover:shadow-md"
              >
                <span>Start a Project</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-1 text-sm font-medium text-emerald-brand transition-colors hover:text-emerald-hover"
              >
                <span>Explore Our Work</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Layered Desktop + Mobile Product Showcase */}
          <Reveal delay={0.2}>
            <HeroShowcase />
          </Reveal>

          {/* International Markets Strip */}
          <Reveal delay={0.25}>
            <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center justify-center gap-3 border-t border-black/[0.06] pt-8 text-center text-xs text-muted">
              <span className="font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Serving
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {BRAND.markets.map((market) => (
                  <span key={market} className="font-medium text-ink/75">
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. SERVICES SHOWCASE */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Capabilities
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
                Seven disciplines. One unified standard.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-8 shadow-[0_2px_16px_-4px_rgba(10,79,61,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand/25 hover:shadow-[0_18px_40px_-16px_rgba(10,79,61,0.14)]"
                >
                  <div>
                    <span className="font-mono text-xs text-muted">
                      {service.index}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.tagline}
                    </p>
                  </div>
                  <div className="mt-7 inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand">
                    <span>Learn more</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. FEATURED WORK (SOLID BLACK BAND) */}
      <section className="bg-black py-24 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-brand">
                  Selected Work
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
                  Featured Projects.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                  Live digital platforms, brand systems, and campaign visuals
                  engineered for clarity, conversion, and lasting credibility.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1 text-sm font-medium text-mint-brand transition-colors hover:text-white"
              >
                <span>Explore Our Work</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 space-y-6">
            {leadFeatured && (
              <Reveal>
                <Link
                  href={`/work/${leadFeatured.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-white/10 bg-[#111113] transition-colors hover:border-mint-brand/40"
                >
                  <div className="grid items-stretch lg:grid-cols-12">
                    <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-mint-brand">
                            {leadFeatured.category}
                          </span>
                          {leadFeatured.isPlaceholder && (
                            <span className="font-mono text-white/40">
                              Placeholder
                            </span>
                          )}
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          <BrandText text={leadFeatured.title} />
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/65">
                          <BrandText text={leadFeatured.shortDescription} brandClassName="text-white" />
                        </p>
                      </div>
                      <div className="mt-8 flex flex-col items-start gap-2.5 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="text-xs text-white/50">
                          {leadFeatured.deliverables.slice(0, 2).join(" · ")}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-mint-brand group-hover:text-white">
                          <span>View Case Study</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                    <div className="order-first lg:order-none lg:col-span-7 min-h-[260px] sm:min-h-[320px]">
                      <ProjectVisual
                        title={leadFeatured.title}
                        category={leadFeatured.category}
                        thumbnailUrl={leadFeatured.thumbnailUrl}
                        darkSurface
                        fit={leadFeatured.category === "Websites" ? "cover" : "contain"}
                        className="h-full w-full min-h-[260px] sm:min-h-[320px]"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            )}

            {secondaryFeatured.length > 0 && (
              <StaggerGroup className="grid gap-6 md:grid-cols-2">
                {secondaryFeatured.map((project) => (
                  <StaggerItem key={project.id}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111113] transition-colors hover:border-mint-brand/40"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <ProjectVisual
                          title={project.title}
                          category={project.category}
                          thumbnailUrl={project.thumbnailUrl}
                          darkSurface
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-8">
                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-mint-brand">
                              {project.category}
                            </span>
                            {project.isPlaceholder && (
                              <span className="font-mono text-white/40">
                                Placeholder
                              </span>
                            )}
                          </div>
                          <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
                            <BrandText text={project.title} />
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                            <BrandText text={project.shortDescription} brandClassName="text-white" />
                          </p>
                        </div>
                        <div className="mt-6 flex flex-col items-start gap-2.5 border-t border-white/10 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <span className="text-white/50">
                            {project.deliverables.slice(0, 2).join(" · ")}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap font-semibold text-mint-brand group-hover:text-white">
                            <span>View Case Study</span>
                            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE TECHIFY (SPLIT EMERALD & ALABASTER) */}
      <section className="bg-alabaster py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Deep Emerald Anchor Block */}
            <div className="lg:col-span-5">
              <Reveal className="h-full">
                <div className="flex h-full flex-col justify-between rounded-3xl bg-emerald-brand p-8 text-white sm:p-10">
                  <div>
                    <TechifyMonogram size="md" />
                    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-mint-brand">
                      Why <TechifyBrand className="text-sm text-mint-brand" />
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                      Built on clarity, craft, and accountability.
                    </h2>
                  </div>
                  <p className="mt-8 text-sm leading-relaxed text-white/80">
                    Businesses partner with{" "}
                    <TechifyBrand className="text-white" /> Network when they
                    want design and software engineering treated as one cohesive
                    growth asset.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right 2x2 Elevated Cards */}
            <StaggerGroup className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {WHY_TECHIFY.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-black/[0.06] bg-white p-7 shadow-[0_2px_16px_-4px_rgba(10,79,61,0.05)] transition-all duration-300 hover:border-emerald-brand/25 hover:shadow-[0_14px_32px_-14px_rgba(10,79,61,0.12)]">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Process
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
                From first conversation to launch.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="border-t-2 border-emerald-brand pt-6">
                  <span className="font-mono text-xs font-semibold text-emerald-brand">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. LIVE PRODUCTION STANDARDS & SCOPE ESTIMATOR CTA */}
      <section className="bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_2px_20px_-6px_rgba(10,79,61,0.06)] sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                    Scope &amp; Planning
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                    Know your timeline and investment before we start.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                    Use our interactive project estimator to select your
                    discipline, build scale, and integrations—then send a
                    pre-scoped brief directly to our team in under a minute.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href="/contact#estimator"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
                    >
                      <span>Open Project Estimator</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1 text-sm font-medium text-emerald-brand hover:underline"
                    >
                      <span>Browse All Case Studies</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-4">
                  <div className="min-w-0 rounded-2xl border border-black/[0.06] bg-paper p-4 sm:p-5">
                    <p className="font-mono text-xs text-emerald-brand">01</p>
                    <p className="mt-2 font-display text-base font-bold leading-tight text-ink sm:text-2xl">
                      4 Live
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Client web platforms in production
                    </p>
                  </div>
                  <div className="min-w-0 rounded-2xl border border-black/[0.06] bg-paper p-4 sm:p-5">
                    <p className="font-mono text-xs text-emerald-brand">02</p>
                    <p className="mt-2 font-display text-base font-bold leading-tight text-ink sm:text-2xl">
                      5 Markets
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      NG, US, UK, ZA &amp; CA delivery
                    </p>
                  </div>
                  <div className="min-w-0 rounded-2xl border border-black/[0.06] bg-paper p-4 sm:p-5">
                    <p className="font-mono text-xs text-emerald-brand">03</p>
                    <p className="mt-2 font-display text-base font-bold leading-tight text-ink sm:text-2xl">
                      7 Disciplines
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Brand, product, web &amp; mobile
                    </p>
                  </div>
                  <div className="min-w-0 rounded-2xl border border-black/[0.06] bg-paper p-4 sm:p-5">
                    <p className="font-mono text-xs text-emerald-brand">04</p>
                    <p className="mt-2 font-display text-base font-bold leading-tight text-ink sm:text-2xl">
                      &lt; 24 hrs
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Direct scoping &amp; team response
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CLOSING CTA */}
      <section className="bg-emerald-brand py-24 text-white sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Ready to build something enduring?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80">
              Tell us about your project, or start a direct conversation with
              our team on WhatsApp.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-emerald-brand transition-colors hover:bg-mint-soft"
              >
                <span>Start a Project</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-mint-brand" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

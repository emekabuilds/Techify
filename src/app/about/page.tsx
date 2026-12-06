import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { TechifyBrand, TechifyMonogram } from "@/components/BrandMark";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Techify Network—our mission, communication-first design philosophy, values, and international markets served.",
};

const VALUES = [
  {
    title: "Clarity Over Clutter",
    description:
      "Design is not decoration—it is communication. Every interface, visual identity, and message is structured so your audience understands your value immediately.",
  },
  {
    title: "Crafted Execution",
    description:
      "We pair thoughtful product and brand design with clean, maintainable engineering so your digital assets perform reliably as your business grows.",
  },
  {
    title: "Accountable Partnership",
    description:
      "We work transparently with structured milestones, clear scope, and responsive communication—treating your business goals as our own.",
  },
  {
    title: "International Perspective",
    description:
      "From emerging ventures to established organisations, we build digital presence suited for both local relevance and global credibility.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              About <TechifyBrand className="text-sm" /> Network
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] leading-[1.06] text-ink sm:text-6xl">
              Helping businesses establish, grow, and manage their digital
              presence.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              <TechifyBrand className="text-ink" /> Network brings together web
              and mobile development, branding, product design, graphic design,
              social media management, and project management under one roof.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl bg-ink p-8 text-white sm:p-10">
                  <TechifyMonogram size="md" />
                  <blockquote className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight">
                    &ldquo;Design is not decoration, it&apos;s
                    communication.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    That principle guides every project we take on—whether we
                    are architecting a web platform, shaping a brand identity,
                    or managing ongoing social presence.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal delay={0.05}>
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                    Our Mission
                  </p>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                    Bridging business ambition and digital execution.
                  </h2>
                  <p className="text-base leading-relaxed text-muted">
                    Many businesses have strong products or services but struggle
                    with fragmented branding, underperforming websites, or
                    inconsistent digital communication.{" "}
                    <TechifyBrand className="text-ink" /> Network exists to
                    solve that—giving organisations a cohesive, dependable
                    partner from initial concept through ongoing management.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="space-y-4 border-t border-black/10 pt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                    Our Approach
                  </p>
                  <p className="text-base leading-relaxed text-muted">
                    We begin by understanding the business problem, not by
                    jumping into templates. By aligning strategy, visual
                    identity, user experience, and software engineering, we
                    deliver work that looks distinctive and functions reliably
                    in production.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
                Our Values
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Principles that shape every engagement.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-8 border-t border-black/10 pt-10 sm:grid-cols-2">
            {VALUES.map((val) => (
              <StaggerItem key={val.title}>
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-emerald-brand py-20 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-brand">
              Markets Served
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-4xl">
              Working with clients across {BRAND.markets.join(", ")}.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80">
              Wherever your business operates, we collaborate remotely with
              clear communication and structured delivery.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-emerald-brand transition-colors hover:bg-mint-soft"
              >
                <span>Start a Conversation</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

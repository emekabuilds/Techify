import type { Metadata } from "next";
import React, { Suspense } from "react";
import { getPublishedProjects } from "@/lib/projects";
import { WorkGallery } from "@/components/WorkGallery";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Techify Network's portfolio across Websites, Mobile Applications, Graphic Design, Branding, and Other Creative Projects.",
};

async function WorkContent() {
  const projects = await getPublishedProjects();
  return <WorkGallery projects={projects} />;
}

export default function WorkPage() {
  return (
    <>
      <section className="bg-black pt-20 pb-14 text-white sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-brand">
              Portfolio
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] leading-[1.06] text-white sm:text-6xl">
              Our Work
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              A curated showcase across websites, mobile applications, graphic
              design, branding, and creative projects.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white p-14 text-center text-sm text-muted">
                Loading portfolio...
              </div>
            }
          >
            <WorkContent />
          </Suspense>
        </div>
      </section>
    </>
  );
}

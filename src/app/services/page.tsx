import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { ServiceVisual } from "@/components/ServiceVisual";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Techify Network services: Website Development, Mobile App Development, Graphic Design, Branding, Social Media Management, Product Design, and Project Management.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-black pt-20 pb-14 text-white sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-brand">
              Services
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] leading-[1.06] text-white sm:text-6xl">
              End-to-end digital services built around real business outcomes.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              Engage us for a single discipline or an integrated team across
              design, engineering, brand identity, and ongoing management.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 border-y border-white/10 py-4">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="text-xs font-medium text-white/70 transition-colors hover:text-mint-brand"
                >
                  {service.shortTitle}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="divide-y divide-black/10">
        {SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className={`scroll-mt-20 py-20 lg:py-24 ${
                isEven ? "bg-paper" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal>
                  <div className="grid items-center gap-12 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-7 space-y-6 ${
                        !isEven ? "lg:order-2" : ""
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold text-emerald-brand">
                        {service.index}
                      </span>

                      <div>
                        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-muted">
                          {service.explanation}
                        </p>
                      </div>

                      <div className="border-l-2 border-emerald-brand pl-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-brand">
                          Business Problem Solved
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {service.problemSolved}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                          Deliverables
                        </p>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-ink/90"
                            >
                              <Check className="mt-0.5 h-4 w-4 text-emerald-brand shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
                        >
                          <span>Enquire About {service.shortTitle}</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 ${!isEven ? "lg:order-1" : ""}`}
                    >
                      <ServiceVisual type={service.visualType} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}

import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ChevronRight, Globe2, Mail, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Techify Network. Reach us via our project enquiry form, WhatsApp, email, or TikTok.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-white pt-20 pb-14 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              Contact
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] leading-[1.06] text-ink sm:text-6xl">
              Start a Project.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Share your project brief below, or connect directly with our team
              on WhatsApp or email.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <ProjectEstimator />
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="rounded-3xl bg-white p-7 space-y-6 shadow-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-brand">
                      Direct Channels
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                      Prefer a direct conversation?
                    </h2>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl bg-emerald-brand p-4 text-white transition-colors hover:bg-emerald-hover"
                    >
                      <div className="flex items-center gap-3.5">
                        <MessageCircle className="h-5 w-5 text-mint-brand" />
                        <div>
                          <p className="text-sm font-semibold">
                            Chat on WhatsApp
                          </p>
                          <p className="text-xs text-white/80">
                            {BRAND.phoneDisplay}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-mint-brand" />
                    </a>

                    <a
                      href={`mailto:${BRAND.email}`}
                      className="flex items-center justify-between rounded-xl border border-black/10 bg-paper p-4 transition-colors hover:border-emerald-brand/50"
                    >
                      <div className="flex items-center gap-3.5">
                        <Mail className="h-5 w-5 text-emerald-brand" />
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            Email Us
                          </p>
                          <p className="text-xs text-muted">{BRAND.email}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted" />
                    </a>

                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="flex items-center justify-between rounded-xl border border-black/10 bg-paper p-4 transition-colors hover:border-emerald-brand/50"
                    >
                      <div className="flex items-center gap-3.5">
                        <Phone className="h-5 w-5 text-emerald-brand" />
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            Phone
                          </p>
                          <p className="text-xs text-muted">
                            {BRAND.phoneDisplay}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted" />
                    </a>

                    <a
                      href={BRAND.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-black/10 bg-paper p-4 transition-colors hover:border-emerald-brand/50"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center font-mono text-xs font-bold text-emerald-brand">
                          TT
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            TikTok
                          </p>
                          <p className="text-xs text-muted">
                            {BRAND.tiktokHandle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted" />
                    </a>
                  </div>

                  <div className="border-t border-black/10 pt-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
                      <Globe2 className="h-4 w-4 text-emerald-brand" />
                      <span>Markets Served</span>
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      {BRAND.markets.join(" · ")}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl bg-white p-10 text-sm text-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

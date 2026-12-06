import React from "react";
import {
  Calendar,
  CheckCircle2,
  Code2,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ServiceVisualType } from "@/lib/services-data";

export function ServiceVisual({ type }: { type: ServiceVisualType }) {
  switch (type) {
    case "web":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-emerald-deep p-6 text-white shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-mint-brand/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[11px] text-mint-brand/80">
              https://yourbusiness.com
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-white/5 p-3.5 border border-white/10">
              <div className="space-y-1.5">
                <div className="h-2.5 w-28 rounded bg-mint-brand" />
                <div className="h-2 w-44 rounded bg-white/30" />
              </div>
              <Code2 className="h-5 w-5 text-mint-brand" />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg bg-white/5 p-3 border border-white/10">
                <div className="h-2 w-10 rounded bg-mint-brand/70 mb-2" />
                <div className="h-1.5 w-full rounded bg-white/20" />
              </div>
              <div className="rounded-lg bg-white/5 p-3 border border-white/10">
                <div className="h-2 w-12 rounded bg-mint-brand/70 mb-2" />
                <div className="h-1.5 w-full rounded bg-white/20" />
              </div>
              <div className="rounded-lg bg-white/5 p-3 border border-white/10">
                <div className="h-2 w-8 rounded bg-mint-brand/70 mb-2" />
                <div className="h-1.5 w-full rounded bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      );

    case "mobile":
      return (
        <div className="relative flex items-center justify-center rounded-2xl border border-border-subtle bg-ink p-6 text-white">
          <div className="w-56 rounded-[1.75rem] border border-white/15 bg-emerald-deep/90 p-4 shadow-xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/20" />
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-mint-brand">
                Mobile App
              </span>
              <Smartphone className="h-4 w-4 text-mint-brand" />
            </div>
            <div className="space-y-2.5">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="h-2 w-20 rounded bg-mint-brand mb-1.5" />
                <div className="h-1.5 w-32 rounded bg-white/30" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/5 p-2.5 border border-white/10">
                  <div className="h-4 w-4 rounded bg-mint-brand/30 mb-2" />
                  <div className="h-1.5 w-12 rounded bg-white/30" />
                </div>
                <div className="rounded-xl bg-white/5 p-2.5 border border-white/10">
                  <div className="h-4 w-4 rounded bg-mint-brand/30 mb-2" />
                  <div className="h-1.5 w-12 rounded bg-white/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "graphic":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-mint-soft p-6 text-ink">
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 rounded-xl bg-emerald-brand p-4 text-white">
              <p className="font-mono text-[10px] uppercase tracking-widest text-mint-brand">
                Visual Clarity
              </p>
              <p className="mt-3 font-display text-lg font-bold leading-snug">
                Design is not decoration, it&apos;s communication.
              </p>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-emerald-brand/15 bg-white p-4">
              <Palette className="h-5 w-5 text-emerald-brand" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-emerald-brand/20" />
                <div className="h-2 w-2/3 rounded bg-emerald-brand" />
              </div>
            </div>
          </div>
        </div>
      );

    case "branding":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-brand font-display text-xl font-extrabold text-mint-brand">
                t.
              </span>
              <div>
                <p className="font-display text-sm font-bold text-ink">
                  Identity System
                </p>
                <p className="font-mono text-[11px] text-muted">
                  Logo · Type · Colour
                </p>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-emerald-brand" />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            <div className="space-y-1.5">
              <div className="h-10 rounded-lg bg-emerald-brand" />
              <span className="block font-mono text-[10px] text-muted">
                Primary
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-10 rounded-lg bg-mint-brand" />
              <span className="block font-mono text-[10px] text-muted">
                Accent
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-10 rounded-lg bg-ink" />
              <span className="block font-mono text-[10px] text-muted">
                Dark
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-10 rounded-lg border border-border-subtle bg-paper" />
              <span className="block font-mono text-[10px] text-muted">
                Surface
              </span>
            </div>
          </div>
        </div>
      );

    case "social":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-emerald-brand p-6 text-white">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-mint-brand">
              Content Cadence
            </span>
            <Calendar className="h-4 w-4 text-mint-brand" />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {["Strategy", "Design", "Publish"].map((step, i) => (
              <div
                key={step}
                className="rounded-xl border border-white/15 bg-white/5 p-3"
              >
                <span className="font-mono text-[10px] text-mint-brand">
                  0{i + 1}
                </span>
                <p className="mt-1 font-display text-sm font-semibold">{step}</p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/15">
                  <div
                    className="h-1.5 rounded-full bg-mint-brand"
                    style={{ width: `${65 + i * 15}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "product":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-brand">
              UX / UI Architecture
            </span>
            <Layers className="h-4 w-4 text-emerald-brand" />
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-paper p-3">
              <span className="h-6 w-6 rounded-md bg-emerald-brand/10 text-emerald-brand flex items-center justify-center font-mono text-xs font-bold">
                1
              </span>
              <span className="text-xs font-medium text-ink">
                User Journey & Flow Mapping
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-paper p-3">
              <span className="h-6 w-6 rounded-md bg-emerald-brand/10 text-emerald-brand flex items-center justify-center font-mono text-xs font-bold">
                2
              </span>
              <span className="text-xs font-medium text-ink">
                Interactive Wireframes & Prototypes
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-emerald-brand/25 bg-mint-soft/60 p-3">
              <span className="h-6 w-6 rounded-md bg-emerald-brand text-white flex items-center justify-center font-mono text-xs font-bold">
                3
              </span>
              <span className="text-xs font-semibold text-emerald-brand">
                Component System & Dev Handoff
              </span>
            </div>
          </div>
        </div>
      );

    case "management":
      return (
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-ink p-6 text-white">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-mint-brand">
              Delivery Roadmap
            </span>
            <CheckCircle2 className="h-4 w-4 text-mint-brand" />
          </div>
          <div className="space-y-3">
            {[
              { phase: "Discovery & Scope", status: "Aligned" },
              { phase: "Design & Engineering", status: "In Sprint" },
              { phase: "QA & Launch", status: "Verified" },
            ].map((row) => (
              <div
                key={row.phase}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-white/90">{row.phase}</span>
                <span className="rounded-full bg-mint-brand/15 px-2.5 py-0.5 font-mono text-[10px] text-mint-brand">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

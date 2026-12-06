"use client";

import React, { useMemo, useState } from "react";
import { ArrowDownRight, Check, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/services-data";

export interface AppliedEstimate {
  serviceRequired: string;
  projectBudget: string;
  expectedTimeline: string;
  projectDescription: string;
}

const DISCIPLINES = [
  { id: "web", label: "Website Development", serviceTitle: SERVICES[0].title, baseMin: 1500, baseMax: 3000, weeks: 4 },
  { id: "mobile", label: "Mobile App", serviceTitle: SERVICES[1].title, baseMin: 3500, baseMax: 7500, weeks: 8 },
  { id: "branding", label: "Brand Identity", serviceTitle: SERVICES[3].title, baseMin: 800, baseMax: 1800, weeks: 3 },
  { id: "product", label: "Product UI/UX", serviceTitle: SERVICES[5].title, baseMin: 1200, baseMax: 2800, weeks: 4 },
  { id: "graphic", label: "Graphic Design", serviceTitle: SERVICES[2].title, baseMin: 400, baseMax: 1000, weeks: 2 },
  { id: "social", label: "Social Retainer", serviceTitle: SERVICES[4].title, baseMin: 600, baseMax: 1400, weeks: 4 },
] as const;

const SCALES = [
  { id: "focused", label: "Focused / Launch", multiplier: 1, extraWeeks: 0, note: "Core pages or essential deliverables" },
  { id: "growth", label: "Multi-Page / Growth", multiplier: 1.45, extraWeeks: 2, note: "Custom flows, CMS, or multi-channel kit" },
  { id: "full", label: "Full-Stack / Custom", multiplier: 2, extraWeeks: 4, note: "Payments, admin portal & bespoke architecture" },
] as const;

const TIMELINES = [
  { id: "express", label: "Express", factor: 1.2, summary: "2–4 weeks (priority)" },
  { id: "standard", label: "Standard", factor: 1, summary: "4–8 weeks" },
  { id: "flexible", label: "Flexible", factor: 0.95, summary: "8+ weeks" },
] as const;

const ADDONS = [
  { id: "cms", label: "Admin Dashboard / CMS", min: 500, max: 1100 },
  { id: "payments", label: "Payments / Booking Flow", min: 600, max: 1300 },
  { id: "brand", label: "Brand Identity Suite", min: 550, max: 1200 },
  { id: "seo", label: "Technical SEO & Speed Audit", min: 300, max: 650 },
] as const;

function roundHundred(value: number) {
  return Math.round(value / 100) * 100;
}

export function ProjectEstimator() {
  const [disciplineId, setDisciplineId] = useState<string>("web");
  const [scaleId, setScaleId] = useState<string>("growth");
  const [timelineId, setTimelineId] = useState<string>("standard");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [applied, setApplied] = useState(false);

  const discipline = DISCIPLINES.find((d) => d.id === disciplineId) ?? DISCIPLINES[0];
  const scale = SCALES.find((s) => s.id === scaleId) ?? SCALES[1];
  const timeline = TIMELINES.find((t) => t.id === timelineId) ?? TIMELINES[1];

  const estimate = useMemo(() => {
    const addonItems = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonMin = addonItems.reduce((sum, a) => sum + a.min, 0);
    const addonMax = addonItems.reduce((sum, a) => sum + a.max, 0);

    const min = roundHundred(
      (discipline.baseMin * scale.multiplier + addonMin) * timeline.factor
    );
    const max = roundHundred(
      (discipline.baseMax * scale.multiplier + addonMax) * timeline.factor
    );
    const estWeeks =
      timeline.id === "express"
        ? Math.max(2, Math.round((discipline.weeks + scale.extraWeeks) * 0.65))
        : timeline.id === "flexible"
          ? discipline.weeks + scale.extraWeeks + 3
          : discipline.weeks + scale.extraWeeks;

    return {
      min,
      max,
      rangeLabel: `$${min.toLocaleString()} – $${max.toLocaleString()}`,
      timelineLabel: `${estWeeks}–${estWeeks + 2} weeks (${timeline.label})`,
      addonLabels: addonItems.map((a) => a.label),
    };
  }, [discipline, scale, timeline, selectedAddons]);

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setApplied(false);
  }

  function handleApplyToForm() {
    const summaryLines = [
      `Scope Estimate: ${discipline.label} (${scale.label})`,
      `Target Timeline: ${estimate.timelineLabel}`,
      estimate.addonLabels.length > 0
        ? `Requested Add-ons: ${estimate.addonLabels.join(", ")}`
        : null,
      "",
      "Project goals & context:",
      "We are looking to build...",
    ]
      .filter((line) => line !== null)
      .join("\n");

    const detail: AppliedEstimate = {
      serviceRequired: discipline.serviceTitle,
      projectBudget: estimate.rangeLabel,
      expectedTimeline: estimate.timelineLabel,
      projectDescription: summaryLines,
    };

    window.dispatchEvent(
      new CustomEvent<AppliedEstimate>("techify:apply-estimate", { detail })
    );
    setApplied(true);

    const formEl = document.getElementById("enquiry-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div
      id="estimator"
      className="mb-12 overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left: Interactive Configurator */}
        <div className="p-6 sm:p-10 lg:col-span-8 space-y-7">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Scope Estimator</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Configure your project scope.
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Pick a discipline, build scale, and any add-ons for an indicative
              investment range—then send it straight into the enquiry form.
            </p>
          </div>

          {/* 1. Discipline */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink">
              1. Primary Discipline
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {DISCIPLINES.map((d) => {
                const active = d.id === disciplineId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setDisciplineId(d.id);
                      setApplied(false);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-emerald-brand text-white"
                        : "border border-black/10 bg-paper text-ink hover:border-emerald-brand/40"
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Scale */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink">
              2. Project Scale
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {SCALES.map((s) => {
                const active = s.id === scaleId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setScaleId(s.id);
                      setApplied(false);
                    }}
                    className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-emerald-brand bg-mint-soft/60"
                        : "border-black/10 bg-paper hover:border-emerald-brand/35"
                    }`}
                  >
                    <p className="text-xs font-semibold text-ink">{s.label}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted">
                      {s.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Timeline & Add-ons */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                3. Timeline Pace
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TIMELINES.map((t) => {
                  const active = t.id === timelineId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setTimelineId(t.id);
                        setApplied(false);
                      }}
                      className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-ink text-white"
                          : "border border-black/10 bg-paper text-ink hover:border-ink/40"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                4. Optional Add-ons
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ADDONS.map((a) => {
                  const active = selectedAddons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(a.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border border-emerald-brand bg-mint-soft text-emerald-deep"
                          : "border border-black/10 bg-paper text-muted hover:text-ink"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      <span>{a.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Summary Panel */}
        <div className="flex flex-col justify-between bg-[#0b1210] p-6 text-white sm:p-10 lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint-brand">
              Indicative Estimate
            </p>
            <p className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {estimate.rangeLabel}
            </p>
            <p className="mt-1.5 text-xs text-white/60">
              USD ballpark · NGN &amp; GBP equivalents available
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/55">Discipline</span>
                <span className="font-medium text-white">{discipline.label}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/55">Scale</span>
                <span className="font-medium text-white">{scale.label}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/55">Est. Timeline</span>
                <span className="font-medium text-mint-brand">
                  {estimate.timelineLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={handleApplyToForm}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mint-brand px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
            >
              <span>
                {applied ? "Applied to Enquiry Form" : "Use This Scope in Enquiry"}
              </span>
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-[11px] text-white/45">
              Final pricing is confirmed after a brief discovery call.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

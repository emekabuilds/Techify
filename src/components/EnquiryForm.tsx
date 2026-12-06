"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import type { AppliedEstimate } from "@/components/ProjectEstimator";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  expectedTimeline: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  serviceRequired: SERVICES[0].title,
  projectBudget: "",
  projectDescription: "",
  expectedTimeline: "",
};

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => {
    const preselected = searchParams.get("service");
    const match = preselected
      ? SERVICES.find(
          (s) => s.title.toLowerCase() === preselected.toLowerCase()
        )
      : undefined;
    return {
      ...INITIAL_STATE,
      serviceRequired: match ? match.title : INITIAL_STATE.serviceRequired,
    };
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  useEffect(() => {
    const onApplyEstimate = (e: Event) => {
      const detail = (e as CustomEvent<AppliedEstimate>).detail;
      if (!detail) return;
      setForm((prev) => ({
        ...prev,
        serviceRequired: detail.serviceRequired,
        projectBudget: detail.projectBudget,
        expectedTimeline: detail.expectedTimeline,
        projectDescription: detail.projectDescription,
      }));
      setErrors((prev) => ({
        ...prev,
        serviceRequired: undefined,
        projectDescription: undefined,
      }));
    };

    window.addEventListener("techify:apply-estimate", onApplyEstimate);
    return () =>
      window.removeEventListener("techify:apply-estimate", onApplyEstimate);
  }, []);

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = "Please select a service.";
    }
    if (form.projectDescription.trim().length < 20) {
      nextErrors.projectDescription =
        "Please share at least a brief overview of your project (20+ characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitStatus({ type: null, message: "" });

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.status === 404) {
        setSubmitStatus({
          type: "error",
          message:
            "Enquiry database endpoint is scheduled for Phase 4. For immediate assistance right now, please reach us via WhatsApp or email.",
        });
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitStatus({
          type: "error",
          message:
            data.error ??
            "Something went wrong while submitting your enquiry. Please try again.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          "Thank you. Your project enquiry has been received and our team will respond shortly.",
      });
      setForm(INITIAL_STATE);
      setErrors({});
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error. Please check your connection or reach us directly via WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-24 rounded-3xl border border-border-subtle bg-white p-6 shadow-sm sm:p-10"
    >
      <div className="mb-8 space-y-2">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
          Project Enquiry Form
        </h2>
        <p className="text-sm text-muted">
          Tell us about your business goals, scope, and timeline. Fields marked
          with * are required.
        </p>
      </div>

      {submitStatus.type && (
        <div
          role="status"
          className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
            submitStatus.type === "success"
              ? "border-emerald-brand/30 bg-mint-soft text-emerald-deep"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {submitStatus.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          )}
          <p>{submitStatus.message}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g. Chinedu Okafor"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+234 800 000 0000"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-1.5">
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Company or Business Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={form.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            placeholder="Your business name"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
        </div>

        {/* Service Required */}
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={(e) => updateField("serviceRequired", e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink focus:border-emerald-brand focus:bg-white focus:outline-none"
          >
            {SERVICES.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple Services">
              Multiple Services / Full Digital Retainer
            </option>
          </select>
          {errors.serviceRequired && (
            <p className="text-xs text-red-600">{errors.serviceRequired}</p>
          )}
        </div>

        {/* Budget */}
        <div className="space-y-1.5">
          <label
            htmlFor="projectBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Project Budget (Optional)
          </label>
          <input
            id="projectBudget"
            name="projectBudget"
            type="text"
            value={form.projectBudget}
            onChange={(e) => updateField("projectBudget", e.target.value)}
            placeholder="e.g. $2,500 – $5,000 or NGN equivalent"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
        </div>

        {/* Timeline */}
        <div className="space-y-1.5">
          <label
            htmlFor="expectedTimeline"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Expected Timeline (Optional)
          </label>
          <input
            id="expectedTimeline"
            name="expectedTimeline"
            type="text"
            value={form.expectedTimeline}
            onChange={(e) => updateField("expectedTimeline", e.target.value)}
            placeholder="e.g. 4–8 weeks, Q2 launch"
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="projectDescription"
            className="block text-xs font-semibold uppercase tracking-wider text-ink"
          >
            Project Description *
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            rows={5}
            required
            value={form.projectDescription}
            onChange={(e) => updateField("projectDescription", e.target.value)}
            placeholder="Describe what you're building, the problem you want to solve, and any key goals or references..."
            className="w-full rounded-xl border border-border-subtle bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald-brand focus:bg-white focus:outline-none"
          />
          {errors.projectDescription && (
            <p className="text-xs text-red-600">{errors.projectDescription}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-brand px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-emerald-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Project Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

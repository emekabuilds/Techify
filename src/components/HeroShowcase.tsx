import React from "react";
import { TechifyMonogram, TechifyWordmark } from "@/components/BrandMark";

export function HeroShowcase() {
  return (
    <div className="relative mx-auto mt-14 max-w-6xl">
      {/* Main Showcase Box */}
      <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#0b1210] text-white shadow-[0_32px_80px_-24px_rgba(10,79,61,0.32)]">
        {/* Minimal Window Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="h-2 w-2 rounded-full bg-mint-brand" />
        </div>

        {/* Showcase Canvas */}
        <div className="grid items-center gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:px-12 lg:py-12">
          {/* Left: Brand & Editorial Statement */}
          <div className="lg:col-span-6 text-left space-y-5">
            <div className="flex items-center gap-3.5">
              <TechifyMonogram size="md" />
              <TechifyWordmark variant="light" className="text-2xl" />
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2rem] leading-snug">
              Design is not decoration.
              <br />
              <span className="text-mint-brand">It&apos;s communication.</span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-white/65">
              We align brand identity, product design, and full-stack
              engineering so your business looks credible and performs reliably
              everywhere.
            </p>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
              <div>
                <p className="font-mono text-[11px] text-mint-brand">01</p>
                <p className="mt-1 text-xs font-medium text-white/85">
                  Brand &amp; Visuals
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-mint-brand">02</p>
                <p className="mt-1 text-xs font-medium text-white/85">
                  Web &amp; Mobile
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-mint-brand">03</p>
                <p className="mt-1 text-xs font-medium text-white/85">
                  Social &amp; Growth
                </p>
              </div>
            </div>
          </div>

          {/* Right: Reserved slot for future showcase visual */}
          <div className="hidden lg:block lg:col-span-6" />
        </div>
      </div>
    </div>
  );
}

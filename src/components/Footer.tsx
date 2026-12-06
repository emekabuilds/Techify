import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { SERVICES } from "@/lib/services-data";
import { TechifyBrand, TechifyWordmark } from "@/components/BrandMark";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-paper text-ink">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-black/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <TechifyWordmark variant="emerald" className="text-2xl" />
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              <TechifyBrand className="text-ink" /> Network helps businesses
              establish, grow, and manage their digital presence with clarity,
              technical precision, and purposeful design.
            </p>
            <p className="text-xs text-muted">
              <span className="font-semibold text-ink">Markets: </span>
              {BRAND.markets.join(" · ")}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-ink">Explore</h3>
            <ul className="space-y-2 text-xs text-muted">
              {BRAND.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-ink">Services</h3>
            <ul className="space-y-2 text-xs text-muted">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="transition-colors hover:text-ink"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-ink">Contact</h3>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="transition-colors hover:text-ink"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-emerald-brand"
                >
                  WhatsApp Direct
                </a>
              </li>
              <li>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  TikTok {BRAND.tiktokHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            Copyright © <CurrentYear /> <TechifyBrand className="text-ink" />{" "}
            Network. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-ink transition-colors">
              Start a Project
            </Link>
            <Link href="/admin" className="hover:text-ink transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

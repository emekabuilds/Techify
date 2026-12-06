"use client";

import React from "react";
import { motion } from "framer-motion";

interface WordmarkProps {
  variant?: "emerald" | "light" | "dark";
  className?: string;
}

export function TechifyWordmark({
  variant = "emerald",
  className = "",
}: WordmarkProps) {
  const colorClass =
    variant === "light"
      ? "text-white"
      : variant === "dark"
        ? "text-ink"
        : "text-emerald-brand";

  const dotClass =
    variant === "light" ? "text-mint-brand" : "text-emerald-brand";

  return (
    <motion.span
      initial="initial"
      animate="animate"
      whileHover="hover"
      className={`inline-flex items-baseline overflow-visible font-display font-extrabold tracking-[-0.045em] leading-none select-none ${colorClass} ${className}`}
    >
      <motion.span
        variants={{
          initial: { opacity: 0, y: 12 },
          animate: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        techify
      </motion.span>
      <motion.span
        variants={{
          initial: { opacity: 0, y: -22, scale: 0.4 },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 380,
              damping: 14,
              delay: 0.25,
            },
          },
          hover: {
            y: [0, -4, 0],
            transition: { duration: 0.35, ease: "easeOut" },
          },
        }}
        className={`inline-block ${dotClass}`}
      >
        .
      </motion.span>
    </motion.span>
  );
}

interface MonogramProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function TechifyMonogram({
  size = "md",
  className = "",
}: MonogramProps) {
  const sizeClasses = {
    sm: "h-9 w-9 text-lg rounded-lg",
    md: "h-12 w-12 text-2xl rounded-xl",
    lg: "h-20 w-20 text-4xl rounded-2xl",
  }[size];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center bg-emerald-brand font-display font-extrabold tracking-[-0.04em] text-mint-brand select-none ${sizeClasses} ${className}`}
    >
      t.
    </span>
  );
}

/**
 * Inline Techify brand typography matching the logo wordmark exactly:
 * lowercase "techify." in Plus Jakarta Sans ExtraBold with -0.045em tracking.
 */
export function TechifyBrand({
  dot = true,
  className = "",
}: {
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`font-display font-extrabold tracking-[-0.045em] normal-case ${className}`}
    >
      techify{dot ? "." : ""}
    </span>
  );
}

const TECHIFY_WORD_RE = /(\btechify\.?(?![\w@]))/gi;

/**
 * Renders arbitrary copy while styling every standalone "Techify" / "techify."
 * mention in the exact logo wordmark font.
 */
export function BrandText({
  text,
  brandClassName = "",
}: {
  text: string;
  brandClassName?: string;
}) {
  const parts = text.split(TECHIFY_WORD_RE);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, idx) =>
        /^techify\.?$/i.test(part) ? (
          <TechifyBrand key={idx} className={brandClassName} />
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

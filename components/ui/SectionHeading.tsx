import React from "react";
import { PillButton } from "./PillButton";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  ctaLabel,
  ctaHref,
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const eyebrowColor = isDark ? "text-[#F5B041]" : "text-[#E08E26]";
  const titleColor = isDark ? "text-white" : "text-[#0B3B2E]";
  const descColor = isDark ? "text-emerald-100/85" : "text-slate-600";

  if (ctaLabel && ctaHref) {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}
      >
        <div>
          {eyebrow && (
            <span
              className={`text-xs font-bold uppercase tracking-[0.2em] ${eyebrowColor}`}
            >
              {eyebrow}
            </span>
          )}
          <h2
            className={`mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-[1.08] max-w-xl ${titleColor}`}
          >
            {title}
          </h2>
          {description && (
            <p className={`mt-3 text-sm sm:text-base leading-relaxed max-w-xl ${descColor}`}>
              {description}
            </p>
          )}
        </div>
        <PillButton
          href={ctaHref}
          label={ctaLabel}
          size="sm"
          className="self-start md:self-auto"
        />
      </div>
    );
  }

  return (
    <div
      className={`${
        align === "center" ? "text-center max-w-2xl mx-auto" : ""
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-bold uppercase tracking-[0.2em] ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-2 font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight leading-[1.08] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}

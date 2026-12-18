import React from "react";
import type { CtaBannerSectionProps } from "@/types/site";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Motion";

export function CtaBanner({ data }: CtaBannerSectionProps) {
  if (!data) return null;
  const {
    eyebrow,
    title,
    description,
    backgroundImage,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
  } = data;
  return (
    <section className="py-8 lg:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B3B2E] text-white p-8 sm:p-12 lg:p-14 shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{ backgroundImage: `url('${backgroundImage}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07261E]/95 via-[#0B3B2E]/85 to-[#114B3B]/75" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F5B041]">
                  {eyebrow}
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-[1.08]">
                  {title}
                </h2>
                <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <PillButton
                  href={primaryCtaHref}
                  label={primaryCtaLabel}
                  variant="gold"
                />
                {secondaryCtaLabel && secondaryCtaHref && (
                  <PillButton
                    href={secondaryCtaHref}
                    label={secondaryCtaLabel}
                    variant="outline-light"
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import React from "react";
import type { AboutSplitSectionProps } from "@/types/site";
import { MotionScale, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { PillButton } from "@/components/ui/PillButton";

export function AboutSplitSection({ data }: AboutSplitSectionProps) {
  if (!data) return null;
  const {
    eyebrow,
    title,
    description,
    highlights,
    ctaLabel,
    ctaHref,
    image,
    imageAlt,
  } = data;
  return (
    <section className="py-12 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="left" className="lg:col-span-5 space-y-5">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <Checklist items={highlights} className="pt-1" />
          {ctaLabel && ctaHref && (
            <div className="pt-2">
              <PillButton href={ctaHref} label={ctaLabel} />
            </div>
          )}
        </Reveal>

        <MotionScale delay={120} className="lg:col-span-7">
          <div className="group relative overflow-hidden rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl shadow-xl border border-emerald-950/10 aspect-[16/10]">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </MotionScale>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import type { HeroSectionProps } from "@/types/site";
import { LeafIcon, SproutIcon, TractorIcon } from "@/components/ui/Icons";

function HeroPillIcon({ name }: { name: string }) {
  switch (name) {
    case "sprout":
      return <SproutIcon className="w-5 h-5" />;
    case "tractor":
      return <TractorIcon className="w-5 h-5" />;
    default:
      return <LeafIcon className="w-5 h-5" />;
  }
}

export function HeroSection({ data }: HeroSectionProps) {
  if (!data) return null;
  const {
    eyebrow,
    titleLine1,
    titleLine2,
    titleLine3,
    description,
    backgroundImage,
    pills,
  } = data;
  return (
    <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-[#07261E] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center animate-fade-in"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061D17]/92 via-[#0B3B2E]/70 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 w-full">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F5B041] mb-4 animate-fade-up">
            <SproutIcon className="w-4 h-4 animate-float-slow" />
            {eyebrow}
          </span>

          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] uppercase leading-[1.02] tracking-tight animate-fade-up delay-100">
            {titleLine1} <br />
            <span className="text-white">{titleLine2}</span> <br />
            <span className="text-[#F5B041]">{titleLine3}</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-xl animate-fade-up delay-200">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
            {pills.map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-[#E08E26]/20 text-[#F5B041] flex items-center justify-center">
                  <HeroPillIcon name={pill.icon} />
                </span>
                <span>{pill.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

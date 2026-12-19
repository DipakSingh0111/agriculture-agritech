import React from "react";
import type { HeroSectionProps } from "@/types/site";

export function HeroSection({ data }: HeroSectionProps) {
  if (!data) return null;
  const { titleLine1, titleLine2, titleLine3, backgroundImage } = data;

  return (
    <section className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[560px] flex items-center justify-center bg-[#07261E] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center animate-fade-in"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061D17]/90 via-[#0B3B2E]/65 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full text-left">
        <div className="max-w-2xl">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-tight animate-fade-up">
            {titleLine1} <br />
            <span className="text-white">{titleLine2}</span> <br />
            <span className="text-[#F5B041]">{titleLine3}</span>
          </h1>
          <div className="mt-6 w-20 h-1 rounded-full bg-[#F5B041]" />
        </div>
      </div>
    </section>
  );
}

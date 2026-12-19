import React from "react";
import Link from "next/link";
import type { AboutSplitSectionProps } from "@/types/site";
import { MotionScale, Reveal } from "@/components/ui/Motion";
import {
  LuArrowRight,
  LuDroplets,
  LuLeaf,
  LuSprout,
  LuTractor,
} from "react-icons/lu";

const PILLAR_ICONS = [LuSprout, LuDroplets, LuTractor, LuLeaf];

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
    <section className="grid grid-cols-1 md:grid-cols-[55%_45%] lg:grid-cols-[52%_48%] w-full min-h-[480px] bg-[#F7F9F5] overflow-hidden relative">
      {/* LEFT CONTENT (aligned with max-w-7xl container) */}
      <Reveal
        direction="left"
        className="px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-[40px] py-[28px] sm:py-[32px] md:py-[36px] lg:py-[48px] relative z-[2]"
      >
        <div className="inline-flex items-center gap-2.5 bg-[#0B3B2E] text-white px-[20px] py-[8px] rounded-[30px] text-[15px] font-semibold">
          <LuLeaf className="w-4 h-4 text-[#E08E26]" />
          <span>{eyebrow}</span>
        </div>

        <h2 className="text-[34px] sm:text-[42px] md:text-[clamp(36px,4.5vw,56px)] text-[#0B3B2E] font-extrabold mt-[18px] mb-[10px] leading-[1.1]">
          {title}
        </h2>

        <div className="w-2/3 h-[4px] bg-[#E08E26] mt-[14px] mb-[18px] rounded-[10px]" />

        <p className="text-slate-600 text-sm md:text-[16px] leading-[1.65] max-w-[540px] mb-[22px]">
          {description}
        </p>

        {/* FEATURES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[8px] gap-y-[18px] lg:gap-[12px] mt-[18px] mb-[26px] max-w-[600px]">
          {highlights.slice(0, 4).map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div key={item} className="text-center text-[#0B3B2E] group">
                <div className="w-[62px] h-[62px] lg:w-[74px] lg:h-[74px] rounded-full bg-white border border-[#0B3B2E]/10 shadow-sm flex items-center justify-center mx-auto mb-[10px] transition-all duration-300 group-hover:bg-[#0B3B2E] group-hover:-translate-y-[4px]">
                  <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors duration-300" />
                </div>
                <span className="block text-[13px] lg:text-[14px] font-semibold leading-snug">
                  {item}
                </span>
              </div>
            );
          })}
        </div>

        {/* BUTTON */}
        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-[12px] bg-[#0B3B2E] hover:bg-[#E08E26] text-white px-[18px] py-[11px] sm:px-[22px] sm:py-[13px] rounded-[35px] text-[13px] sm:text-[15px] font-semibold transition-all duration-300 hover:-translate-y-[3px]"
          >
            <span>{ctaLabel}</span>
            <LuArrowRight className="w-4 h-4" />
          </Link>
        )}
      </Reveal>

      {/* RIGHT IMAGE (extends to full right edge with curved green SVG wave) */}
      <MotionScale
        delay={100}
        className="relative min-h-[300px] md:min-h-[480px] overflow-hidden mx-4 md:mx-0 rounded-t-[36px] md:rounded-none"
      >
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
        />

        {/* Sweeping Curved SVG Wave Divider (3-color palette) */}
        <svg
          viewBox="0 0 180 500"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 -left-1 h-full w-36 pointer-events-none"
        >
          <path
            d="M0,0 L165,0 C75,110 135,340 15,500 L0,500 Z"
            fill="#F7F9F5"
          />
          <path
            d="M165,0 C75,110 135,340 15,500 L42,500 C158,340 98,110 176,0 Z"
            fill="#E08E26"
          />
          <path
            d="M176,0 C98,110 158,340 42,500 L56,500 C170,340 112,110 180,0 Z"
            fill="#0B3B2E"
          />
        </svg>
      </MotionScale>
    </section>
  );
}

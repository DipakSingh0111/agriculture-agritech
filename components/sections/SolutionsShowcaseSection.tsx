import React from "react";
import type { SolutionsData } from "@/types/site";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { PillButton } from "@/components/ui/PillButton";

export function SolutionsShowcaseSection({ data }: { data?: SolutionsData }) {
  if (!data) return null;
  const { heading, subheading, cardLabel, items } = data;

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E] tracking-tight">
              {heading}
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">{subheading}</p>
        </Reveal>

        <div className="space-y-8">
          {items.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal key={item.slug} delay={idx * 80}>
                <div className="group card-smooth rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-xl p-5 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-md">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#0B3B2E]/90 backdrop-blur-sm text-white border border-white/15">
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 space-y-5 ${
                        isReversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-[#0B3B2E] text-[#F5B041] font-display font-bold text-sm flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#E08E26]">
                          {cardLabel}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E] tracking-tight">
                        {item.title}
                      </h3>

                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.shortDesc}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {item.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-center gap-2.5 text-sm font-medium text-[#0B3B2E] bg-white rounded-xl px-3.5 py-2.5 border border-emerald-950/10"
                          >
                            <CheckCircleIcon className="w-4 h-4 text-[#E08E26] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <PillButton
                          href="/contact"
                          label="Request Consultation"
                          variant="gold"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import type { SustainabilityData } from "@/types/site";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export function SustainabilitySection({ data }: { data?: SustainabilityData }) {
  if (!data) return null;

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
          {data.stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 80}>
              <div className="card-smooth rounded-3xl bg-[#0B3B2E] text-white p-8 h-full">
                <div className="font-display font-bold text-4xl text-[#F5B041]">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-emerald-100/80">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-8 sm:p-12 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E]">
              {data.commitmentsTitle}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.commitments.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <CheckCircleIcon className="w-5 h-5 text-[#E08E26] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

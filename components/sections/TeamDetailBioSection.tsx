import React from "react";
import type { TeamDetailSectionProps } from "@/types/site";
import { MotionHoverCard, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TeamDetailBioSection({ data: member }: TeamDetailSectionProps) {
  if (!member) return null;

  return (
    <section className="py-8 lg:py-12 bg-[#F7F9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {member.impactStats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="rounded-2xl bg-[#0B3B2E] text-white p-6 text-center shadow-md">
                <div className="font-display font-bold text-3xl sm:text-4xl text-[#F5B041]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-emerald-100/85">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal direction="left" className="lg:col-span-5 space-y-4">
            <SectionHeading
              eyebrow="Leadership Focus"
              title={`INSIDE ${member.department.toUpperCase()}`}
            />
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {member.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-4">
            {member.focusAreas.map((area, idx) => (
              <Reveal key={area.title} delay={idx * 80}>
                <MotionHoverCard>
                  <div className="rounded-2xl bg-white border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-lg p-6 flex items-start gap-4 transition-colors">
                    <span className="w-10 h-10 rounded-xl bg-[#0B3B2E] text-[#F5B041] font-display font-bold text-sm flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-lg uppercase text-[#0B3B2E]">
                        {area.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </div>
                </MotionHoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

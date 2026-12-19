import React from "react";
import type { BlogDetailSectionProps } from "@/types/site";
import { SproutIcon } from "@/components/ui/Icons";
import { MotionHoverCard, MotionScale, Reveal } from "@/components/ui/Motion";
import { Checklist } from "@/components/ui/Checklist";

export function BlogDetailContentSection({ data: post }: BlogDetailSectionProps) {
  if (!post) return null;

  return (
    <section className="py-10 lg:py-12 bg-[#F7F9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <Reveal>
            <div className="rounded-3xl bg-[#0B3B2E] text-white p-6 sm:p-8 flex items-start gap-4 border-l-4 border-[#E08E26] shadow-lg">
              <span className="w-11 h-11 rounded-xl bg-[#E08E26] text-white flex items-center justify-center shrink-0 mt-0.5">
                <SproutIcon className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#F5B041]">
                  Agronomist Field Tip
                </div>
                <p className="mt-1.5 text-sm sm:text-base text-emerald-50 leading-relaxed">
                  {post.fieldTip}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {post.sections.map((sec, idx) => (
              <Reveal key={sec.heading} delay={idx * 90}>
                <MotionHoverCard className="h-full">
                  <div className="rounded-3xl bg-white border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl p-6 sm:p-7 space-y-4 h-full transition-colors">
                    <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                      <span className="w-9 h-9 rounded-xl bg-[#0B3B2E] text-[#F5B041] font-display font-bold text-sm flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display font-bold text-lg uppercase text-[#0B3B2E] leading-snug">
                        {sec.heading}
                      </h3>
                    </div>
                    <Checklist items={sec.points} />
                  </div>
                </MotionHoverCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              <h3 className="font-display font-bold text-xl uppercase text-[#0B3B2E]">
                In-Field Performance &amp; Execution
              </h3>
              {post.content.slice(2).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <Reveal direction="right">
            <div className="rounded-3xl bg-white border border-emerald-950/10 shadow-md p-6 sm:p-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                Quick Summary
              </span>
              <h3 className="font-display font-bold text-xl uppercase text-[#0B3B2E]">
                Key Agronomy Takeaways
              </h3>
              <Checklist items={post.keyTakeaways} />
            </div>
          </Reveal>

          <MotionScale delay={120}>
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-emerald-950/10 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={post.secondaryImage}
                  alt={`${post.title} Field View`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-xs font-semibold uppercase tracking-wider text-center text-[#0B3B2E]">
                Field Trial Implementation
              </div>
            </div>
          </MotionScale>
        </div>
      </div>
    </section>
  );
}

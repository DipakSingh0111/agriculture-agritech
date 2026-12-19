import React from "react";
import type { ServicesDetailSectionProps } from "@/types/site";
import { SproutIcon } from "@/components/ui/Icons";
import { MotionHoverCard, MotionScale, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceDetailWorkflowSection({
  data: service,
}: ServicesDetailSectionProps) {
  if (!service) return null;

  return (
    <>
      <section className="py-8 lg:py-10 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <MotionScale delay={80} className="lg:col-span-5">
            <div className="group relative rounded-3xl overflow-hidden shadow-xl border border-emerald-950/10 aspect-[4/4.2]">
              <img
                src={service.processImage}
                alt={`${service.title} Field Execution`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5B041]">
                  Field Execution
                </span>
                <p className="text-sm font-medium text-emerald-50">
                  Calibrated on-site by certified AgriVanta field engineers &amp; agronomists.
                </p>
              </div>
            </div>
          </MotionScale>

          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="right">
              <SectionHeading
                eyebrow="Step-by-Step Deployment"
                title="FROM DIAGNOSTICS TO FIELD RESULTS"
                description="Every engagement follows a clear, measurable three-step workflow tailored to your soil and crop calendar."
              />
            </Reveal>

            <div className="space-y-4">
              {service.processSteps.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 90}>
                  <MotionHoverCard>
                    <div className="rounded-2xl bg-white border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-lg p-6 flex items-start gap-5 transition-colors">
                      <span className="w-12 h-12 rounded-xl bg-[#0B3B2E] text-[#F5B041] font-display font-bold text-lg flex items-center justify-center shrink-0">
                        {step.step}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-lg uppercase text-[#0B3B2E]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          {step.desc}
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

      <section className="py-8 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Verified Field Outcome"
              title="PROVEN PERFORMANCE ACROSS CROPS"
              description="Our protocols are calibrated across diverse soil types, irrigation setups, and commercial crop rotations."
            />

            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                Ideal For These Crops
              </div>
              <div className="flex flex-wrap gap-2.5">
                {service.crops.map((crop) => (
                  <span
                    key={crop}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EEF4F0] text-[#0B3B2E] text-xs sm:text-sm font-semibold"
                  >
                    <SproutIcon className="w-4 h-4 text-[#E08E26]" />
                    <span>{crop}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F7F9F5] border border-emerald-950/10 p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E08E26]">
                  {service.outcome.farm}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B3B2E] text-white">
                  {service.outcome.metric}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic">
                &ldquo;{service.outcome.quote}&rdquo;
              </p>
            </div>
          </Reveal>

          <MotionScale delay={120} className="lg:col-span-6">
            <div className="group rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src={service.outcome.image}
                alt={service.outcome.farm}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </MotionScale>
        </div>
      </section>
    </>
  );
}

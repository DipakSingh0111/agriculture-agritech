import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "Sustainability & Carbon Impact | AgriVanta",
  description: "Regenerative agriculture metrics, water conservation, and soil carbon sequestration.",
};

export default function SustainabilityPage() {
  const SUSTAINABILITY_CONTENT = sectionsData.Sustainability?.variants?.AgriVantaSustainability1;
  if (!SUSTAINABILITY_CONTENT) return null;
  return (
    <div>
      <PageHero
        title={SUSTAINABILITY_CONTENT.pageTitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Sustainability" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
            {SUSTAINABILITY_CONTENT.stats.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 80}>
                <div className="card-smooth rounded-3xl bg-[#0B3B2E] text-white p-8 h-full">
                  <div className="font-display font-bold text-4xl text-[#F5B041]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-emerald-100/85">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-8 lg:p-12 space-y-5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E]">
              {SUSTAINABILITY_CONTENT.commitmentsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {SUSTAINABILITY_CONTENT.commitments.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircleIcon className="w-5 h-5 text-[#E08E26] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

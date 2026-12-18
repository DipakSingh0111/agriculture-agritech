import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { GlobeIcon, SproutIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";

export const metadata = {
  title: "Mission & Vision | AgriVanta",
  description:
    "Explore AgriVanta's Mission and Vision for regenerative agriculture, water conservation, and farmer profitability.",
};

export default function MissionVisionPage() {
  const ABOUT_CONTENT = sectionsData.AboutUs?.variants?.AgriVantaAboutUs1?.page;
  if (!ABOUT_CONTENT) return null;
  const { visionMissionHeader, vision, mission } = ABOUT_CONTENT;

  const pillars = [
    {
      data: vision,
      icon: <GlobeIcon className="w-6 h-6" />,
      badgeClass: "bg-[#E08E26] text-white",
      accent: "emerald" as const,
      reversed: false,
    },
    {
      data: mission,
      icon: <SproutIcon className="w-6 h-6" />,
      badgeClass: "bg-[#0B3B2E] text-[#F5B041]",
      accent: "gold" as const,
      reversed: true,
    },
  ];

  return (
    <div>
      <PageHero
        title="MISSION & VISION"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Mission & Vision" },
        ]}
      />

      {/* EDITORIAL VISION & MISSION SHOWCASE */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={visionMissionHeader.eyebrow}
              title={visionMissionHeader.title}
              description={visionMissionHeader.description}
              align="center"
            />
          </Reveal>

          <div className="space-y-8">
            {pillars.map(({ data, icon, badgeClass, accent, reversed }, idx) => (
              <Reveal key={data.title} delay={idx * 80}>
                <div className="group card-smooth rounded-[28px] bg-[#F7F9F5] border border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-xl p-6 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-5 ${
                        reversed ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md">
                        <img
                          src={data.image}
                          alt={data.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/75 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 flex items-center gap-3">
                          <span
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-md ${badgeClass}`}
                          >
                            {icon}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-widest text-white">
                            {data.eyebrow}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 space-y-5 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                          {data.eyebrow}
                        </span>
                        <h2 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E]">
                          {data.title}
                        </h2>
                      </div>
                      <p className="text-base text-slate-600 leading-relaxed">
                        {data.description}
                      </p>
                      <Checklist
                        items={data.points}
                        accent={accent}
                        className="pt-2 border-t border-slate-200/80"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

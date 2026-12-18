import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ABOUT_CONTENT } from "@/lib/site-data";
import { GlobeIcon, SproutIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export const metadata = {
  title: "About Us | AgriVanta",
  description:
    "20+ years of agronomy R&D empowering 10,000+ progressive farms worldwide. Discover our Vision, Mission, and Why Growers Choose AgriVanta.",
};

export default function AboutPage() {
  const { pageTitle, whoWeAre, visionMissionHeader, vision, mission, whyChooseUs } =
    ABOUT_CONTENT;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* 1. WHO WE ARE */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow={whoWeAre.eyebrow}
              title={whoWeAre.title}
              description={whoWeAre.description}
            />
            <Checklist items={whoWeAre.highlights} />
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <div className="group rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src={whoWeAre.image}
                alt={whoWeAre.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. OUR VISION & OUR MISSION */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-9">
            <SectionHeading
              eyebrow={visionMissionHeader.eyebrow}
              title={visionMissionHeader.title}
              description={visionMissionHeader.description}
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { data: vision, icon: <GlobeIcon className="w-5 h-5" />, badgeClass: "bg-[#E08E26] text-white", accent: "emerald" as const, delay: 0 },
              { data: mission, icon: <SproutIcon className="w-5 h-5" />, badgeClass: "bg-[#0B3B2E] border border-white/20 text-[#F5B041]", accent: "gold" as const, delay: 120 },
            ].map(({ data, icon, badgeClass, accent, delay }) => (
              <Reveal key={data.title} delay={delay}>
                <div className="group card-smooth bg-white rounded-3xl overflow-hidden border border-emerald-950/10 shadow-sm hover:shadow-xl h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={data.image}
                      alt={data.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/90 via-[#0B3B2E]/30 to-transparent" />
                    <div className="absolute bottom-5 left-6 flex items-center gap-3">
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-md ${badgeClass}`}
                      >
                        {icon}
                      </span>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5B041]">
                          {data.eyebrow}
                        </span>
                        <h3 className="font-display font-bold text-2xl uppercase text-white leading-none">
                          {data.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 space-y-4 flex-1">
                    <p className="text-slate-700 leading-relaxed text-base">
                      {data.description}
                    </p>
                    <Checklist
                      items={data.points}
                      accent={accent}
                      className="pt-2 border-t border-slate-100"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <WhyChooseUsSection
        eyebrow={whyChooseUs.eyebrow}
        title={whyChooseUs.title}
        description={whyChooseUs.description}
        image={whyChooseUs.image}
        imageAlt={whyChooseUs.imageAlt}
        items={whyChooseUs.items}
        theme="light"
      />
    </div>
  );
}

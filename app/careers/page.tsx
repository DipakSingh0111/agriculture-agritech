import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { MotionScale, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { CareersBoard } from "@/components/sections/CareersBoard";

export const metadata = {
  title: "Careers | AgriVanta",
  description:
    "Join our team of agronomists, robotics engineers, and AI researchers building the future of precision agriculture.",
};

export default function CareersPage() {
  const careers = sectionsData.Careers?.variants?.AgriVantaCareers1;
  if (!careers) return null;
  const {
    pageTitle,
    eyebrow,
    introTitle,
    introDescription,
    introImage,
    perks,
    heading,
    subheading,
    applyLabel,
    roles,
  } = careers;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      {/* 1. LIFE AT AGRIVANTA SPLIT */}
      <section className="py-10 lg:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow={eyebrow}
              title={introTitle}
              description={introDescription}
            />
            <Checklist items={perks} />
          </Reveal>

          <MotionScale delay={100} className="lg:col-span-6">
            <div className="group rounded-3xl overflow-hidden shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src={introImage}
                alt="AgriVanta Field Team"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </MotionScale>
        </div>
      </section>

      {/* 2. INTERACTIVE OPEN POSITIONS */}
      <section className="py-10 lg:py-12 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="We Are Hiring"
              title={heading}
              description={subheading}
            />
          </Reveal>

          <CareersBoard roles={roles} applyLabel={applyLabel} />
        </div>
      </section>
    </div>
  );
}

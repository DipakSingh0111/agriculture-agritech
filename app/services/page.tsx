import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import {
  HOME_CONTENT,
  SERVICES_DATA,
  SERVICES_PAGE_CONTENT,
} from "@/lib/site-data";
import {
  ArrowRightIcon,
  CalendarIcon,
  CpuIcon,
  DropletIcon,
  LayersIcon,
  LeafIcon,
  TractorIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Services | AgriVanta",
  description:
    "Explore our six specialized agriculture and AgriTech services from nutrient management to precision farming.",
};

function ServiceIcon({ name }: { name: string }) {
  switch (name) {
    case "leaf":
      return <LeafIcon className="w-7 h-7" />;
    case "calendar":
      return <CalendarIcon className="w-7 h-7" />;
    case "tractor":
      return <TractorIcon className="w-7 h-7" />;
    case "droplet":
      return <DropletIcon className="w-7 h-7" />;
    case "layers":
      return <LayersIcon className="w-7 h-7" />;
    default:
      return <CpuIcon className="w-7 h-7" />;
  }
}

export default function ServicesPage() {
  const { pageTitle, eyebrow, heading, subheading, cardCtaLabel, process } =
    SERVICES_PAGE_CONTENT;
  const { ctaBanner } = HOME_CONTENT;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* 1. SERVICES GRID WITH DELIVERABLES */}
      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              description={subheading}
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 70}>
                <div className="group card-smooth bg-white rounded-3xl p-7 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#0B3B2E] group-hover:bg-[#E08E26] text-white flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 shadow-sm">
                        <ServiceIcon name={service.icon} />
                      </div>
                      <span className="font-display font-extrabold text-2xl text-[#0B3B2E]/15 group-hover:text-[#E08E26]/40 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-xl uppercase text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.details}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <Checklist items={service.deliverables} />
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors"
                    >
                      <span>{cardCtaLabel}</span>
                      <span className="w-8 h-8 rounded-full bg-[#EEF4F0] group-hover:bg-[#E08E26] group-hover:text-white flex items-center justify-center transition-all duration-300">
                        <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HOW WE DELIVER — 4-STEP PROCESS */}
      <section className="py-12 lg:py-16 bg-[#114B3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={process.eyebrow}
              title={process.title}
              description={process.description}
              theme="dark"
              className="max-w-2xl"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.steps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80}>
                <div className="card-smooth rounded-2xl bg-white/10 border border-white/15 hover:border-[#E08E26] hover:bg-white/15 p-6 h-full">
                  <span className="inline-block font-display font-bold text-3xl text-[#F5B041]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display font-bold text-lg uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-emerald-100/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CTA BANNER */}
      <CtaBanner
        eyebrow={ctaBanner.eyebrow}
        title={ctaBanner.title}
        description={ctaBanner.description}
        backgroundImage={ctaBanner.backgroundImage}
        primaryCtaLabel={ctaBanner.primaryCtaLabel}
        primaryCtaHref={ctaBanner.primaryCtaHref}
      />
    </div>
  );
}

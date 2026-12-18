import React from "react";
import Link from "next/link";
import type { ServicesSectionProps } from "@/types/site";
import {
  CalendarIcon,
  CpuIcon,
  DropletIcon,
  LayersIcon,
  LeafIcon,
  TractorIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillButton } from "@/components/ui/PillButton";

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

export function ServicesSection({ data }: ServicesSectionProps) {
  if (!data) return null;
  const { eyebrow, title, description, ctaLabel, ctaHref, services } = data;
  return (
    <section className="py-12 lg:py-14 bg-[#F7F9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal direction="left" className="lg:col-span-4 space-y-5">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            <div className="pt-2">
              <PillButton href={ctaHref} label={ctaLabel} />
            </div>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 70}>
                <Link
                  href={service.href}
                  className="group card-smooth bg-white rounded-2xl p-6 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex items-start gap-4 h-full"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-[#0B3B2E] group-hover:bg-[#E08E26] text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base uppercase tracking-wide text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

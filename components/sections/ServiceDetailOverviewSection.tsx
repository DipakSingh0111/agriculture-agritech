import React from "react";
import type { ServicesDetailSectionProps } from "@/types/site";
import {
  CalendarIcon,
  CpuIcon,
  DropletIcon,
  LayersIcon,
  LeafIcon,
  TractorIcon,
} from "@/components/ui/Icons";
import { MotionScale, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { PillButton } from "@/components/ui/PillButton";

function ServiceIcon({
  name,
  className = "w-7 h-7",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "leaf":
      return <LeafIcon className={className} />;
    case "calendar":
      return <CalendarIcon className={className} />;
    case "tractor":
      return <TractorIcon className={className} />;
    case "droplet":
      return <DropletIcon className={className} />;
    case "layers":
      return <LayersIcon className={className} />;
    default:
      return <CpuIcon className={className} />;
  }
}

export function ServiceDetailOverviewSection({
  data: service,
}: ServicesDetailSectionProps) {
  if (!service) return null;

  return (
    <section className="py-10 lg:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="left" className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-[#0B3B2E] text-[#F5B041] flex items-center justify-center shadow-md">
              <ServiceIcon name={service.icon} className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#EEF4F0] text-[#0B3B2E]">
              {service.badge}
            </span>
          </div>

          <SectionHeading
            eyebrow="Service Overview"
            title={`HOW ${service.title} WORKS`}
            description={service.details}
          />

          <div className="rounded-2xl bg-[#F7F9F5] border border-emerald-950/10 p-6 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#0B3B2E]">
              Key Deliverables Included
            </h3>
            <Checklist items={service.deliverables} />
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <PillButton
              href="/contact"
              label="Book This Service"
              variant="gold"
            />
            <PillButton
              href="/services"
              label="All Services"
              variant="outline-dark"
            />
          </div>
        </Reveal>

        <MotionScale delay={120} className="lg:col-span-6">
          <div className="group relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10 aspect-[4/3]">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </MotionScale>
      </div>
    </section>
  );
}

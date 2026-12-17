import React from "react";
import { PageHero } from "@/components/PageHero";
import { CheckCircleIcon } from "@/components/Icons";

export const metadata = {
  title: "Sustainability & Carbon Impact | TerraPulse AgriTech",
  description: "Regenerative agriculture metrics, water conservation, and soil carbon sequestration.",
};

export default function SustainabilityPage() {
  return (
    <div>
      <PageHero
        title="SUSTAINABILITY"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Sustainability" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
            {[
              { value: "1.8B+ L", label: "Irrigation Water Conserved Annually" },
              { value: "142k Tons", label: "CO₂e Sequestered in Living Soils" },
              { value: "-38%", label: "Synthetic Nitrogen Runoff Reduction" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl bg-[#0B3B2E] text-white p-8">
                <div className="font-display font-bold text-4xl text-[#F5B041]">{stat.value}</div>
                <div className="mt-2 text-sm text-emerald-100/85">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-8 lg:p-12 space-y-5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E]">
              Our 2030 Regenerative Commitments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {[
                "100% pollinator-safe biological crop protection formulas",
                "Solar-powered LoRaWAN sensor nodes with zero grid draw",
                "Verified MRV (Measurement, Reporting & Verification) for carbon credits",
                "Open agronomy training for smallholder farming cooperatives",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircleIcon className="w-5 h-5 text-[#E08E26] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

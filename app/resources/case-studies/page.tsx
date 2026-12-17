import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = {
  title: "Farmer Case Studies | TerraPulse AgriTech",
  description: "Verified yield increases and water savings from farms using TerraPulse.",
};

const CASES = [
  {
    farm: "Greenridge Valley Farms",
    location: "Iowa, USA • 1,400 Acres",
    crop: "Corn & Soybean Rotation",
    metric: "+29% Net Yield",
    summary: "Deployed TerraProbe X4 soil nodes and variable-rate nitrogen prescriptions, cutting synthetic urea by 36% while achieving record bushel counts.",
    image: "/images/abundant-harvest.jpg",
  },
  {
    farm: "Suncrest Orchards",
    location: "Central Valley, CA • 620 Acres",
    crop: "Almonds & Citrus",
    metric: "42% Water Saved",
    summary: "Automated subsurface drip irrigation triggered by root-zone tension sensors eliminated midday evaporation losses.",
    image: "/images/smart-irrigation.jpg",
  },
  {
    farm: "Veridian Agro Co-op",
    location: "Punjab, India • 2,800 Acres",
    crop: "Wheat & Basmati Rice",
    metric: "85% Less Blight Loss",
    summary: "AeroPulse V8 multispectral drone scouting detected early fungal stress 6 days before visual symptoms appeared.",
    image: "/images/agri-drone.jpg",
  },
];

export default function CaseStudiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Proven Outcomes"
        title="FARMER CASE STUDIES"
        description="Real-world agronomic results from commercial farms and grower cooperatives using TerraPulse."
        image="/images/abundant-harvest.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Case Studies" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {CASES.map((c) => (
            <div
              key={c.farm}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 overflow-hidden p-6 lg:p-8"
            >
              <div className="lg:col-span-5 h-64 rounded-2xl overflow-hidden">
                <img src={c.image} alt={c.farm} className="w-full h-full object-cover" />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B3B2E] text-white">
                    {c.metric}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{c.location}</span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B3B2E]">
                  {c.farm} — {c.crop}
                </h2>
                <p className="text-slate-600 leading-relaxed">{c.summary}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E08E26] hover:text-[#0B3B2E]"
                >
                  Request Similar Deployment <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

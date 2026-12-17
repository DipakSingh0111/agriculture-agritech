import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = {
  title: "Careers | TerraPulse AgriTech",
  description: "Join our team of agronomists, robotics engineers, and AI researchers.",
};

const ROLES = [
  { title: "Senior Field Agronomist", dept: "Agronomy", location: "Des Moines, IA / Hybrid" },
  { title: "Embedded IoT Firmware Engineer (LoRaWAN)", dept: "Hardware", location: "Remote" },
  { title: "Computer Vision Engineer — Crop Disease AI", dept: "AI & Robotics", location: "San Francisco / Remote" },
  { title: "Autonomous Drone Flight Operations Lead", dept: "Field Robotics", location: "Fresno, CA" },
];

export default function CareersPage() {
  return (
    <div>
      <PageHero
        title="CAREERS"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display font-bold text-3xl uppercase text-[#0B3B2E] mb-8">
            Open Positions
          </h2>
          {ROLES.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl border border-emerald-950/10 bg-[#F7F9F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#E08E26] transition-colors"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E08E26]">
                  {role.dept} • {role.location}
                </span>
                <h3 className="mt-1 font-display font-bold text-xl text-[#0B3B2E]">
                  {role.title}
                </h3>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#0B3B2E] hover:bg-[#114B3B] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full self-start sm:self-auto"
              >
                Apply Now <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

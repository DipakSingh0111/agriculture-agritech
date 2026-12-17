"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowRightIcon } from "@/components/Icons";

export default function ResourcesPage() {
  const [acres, setAcres] = useState(250);
  const estimatedWaterSaved = Math.round(acres * 14500);
  const estimatedInputSavings = Math.round(acres * 48);

  return (
    <div>
      <PageHero
        title="RESOURCES HUB"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
              Interactive Estimator
            </span>
            <h2 className="font-display font-bold text-3xl uppercase text-[#0B3B2E]">
              ESTIMATE YOUR SEASONAL SAVINGS
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Adjust your cultivated acreage below to see projected annual water conservation and fertilizer input cost savings using TerraPulse telemetry.
            </p>
            <div className="pt-2">
              <label className="block text-sm font-semibold text-[#0B3B2E] mb-2">
                Farm Size: <span className="text-[#E08E26]">{acres} Acres</span>
              </label>
              <input
                type="range"
                min={25}
                max={2000}
                step={25}
                value={acres}
                onChange={(e) => setAcres(Number(e.target.value))}
                className="w-full accent-[#0B3B2E]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#0B3B2E] text-white p-7">
              <div className="text-xs uppercase tracking-wider text-[#F5B041] font-semibold">
                Projected Water Saved
              </div>
              <div className="mt-2 font-display font-bold text-3xl sm:text-4xl">
                {estimatedWaterSaved.toLocaleString()} L
              </div>
              <div className="mt-1 text-xs text-emerald-100/75">Per growing season</div>
            </div>
            <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-7">
              <div className="text-xs uppercase tracking-wider text-[#E08E26] font-semibold">
                Estimated Input Savings
              </div>
              <div className="mt-2 font-display font-bold text-3xl sm:text-4xl text-[#0B3B2E]">
                \${estimatedInputSavings.toLocaleString()}
              </div>
              <div className="mt-1 text-xs text-slate-500">Fertilizer &amp; spray optimization</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Farmer Case Studies", href: "/resources/case-studies", desc: "Real yield and ROI outcomes across corn, soy, and horticulture." },
            { title: "Sustainability & Carbon", href: "/resources/sustainability", desc: "How regenerative practices sequester soil carbon and cut runoff." },
            { title: "News & Insights", href: "/insights", desc: "Weekly agronomy briefs and field trial publications." },
            { title: "Frequently Asked Questions", href: "/resources/faq", desc: "Answers on installation, connectivity, and support." },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="bg-white rounded-2xl p-6 border border-emerald-950/10 hover:border-[#E08E26] transition-all flex flex-col justify-between group"
            >
              <div>
                <h3 className="font-display font-bold text-lg uppercase text-[#0B3B2E] group-hover:text-[#E08E26]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{card.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#0B3B2E]">
                Explore <ArrowRightIcon className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

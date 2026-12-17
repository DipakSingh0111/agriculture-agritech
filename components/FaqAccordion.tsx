"use client";

import React, { useState } from "react";
import { ChevronDownIcon } from "./Icons";

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Do TerraProbe X4 soil sensors require Wi-Fi in remote fields?",
    a: "No. TerraProbe X4 uses long-range LoRaWAN telemetry (up to 10 km line-of-sight) to a single solar gateway, making it ideal for remote acreage with weak cellular coverage.",
  },
  {
    q: "How quickly can I see ROI after adopting TerraPulse solutions?",
    a: "Most growers recover hardware and input costs within 1 growing season through 30–40% savings on water, fuel, and synthetic fertilizers, alongside higher-grade harvests.",
  },
  {
    q: "Are MicroBloom bio-fertilizers compatible with drip irrigation?",
    a: "Yes. MicroBloom is micronized for 100% solubility and passes cleanly through standard drip emitters and boom sprayers without clogging.",
  },
  {
    q: "Does TerraPulse provide on-site agronomy onboarding?",
    a: "Every farm package includes regional agronomist onboarding, soil baseline mapping, and 24/7 Farm OS support.",
  },
];

export function FaqAccordion({ items = HOME_FAQS }: { items?: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border bg-white overflow-hidden transition-all duration-300 ${
              isOpen
                ? "border-[#E08E26] shadow-md"
                : "border-emerald-950/10 hover:border-[#E08E26]/60"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-[#0B3B2E] transition-colors"
            >
              <span>{item.q}</span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? "bg-[#E08E26] text-white rotate-180"
                    : "bg-[#EEF4F0] text-[#0B3B2E]"
                }`}
              >
                <ChevronDownIcon className="w-4 h-4" />
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

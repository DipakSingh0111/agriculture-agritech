"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQS_DATA } from "@/lib/site-data";
import { ChevronDownIcon } from "@/components/ui/Icons";

export interface FaqItem {
  category?: string;
  q: string;
  a: string;
}

export function FaqAccordion({
  items = FAQS_DATA,
  showCategories = false,
}: {
  items?: FaqItem[];
  showCategories?: boolean;
}) {
  const categories = [
    "All",
    ...Array.from(
      new Set(items.map((i) => i.category).filter(Boolean) as string[])
    ),
  ];
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered =
    showCategories && activeCategory !== "All"
      ? items.filter((i) => i.category === activeCategory)
      : items;

  return (
    <div className="space-y-5">
      {showCategories && categories.length > 1 && (
        <div className="flex flex-wrap gap-2 pb-1">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIdx(0);
                }}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "bg-[#0B3B2E] text-white shadow-sm"
                    : "bg-white border border-emerald-950/15 text-[#0B3B2E] hover:border-[#E08E26]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3.5">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-2xl border bg-white overflow-hidden transition-colors duration-300 ${
                isOpen
                  ? "border-[#E08E26] shadow-lg ring-1 ring-[#E08E26]/20"
                  : "border-emerald-950/10 hover:border-[#E08E26]/60 hover:shadow-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="cursor-pointer w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-[#0B3B2E] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#E08E26] text-white"
                        : "bg-[#EEF4F0] text-[#0B3B2E]"
                    }`}
                  >
                    {num}
                  </span>
                  <span className="leading-snug">{item.q}</span>
                </div>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "bg-[#0B3B2E] text-white"
                      : "bg-[#EEF4F0] text-[#0B3B2E]"
                  }`}
                >
                  <ChevronDownIcon className="w-4 h-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 sm:pl-[4.25rem]">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

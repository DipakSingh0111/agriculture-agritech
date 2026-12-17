import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SOLUTIONS_DATA } from "@/lib/site-data";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import { Reveal } from "@/components/Motion";

export const metadata = {
  title: "Solutions | AgriVanta",
  description:
    "Explore complete agro solutions: Quality Seeds, Crop Protection, Agri Innovation, and Agriculture Consultancy.",
};

export default function SolutionsPage() {
  return (
    <div>
      <PageHero
        title="AGRO SOLUTIONS"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E] tracking-tight">
                END-TO-END FARMING SOLUTIONS
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Science-backed genetics, biological protection, autonomous field tech, and hands-on agronomy advisory tailored for modern growers.
            </p>
          </Reveal>

          <div className="space-y-8">
            {SOLUTIONS_DATA.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <Reveal key={item.slug} delay={idx * 70}>
                  <div className="group card-smooth rounded-[28px] bg-[#F7F9F5] border border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-xl overflow-hidden p-5 sm:p-7 lg:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                      {/* Image Column */}
                      <div
                        className={`lg:col-span-5 ${
                          isReversed ? "lg:order-2" : ""
                        }`}
                      >
                        <div className="relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-md">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/80 via-transparent to-transparent" />
                          <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#0B3B2E]/90 backdrop-blur-sm text-white border border-white/15">
                            {item.badge}
                          </span>

                          {/* Floating Metrics Bar */}
                          <div className="absolute bottom-3.5 inset-x-3.5 grid grid-cols-3 gap-2 bg-[#0B3B2E]/85 backdrop-blur-md border border-white/15 rounded-xl p-3 text-white">
                            {item.metrics.map((m) => (
                              <div key={m.label} className="text-center">
                                <div className="font-display font-bold text-sm sm:text-base text-[#F5B041]">
                                  {m.value}
                                </div>
                                <div className="text-[10px] text-emerald-100/80 truncate">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Content Column */}
                      <div
                        className={`lg:col-span-7 space-y-5 ${
                          isReversed ? "lg:order-1" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-extrabold text-3xl text-[#0B3B2E]/15">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#E08E26]">
                            AgriVanta Solution
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                            {item.shortDesc}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {item.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-center gap-2.5 rounded-xl bg-white border border-emerald-950/10 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700"
                            >
                              <CheckCircleIcon className="w-4 h-4 text-[#E08E26] shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-2.5 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-5 pr-2 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                          >
                            <span>Explore {item.title}</span>
                            <span className="w-7 h-7 rounded-full bg-[#E08E26] flex items-center justify-center">
                              <ArrowRightIcon className="w-3.5 h-3.5" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

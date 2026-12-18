import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "Products Catalog | TerraPulse AgriTech",
  description: "Shop IoT soil sensors, autonomous agricultural drones, and OMRI-listed biological inputs.",
};

export default function ProductsPage() {
  const PRODUCTS_DATA = sectionsData.Products?.variants?.AgriVantaProducts1?.items ?? [];
  return (
    <div>
      <PageHero
        title="AGRI PRODUCTS"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS_DATA.map((p, idx) => (
            <Reveal key={p.slug} delay={idx * 80}>
              <Link
                href={p.href}
                className="group card-smooth rounded-3xl overflow-hidden border border-emerald-950/10 bg-[#F7F9F5] hover:border-[#E08E26] hover:bg-white hover:shadow-xl transition-all flex flex-col h-full"
              >
              <div className="h-60 overflow-hidden relative">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B3B2E] text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                    {p.name}
                  </h2>
                  <div className="mt-1 font-display font-bold text-lg text-[#E08E26]">
                    {p.price}
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.summary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold uppercase text-[#0B3B2E]">
                  <span>View Specs</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </div>
              </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SERVICES_DATA } from "@/lib/site-data";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = {
  title: "Services | TerraPulse AgriTech",
  description: "Explore our six specialized agriculture and AgriTech services from nutrient management to precision farming.",
};

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        title="OUR SERVICES"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="py-16 lg:py-24 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group bg-white rounded-3xl p-8 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E08E26]">
                  0{idx + 1} / Service
                </span>
                <h2 className="mt-2 font-display font-bold text-xl uppercase text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {service.details}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                <span>View Service Details</span>
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

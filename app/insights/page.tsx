import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "News & Insights | TerraPulse AgriTech",
  description: "Agronomy research, precision agriculture field notes, and industry updates.",
};

export default function InsightsPage() {
  const INSIGHTS_DATA = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  return (
    <div>
      <PageHero
        title="NEWS & INSIGHTS"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS_DATA.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 70}>
              <Link href={post.href} className="group card-smooth flex flex-col h-full">
              <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100 border border-slate-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E08E26]">
                <span>{post.date}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{post.category}</span>
              </div>
              <h2 className="mt-2 font-display font-bold text-xl uppercase text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                Read More <ArrowRightIcon className="w-3.5 h-3.5" />
              </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

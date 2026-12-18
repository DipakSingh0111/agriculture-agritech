import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CAREERS_CONTENT } from "@/lib/site-data";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "Careers | AgriVanta",
  description: "Join our team of agronomists, robotics engineers, and AI researchers.",
};

export default function CareersPage() {
  return (
    <div>
      <PageHero
        title={CAREERS_CONTENT.pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Reveal>
            <h2 className="font-display font-bold text-3xl uppercase text-[#0B3B2E] mb-8">
              {CAREERS_CONTENT.heading}
            </h2>
          </Reveal>
          {CAREERS_CONTENT.roles.map((role, idx) => (
            <Reveal key={role.title} delay={idx * 70}>
              <div className="card-smooth rounded-2xl border border-emerald-950/10 bg-[#F7F9F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#E08E26] hover:bg-white hover:shadow-lg transition-all">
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
                  className="inline-flex items-center gap-2 bg-[#0B3B2E] hover:bg-[#114B3B] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full self-start sm:self-auto transition-colors"
                >
                  {CAREERS_CONTENT.applyLabel} <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

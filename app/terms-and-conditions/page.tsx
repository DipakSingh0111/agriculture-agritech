import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "Terms & Policy | AgriVanta",
  description:
    "Terms of service, hardware deployment guidelines, and agronomic advisory policies for AgriVanta.",
};

const TERMS_SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing the AgriVanta website, scheduling an agronomy audit, or using our precision agriculture hardware and software services, you agree to comply with these Terms & Policy guidelines.",
  },
  {
    title: "2. Agronomy & Hardware Services",
    body: "AgriVanta provides IoT soil telemetry, autonomous drone scouting, biological crop inputs, and advisory services. Field outcomes depend on local weather, soil baseline, and adherence to recommended agronomic schedules.",
  },
  {
    title: "3. Intellectual Property",
    body: "All software dashboards, prescription algorithms, brand logos, and technical documentation on this site belong to AgriVanta and may not be reproduced or redistributed without written permission.",
  },
  {
    title: "4. Service Warranty & Support",
    body: "Hardware sensors and drone systems are covered by regional calibration and maintenance support. Our engineering desk responds to field support requests within 24 hours.",
  },
  {
    title: "5. Policy Updates",
    body: "We may update these terms periodically to reflect new capabilities or regulatory standards. Continued use of our services constitutes acceptance of the updated policy.",
  },
];

export default function TermsAndConditionsPage() {
  const brand = sectionsData.Global?.variants?.AgriVantaGlobal1;

  return (
    <div>
      <PageHero
        title="TERMS & POLICY"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Policy" }]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-7 sm:p-10 shadow-sm space-y-8">
              <div className="border-b border-slate-100 pb-5 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                  Last Updated: 2026
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E]">
                  Service Terms &amp; Usage Policy
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Clear terms governing {brand?.name ?? "AgriVanta"} digital platforms,
                  field hardware deployments, and agronomy partnerships.
                </p>
              </div>

              <div className="space-y-6">
                {TERMS_SECTIONS.map((sec, idx) => (
                  <Reveal key={sec.title} delay={idx * 70}>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-lg text-[#0B3B2E]">
                        {sec.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

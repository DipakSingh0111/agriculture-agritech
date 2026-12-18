import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { sectionsData } from "@/types/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "FAQ | AgriVanta",
  description:
    "Frequently asked questions about AgriVanta hardware, biological inputs, connectivity, and agronomy support.",
};

export default function FaqPage() {
  const FAQS_DATA = sectionsData.Faqs?.variants?.AgriVantaFaqs1?.items ?? [];
  return (
    <div>
      <PageHero
        title="FAQ"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "FAQ" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Support Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal direction="left" className="space-y-6">
              <SectionHeading
                eyebrow="Help Center"
                title="FREQUENTLY ASKED QUESTIONS"
                description="Clear answers on our IoT soil probes, autonomous spray drones, bio-fertilizers, and onboarding."
              />

              <div className="rounded-3xl overflow-hidden bg-[#0B3B2E] text-white shadow-xl border border-emerald-950/15">
                <div className="h-44 overflow-hidden">
                  <img
                    src="/images/agriculture-consultancy.jpg"
                    alt="AgriVanta Agronomist Support"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-display font-bold text-xl uppercase">
                    Still Have Questions?
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                    Speak directly with our regional agronomy and field engineering desk for custom farm guidance.
                  </p>
                  <PillButton
                    href="/contact"
                    label="Contact Support"
                    variant="gold"
                    size="sm"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive FAQ Accordion */}
          <Reveal direction="right" delay={100} className="lg:col-span-8">
            <FaqAccordion items={FAQS_DATA} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

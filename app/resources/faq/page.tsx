import React from "react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion, HOME_FAQS } from "@/components/FaqAccordion";

export const metadata = {
  title: "FAQ | TerraPulse AgriTech",
  description: "Frequently asked questions about TerraPulse hardware, biological inputs, connectivity, and agronomy support.",
};

export default function FaqPage() {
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

      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </div>
  );
}

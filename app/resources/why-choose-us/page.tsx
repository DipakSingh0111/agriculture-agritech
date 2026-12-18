import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ABOUT_CONTENT } from "@/lib/site-data";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export const metadata = {
  title: "Why Choose Us | AgriVanta",
  description:
    "Discover why 10,000+ progressive farms choose AgriVanta for lab-verified agronomy, IoT telemetry, and 1-season ROI.",
};

export default function WhyChooseUsPage() {
  const { whyChooseUs } = ABOUT_CONTENT;

  return (
    <div>
      <PageHero
        title="WHY CHOOSE US"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Why Choose Us" },
        ]}
      />

      <WhyChooseUsSection
        eyebrow={whyChooseUs.eyebrow}
        title={whyChooseUs.title}
        description={whyChooseUs.description}
        image={whyChooseUs.image}
        imageAlt={whyChooseUs.imageAlt}
        items={whyChooseUs.items}
        theme="light"
      />
    </div>
  );
}

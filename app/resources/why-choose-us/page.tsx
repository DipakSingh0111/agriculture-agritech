import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export const metadata = {
  title: "Why Choose Us | AgriVanta",
  description:
    "Discover why 10,000+ progressive farms choose AgriVanta for lab-verified agronomy, IoT telemetry, and 1-season ROI.",
};

export default function WhyChooseUsPage() {
  const whyChooseUs = sectionsData.AboutUs?.variants?.AgriVantaAboutUs1?.page?.whyChooseUs;
  if (!whyChooseUs) return null;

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

      <WhyChooseUsSection data={whyChooseUs} theme="light" />
    </div>
  );
}

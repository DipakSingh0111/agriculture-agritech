import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";

export const metadata = {
  title: "Sustainability & Carbon Impact | AgriVanta",
  description:
    "Regenerative agriculture metrics, water conservation, and soil carbon sequestration.",
};

export default function SustainabilityPage() {
  const sustainabilityData =
    sectionsData.Sustainability?.variants?.AgriVantaSustainability1;
  if (!sustainabilityData) return null;

  return (
    <div>
      <PageHero
        title={sustainabilityData.pageTitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Sustainability" },
        ]}
      />
      <SustainabilitySection data={sustainabilityData} />
    </div>
  );
}

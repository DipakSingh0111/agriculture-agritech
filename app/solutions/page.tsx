import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { SolutionsShowcaseSection } from "@/components/sections/SolutionsShowcaseSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Solutions | AgriVanta",
  description:
    "Explore complete agro solutions: Quality Seeds, Crop Protection, Agri Innovation, and Agriculture Consultancy.",
};

export default function SolutionsPage() {
  const solutionsData = sectionsData.Solutions?.variants?.AgriVantaSolutions1;
  if (!solutionsData) return null;

  return (
    <div>
      <PageHero
        title={solutionsData.pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />
      <SolutionsShowcaseSection data={solutionsData} />
      <CtaBanner data={sectionsData.CtaBanner?.variants?.AgriVantaCtaBanner1} />
    </div>
  );
}

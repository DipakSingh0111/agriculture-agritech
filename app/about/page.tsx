import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { AboutSplitSection } from "@/components/sections/AboutSplitSection";

export const metadata = {
  title: "About Us | AgriVanta",
  description:
    "20+ years of agronomy R&D empowering 10,000+ progressive farms worldwide.",
};

export default function AboutPage() {
  const aboutVariant = sectionsData.AboutUs?.variants?.AgriVantaAboutUs1;
  if (!aboutVariant) return null;

  const aboutPage = aboutVariant.page as
    | (typeof aboutVariant.page & { pageTitle?: string })
    | undefined;

  const aboutData = aboutPage?.story ?? aboutVariant;

  return (
    <div>
      <PageHero
        title={aboutPage?.bannerTitle ?? aboutPage?.pageTitle ?? "ABOUT US"}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: aboutPage?.breadcrumbLabel ?? "About Us" },
        ]}
      />

      {/* WHO WE ARE */}
      <div className="py-10 lg:py-14 bg-white">
        <AboutSplitSection
          data={{ ...aboutData, ctaLabel: undefined, ctaHref: undefined }}
        />
      </div>
    </div>
  );
}

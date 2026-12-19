import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact Us | AgriVanta",
  description:
    "Connect with AgriVanta certified agronomists and precision hardware engineers.",
};

export default function ContactPage() {
  const contactData = sectionsData.Contact?.variants?.AgriVantaContact1;
  const brandData = sectionsData.Global?.variants?.AgriVantaGlobal1;
  if (!contactData || !brandData) return null;

  return (
    <div>
      <PageHero
        title={contactData.pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <ContactSection data={contactData} brand={brandData} />
    </div>
  );
}

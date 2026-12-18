import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export const metadata = {
  title: "Gallery | AgriVanta",
  description:
    "Explore our precision agriculture field gallery: drones, smart irrigation, seed trials, and harvests.",
};

export default function GalleryPage() {
  const GALLERY_PAGE_CONTENT = sectionsData.Gallery?.variants?.AgriVantaGallery1;
  if (!GALLERY_PAGE_CONTENT) return null;
  const { pageTitle, eyebrow, heading, items } = GALLERY_PAGE_CONTENT;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Gallery" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={heading} />
          </Reveal>

          <GalleryGrid items={items} />
        </div>
      </section>
    </div>
  );
}

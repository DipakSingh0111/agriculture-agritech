import React from "react";
import { sectionsData } from "@/types/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSplitSection } from "@/components/sections/AboutSplitSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  const sectionData = sectionsData;

  if (!sectionData) return <div>Loading...</div>;

  return (
    <div className="w-full overflow-hidden">
      <HeroSection data={sectionData.HeroBanner?.variants?.AgriVantaHeroBanner1} />
      <AboutSplitSection data={sectionData.AboutUs?.variants?.AgriVantaAboutUs1} />
      <StatsSection data={sectionData.Stats?.variants?.AgriVantaStats1} />
      <WhyChooseUsSection
        data={sectionData.WhyChooseUs?.variants?.AgriVantaWhyChooseUs1}
        theme="dark"
      />
      <ServicesSection data={sectionData.Services?.variants?.AgriVantaServices1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.AgriVantaTestimonials1} />
      <BlogPreviewSection data={sectionData.BlogNews?.variants?.AgriVantaBlogNews1} />
      <CtaBanner data={sectionData.CtaBanner?.variants?.AgriVantaCtaBanner1} />
    </div>
  );
}

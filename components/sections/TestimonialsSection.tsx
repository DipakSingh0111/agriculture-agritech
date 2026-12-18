import React from "react";
import type { TestimonialsSectionProps } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialsSlider } from "./TestimonialsSlider";

export function TestimonialsSection({ data }: TestimonialsSectionProps) {
  if (!data) return null;
  const { eyebrow, title, ctaLabel, ctaHref, items } = data;
  return (
    <section id="testimonials" className="py-12 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            className="mb-8"
          />
        </Reveal>

        <Reveal delay={100}>
          <TestimonialsSlider items={items} />
        </Reveal>
      </div>
    </section>
  );
}

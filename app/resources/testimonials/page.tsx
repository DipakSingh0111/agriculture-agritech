import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { StarIcon } from "@/components/ui/Icons";
import { MotionHoverCard, Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Testimonials | AgriVanta",
  description:
    "Read real stories from growers and agronomy partners achieving higher yields and lower input costs with AgriVanta.",
};

export default function TestimonialsPage() {
  const testimonialsData =
    sectionsData.Testimonials?.variants?.AgriVantaTestimonials1;
  if (!testimonialsData) return null;

  const { eyebrow, title, items } = testimonialsData;

  return (
    <div>
      <PageHero
        title="TESTIMONIALS"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Testimonials" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description="Verified outcomes from progressive farms using AgriVanta autonomous drones, IoT soil telemetry, and biological inputs."
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 70}>
                <MotionHoverCard className="h-full rounded-3xl bg-white p-7 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex flex-col justify-between gap-6 transition-all duration-300">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-[#0B3B2E] text-white px-3 py-1 rounded-full">
                        {item.crop}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#E08E26]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#E08E26]/30 shrink-0"
                    />
                    <div>
                      <div className="font-display font-bold text-[#0B3B2E] text-sm">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                  </div>
                </MotionHoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner data={sectionsData.CtaBanner?.variants?.AgriVantaCtaBanner1} />
    </div>
  );
}

import React from "react";
import type { WhyChooseUsSectionProps } from "@/types/site";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Motion";

export function WhyChooseUsSection({
  data,
  theme = "light",
}: WhyChooseUsSectionProps) {
  if (!data) return null;
  const { eyebrow, title, description, image, imageAlt, items } = data;
  const isDark = theme === "dark";

  return (
    <section
      className={`py-12 lg:py-14 ${
        isDark ? "bg-[#114B3B] text-white" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
          <div
            className={`group rounded-3xl overflow-hidden shadow-2xl border ${
              isDark
                ? "border-white/15 aspect-[4/4.3]"
                : "border-emerald-950/10 aspect-[4/5]"
            }`}
          >
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
          <Reveal direction="right">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
              theme={theme}
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {items.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80}>
                <FeatureCard
                  title={item.title}
                  description={item.desc}
                  icon={item.icon}
                  variant={theme}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

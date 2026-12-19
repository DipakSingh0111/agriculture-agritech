import React from "react";
import type { WhyChooseUsSectionProps } from "@/types/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Motion";
import {
  LuAward,
  LuCpu,
  LuLayers,
  LuShieldCheck,
  LuSprout,
  LuTrendingUp,
} from "react-icons/lu";

function WhyIcon({ name }: { name: string }) {
  switch (name) {
    case "shield":
      return <LuShieldCheck className="w-8 h-8" />;
    case "cpu":
      return <LuCpu className="w-8 h-8" />;
    case "layers":
      return <LuLayers className="w-8 h-8" />;
    case "trending":
      return <LuTrendingUp className="w-8 h-8" />;
    case "award":
      return <LuAward className="w-8 h-8" />;
    default:
      return <LuSprout className="w-8 h-8" />;
  }
}

export function WhyChooseUsSection({
  data,
  theme = "light",
}: WhyChooseUsSectionProps) {
  if (!data) return null;
  const { eyebrow, title, description, image, imageAlt, items } = data;
  const isDark = theme === "dark";

  return (
    <section
      className={`py-14 lg:py-20 ${
        isDark ? "bg-[#0B3B2E] text-white" : "bg-[#F7F9F5] text-[#0B3B2E]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
          <div
            className={`group rounded-2xl overflow-hidden border ${
              isDark
                ? "border-white/15 aspect-[4/4.2]"
                : "border-[#0B3B2E]/10 aspect-[4/4.2]"
            }`}
          >
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
          <Reveal direction="right">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
              theme={theme}
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {items.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div
                  className={`group pt-5 border-t transition-colors ${
                    isDark
                      ? "border-white/15 hover:border-[#E08E26]"
                      : "border-[#0B3B2E]/15 hover:border-[#E08E26]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <span
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        isDark
                          ? "bg-white/10 text-[#E08E26] group-hover:bg-[#E08E26] group-hover:text-white"
                          : "bg-[#0B3B2E]/10 text-[#0B3B2E] group-hover:bg-[#0B3B2E] group-hover:text-[#E08E26]"
                      }`}
                    >
                      <WhyIcon name={item.icon} />
                    </span>
                    <span
                      className={`font-display font-extrabold text-2xl tracking-tight transition-opacity duration-300 ${
                        isDark
                          ? "text-white/25 group-hover:text-[#E08E26]"
                          : "text-[#0B3B2E]/20 group-hover:text-[#E08E26]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3
                    className={`font-display font-bold text-lg leading-snug ${
                      isDark ? "text-white" : "text-[#0B3B2E]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isDark ? "text-emerald-100/80" : "text-slate-600"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

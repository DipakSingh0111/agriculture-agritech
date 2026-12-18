import React from "react";
import {
  CpuIcon,
  SproutIcon,
  TrendingUpIcon,
  UsersIcon,
} from "./Icons";

export function FeatureIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "sprout":
      return <SproutIcon className={className} />;
    case "cpu":
      return <CpuIcon className={className} />;
    case "trending":
      return <TrendingUpIcon className={className} />;
    default:
      return <UsersIcon className={className} />;
  }
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  variant?: "light" | "dark";
}

export function FeatureCard({
  title,
  description,
  icon,
  variant = "light",
}: FeatureCardProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`group card-smooth rounded-2xl p-6 border h-full ${
        isDark
          ? "bg-white/10 border-white/15 hover:bg-white/15 hover:border-[#E08E26]"
          : "bg-[#F7F9F5] border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-lg"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
          isDark
            ? "bg-[#E08E26]"
            : "bg-[#0B3B2E] group-hover:bg-[#E08E26]"
        }`}
      >
        <FeatureIcon name={icon} className="w-6 h-6" />
      </div>
      <h3
        className={`mt-4 font-display font-bold text-base sm:text-lg uppercase tracking-wide ${
          isDark ? "text-white" : "text-[#0B3B2E]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 text-xs sm:text-sm leading-relaxed ${
          isDark ? "text-emerald-100/80" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

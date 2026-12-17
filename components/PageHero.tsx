import React from "react";
import Link from "next/link";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  image?: string;
}

const UNIFIED_BANNER_IMAGE = "/images/hero-sprout.jpg";

export function PageHero({ title, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B3B2E] text-white h-[260px] sm:h-[300px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url('${UNIFIED_BANNER_IMAGE}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07261E]/95 via-[#0B3B2E]/85 to-[#114B3B]/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-emerald-200/80 mb-3 animate-fade-up">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <span className="text-[#E08E26]">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-tight max-w-3xl truncate animate-fade-up delay-100">
          {title}
        </h1>
      </div>
    </section>
  );
}

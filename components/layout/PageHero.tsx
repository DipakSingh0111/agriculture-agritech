import React from "react";
import Link from "next/link";
import { PAGE_HERO_CONFIG } from "@/lib/site-data";
import { ChevronRightIcon, HomeIcon } from "@/components/ui/Icons";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  image?: string;
}

export function PageHero({ title, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B3B2E] text-white h-[260px] sm:h-[300px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url('${PAGE_HERO_CONFIG.bannerImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07261E]/95 via-[#0B3B2E]/85 to-[#114B3B]/75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex flex-wrap items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-100/85 mb-4 animate-fade-up"
        >
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && (
                <ChevronRightIcon className="w-3.5 h-3.5 text-[#F5B041] shrink-0" />
              )}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {idx === 0 && <HomeIcon className="w-3.5 h-3.5 text-[#F5B041]" />}
                  <span>{crumb.label}</span>
                </Link>
              ) : (
                <span className="text-[#F5B041] font-semibold">
                  {crumb.label}
                </span>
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

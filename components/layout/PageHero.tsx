"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { sectionsData } from "@/types/site";
import { ChevronRightIcon, HomeIcon } from "@/components/ui/Icons";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  image?: string;
}

export function PageHero({ title, breadcrumbs, image }: PageHeroProps) {
  const bannerImage =
    image ??
    sectionsData.PageHero?.variants?.AgriVantaPageHero1?.bannerImage ??
    "/images/page-banner.jpg";
  return (
    <section className="relative overflow-hidden bg-[#0B3B2E] text-white min-h-[190px] sm:min-h-[260px] lg:min-h-[300px] py-10 sm:py-12 flex items-center">
      {/* Full HD background image */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${bannerImage}')` }}
      />
      {/* Left-side blur & dark emerald gradient behind text; right side stays crisp HD */}
      <div
        className="absolute inset-y-0 left-0 w-full sm:w-[70%] lg:w-[60%] backdrop-blur-md bg-gradient-to-r from-[#061D17]/92 via-[#0B3B2E]/75 to-transparent"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 55%, transparent 100%)",
          maskImage: "linear-gradient(to right, black 55%, transparent 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061D17]/80 via-[#0B3B2E]/35 to-transparent sm:from-[#061D17]/65 sm:via-transparent sm:to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center sm:items-start sm:text-left">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-100/90 mb-3.5 sm:mb-4 shadow-sm"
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
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-[1.08] max-w-3xl"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-14 h-1 rounded-full bg-[#E08E26] mt-3 sm:mt-4 origin-center sm:origin-left"
        />
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { HOME_CONTENT, SERVICES_DATA, INSIGHTS_DATA } from "@/lib/site-data";
import {
  ArrowRightIcon,
  CalendarIcon,
  CpuIcon,
  DropletIcon,
  LayersIcon,
  LeafIcon,
  SproutIcon,
  TractorIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { PillButton } from "@/components/ui/PillButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Checklist } from "@/components/ui/Checklist";
import { TestimonialsSlider } from "@/components/sections/TestimonialsSlider";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

function ServiceIcon({ name }: { name: string }) {
  switch (name) {
    case "leaf":
      return <LeafIcon className="w-7 h-7" />;
    case "calendar":
      return <CalendarIcon className="w-7 h-7" />;
    case "tractor":
      return <TractorIcon className="w-7 h-7" />;
    case "droplet":
      return <DropletIcon className="w-7 h-7" />;
    case "layers":
      return <LayersIcon className="w-7 h-7" />;
    default:
      return <CpuIcon className="w-7 h-7" />;
  }
}

function HeroPillIcon({ name }: { name: string }) {
  switch (name) {
    case "sprout":
      return <SproutIcon className="w-5 h-5" />;
    case "tractor":
      return <TractorIcon className="w-5 h-5" />;
    default:
      return <LeafIcon className="w-5 h-5" />;
  }
}

export default function HomePage() {
  const {
    hero,
    about,
    whyChooseUs,
    servicesSection,
    testimonialsSection,
    blogSection,
    ctaBanner,
  } = HOME_CONTENT;

  return (
    <div className="w-full overflow-hidden">
      {/* 1. BANNER / HERO SECTION */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-[#07261E] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center animate-fade-in"
          style={{ backgroundImage: `url('${hero.backgroundImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061D17]/92 via-[#0B3B2E]/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F5B041] mb-4 animate-fade-up">
              <SproutIcon className="w-4 h-4 animate-float-slow" />
              {hero.eyebrow}
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] uppercase leading-[1.02] tracking-tight animate-fade-up delay-100">
              {hero.titleLine1} <br />
              <span className="text-white">{hero.titleLine2}</span> <br />
              <span className="text-[#F5B041]">{hero.titleLine3}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-xl animate-fade-up delay-200">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
              {hero.pills.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#E08E26]/20 text-[#F5B041] flex items-center justify-center">
                    <HeroPillIcon name={pill.icon} />
                  </span>
                  <span>{pill.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-5 space-y-5">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.title}
              description={about.description}
            />
            <Checklist items={about.highlights} className="pt-1" />
            <div className="pt-2">
              <PillButton href={about.ctaHref} label={about.ctaLabel} />
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src={about.image}
                alt={about.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHY CHOOSE US SECTION */}
      <WhyChooseUsSection
        eyebrow={whyChooseUs.eyebrow}
        title={whyChooseUs.title}
        description={whyChooseUs.description}
        image={whyChooseUs.image}
        imageAlt={whyChooseUs.imageAlt}
        items={whyChooseUs.items}
        theme="dark"
      />

      {/* 4. SERVICES SECTION */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-4 space-y-5">
              <SectionHeading
                eyebrow={servicesSection.eyebrow}
                title={servicesSection.title}
                description={servicesSection.description}
              />
              <div className="pt-2">
                <PillButton
                  href={servicesSection.ctaHref}
                  label={servicesSection.ctaLabel}
                />
              </div>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICES_DATA.map((service, idx) => (
                <Reveal key={service.slug} delay={idx * 70}>
                  <Link
                    href={service.href}
                    className="group card-smooth bg-white rounded-2xl p-6 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex items-start gap-4 h-full"
                  >
                    <div className="w-14 h-14 shrink-0 rounded-xl bg-[#0B3B2E] group-hover:bg-[#E08E26] text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base uppercase tracking-wide text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={testimonialsSection.eyebrow}
              title={testimonialsSection.title}
              ctaLabel={testimonialsSection.ctaLabel}
              ctaHref={testimonialsSection.ctaHref}
              className="mb-8"
            />
          </Reveal>

          <Reveal delay={100}>
            <TestimonialsSlider />
          </Reveal>
        </div>
      </section>

      {/* 6. BLOG / LATEST NEWS & INSIGHTS */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={blogSection.eyebrow}
              title={blogSection.title}
              ctaLabel={blogSection.ctaLabel}
              ctaHref={blogSection.ctaHref}
              className="mb-8"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHTS_DATA.slice(0, 3).map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 90}>
                <Link
                  href={post.href}
                  className="group card-smooth flex flex-col bg-white rounded-2xl p-4 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl h-full"
                >
                  <div className="overflow-hidden rounded-xl aspect-[16/10] bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E08E26]">
                    <span>{post.date}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{post.category}</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold text-lg uppercase tracking-tight text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                    {blogSection.readMoreLabel}{" "}
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER SECTION */}
      <CtaBanner
        eyebrow={ctaBanner.eyebrow}
        title={ctaBanner.title}
        description={ctaBanner.description}
        backgroundImage={ctaBanner.backgroundImage}
        primaryCtaLabel={ctaBanner.primaryCtaLabel}
        primaryCtaHref={ctaBanner.primaryCtaHref}
      />
    </div>
  );
}

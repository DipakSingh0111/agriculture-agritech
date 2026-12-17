import React from "react";
import Link from "next/link";
import { SERVICES_DATA, INSIGHTS_DATA } from "@/lib/site-data";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  CpuIcon,
  DropletIcon,
  LayersIcon,
  LeafIcon,
  SproutIcon,
  TractorIcon,
  TrendingUpIcon,
  UsersIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Motion";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";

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

const WHY_CHOOSE_ITEMS = [
  {
    title: "Lab-Verified Agronomy",
    desc: "Every microbial input and seed coating is backed by 20+ years of multi-climate field trials.",
    icon: "sprout",
  },
  {
    title: "Zero-Guesswork Telemetry",
    desc: "LoRaWAN root-zone probes and 48-hour satellite NDVI deliver exact irrigation and NPK alerts.",
    icon: "cpu",
  },
  {
    title: "Measurable 1-Season ROI",
    desc: "Growers see +28% average harvest uplift alongside 35–40% savings in water and fertilizer.",
    icon: "trending",
  },
  {
    title: "24/7 Regional Support",
    desc: "Dedicated local agronomists and drone technicians support you from sowing to market offtake.",
    icon: "users",
  },
];

function WhyIcon({ name }: { name: string }) {
  switch (name) {
    case "sprout":
      return <SproutIcon className="w-6 h-6" />;
    case "cpu":
      return <CpuIcon className="w-6 h-6" />;
    case "trending":
      return <TrendingUpIcon className="w-6 h-6" />;
    default:
      return <UsersIcon className="w-6 h-6" />;
  }
}

export default function HomePage() {
  return (
    <div className="w-full overflow-hidden">
      {/* 1. BANNER / HERO SECTION */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-[#07261E] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center animate-fade-in"
          style={{ backgroundImage: "url('/images/hero-sprout.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061D17]/92 via-[#0B3B2E]/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F5B041] mb-4 animate-fade-up">
              <SproutIcon className="w-4 h-4 animate-float-slow" />
              Growing a Smarter Future
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.25rem] uppercase leading-[1.02] tracking-tight animate-fade-up delay-100">
              CULTIVATING A <br />
              <span className="text-white">SMARTER</span> <br />
              <span className="text-[#F5B041]">TOMORROW</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-emerald-50/90 leading-relaxed max-w-xl animate-fade-up delay-200">
              Empowering progressive farmers with autonomous field intelligence, resilient seed genetics, and regenerative agronomy for healthier soils and higher-margin harvests.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up delay-300">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-[#E08E26]/20 text-[#F5B041] flex items-center justify-center">
                  <SproutIcon className="w-5 h-5" />
                </span>
                <span>Precision Agri-Inputs</span>
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-[#E08E26]/20 text-[#F5B041] flex items-center justify-center">
                  <TractorIcon className="w-5 h-5" />
                </span>
                <span>Autonomous Farm Tech</span>
              </Link>
              <Link
                href="/resources/sustainability"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-[#E08E26]/20 text-[#F5B041] flex items-center justify-center">
                  <LeafIcon className="w-5 h-5" />
                </span>
                <span>Regenerative Practices</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION (WITHOUT STATS) */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
              About AgriVanta
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#0B3B2E] leading-[1.08]">
              SMART AGRICULTURE SOLUTIONS
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              At AgriVanta, we unite biological agronomy, satellite telemetry, and autonomous machinery to transform modern farming. From lab-verified microbial inputs to real-time root-zone analytics, we help growers reduce waste, protect soil capital, and achieve predictable, high-yield harvests.
            </p>
            <div className="space-y-2.5 pt-1">
              {[
                "Climate-resilient hybrid seeds & biological soil enhancers",
                "Real-time IoT moisture, pH, and NPK root-zone telemetry",
                "End-to-end agronomy support from sowing to harvest",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircleIcon className="w-4 h-4 text-[#E08E26] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Read More</span>
                <span className="w-8 h-8 rounded-full bg-[#E08E26] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src="/images/tractor-field.jpg"
                alt="Smart precision tractor operating in sunlit crop rows"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHY CHOOSE US SECTION */}
      <section className="py-12 lg:py-14 bg-[#114B3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="group rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/4.3]">
              <img
                src="/images/agri-drone.jpg"
                alt="Autonomous AgriTech drone over crops"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="right">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5B041]">
                Why Choose Us
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight leading-[1.08]">
                THE SCIENCE-FIRST ADVANTAGE FOR MODERN GROWERS
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                We combine biological inputs, field sensors, autonomous drones, and market linkage into one accountable partnership.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="group card-smooth rounded-2xl p-5 bg-white/10 border border-white/15 hover:bg-white/15 hover:border-[#E08E26] h-full">
                    <div className="w-12 h-12 rounded-xl bg-[#E08E26] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <WhyIcon name={item.icon} />
                    </div>
                    <h3 className="mt-3.5 font-display font-bold text-base uppercase tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-4 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                Our Services
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-[#0B3B2E] leading-[1.08]">
                YOUR TRUSTED PARTNER IN AGRICULTURE
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                End-to-end agro-intelligence and field execution services designed for healthier crops, lower input costs, and dependable market access.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-6 pr-2 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <span>Explore Services</span>
                  <span className="w-8 h-8 rounded-full bg-[#E08E26] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </Link>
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
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                Testimonials
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#0B3B2E] leading-[1.08]">
                FARMER TESTIMONIALS
              </h2>
            </div>
            <Link
              href="/resources/case-studies"
              className="group inline-flex items-center gap-2.5 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-5 pr-2 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 self-start md:self-auto"
            >
              <span>View Case Studies</span>
              <span className="w-7 h-7 rounded-full bg-[#E08E26] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <TestimonialsSlider />
          </Reveal>
        </div>
      </section>

      {/* 6. BLOG / LATEST NEWS & INSIGHTS */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                Our Blog
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#0B3B2E] max-w-xl leading-[1.08]">
                EXPLORE OUR LATEST NEWS &amp; INSIGHTS
              </h2>
            </div>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2.5 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-5 pr-2 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 self-start md:self-auto"
            >
              <span>View All Articles</span>
              <span className="w-7 h-7 rounded-full bg-[#E08E26] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </span>
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHTS_DATA.map((post, idx) => (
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
                    Read More <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER SECTION */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#0B3B2E] text-white p-8 sm:p-12 lg:p-14 shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25"
                style={{ backgroundImage: "url('/images/smart-irrigation.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07261E]/95 via-[#0B3B2E]/85 to-[#114B3B]/75" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F5B041]">
                    Start Your Precision Journey
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-[1.08]">
                    READY TO GROW SMARTER THIS SEASON?
                  </h2>
                  <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                    Book a free field assessment with our agronomy team and discover how AgriVanta can boost yields while cutting water and input costs.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 bg-[#E08E26] hover:bg-[#C97B18] text-white font-semibold text-sm pl-6 pr-2.5 py-2.5 rounded-full transition-all duration-300 shadow-md hover:-translate-y-0.5"
                  >
                    <span>Book Free Audit</span>
                    <span className="w-8 h-8 rounded-full bg-[#0B3B2E] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRightIcon className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
                  >
                    Explore Products
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

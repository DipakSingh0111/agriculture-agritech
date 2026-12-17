import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import {
  CheckCircleIcon,
  CpuIcon,
  GlobeIcon,
  SproutIcon,
  TrendingUpIcon,
  UsersIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Motion";

export const metadata = {
  title: "About Us | TerraPulse AgriTech",
  description:
    "20+ years of agronomy R&D empowering 10,000+ progressive farms worldwide. Discover our Vision, Mission, and Why Growers Choose TerraPulse.",
};

const WHY_CHOOSE_US = [
  {
    title: "Lab-Verified Agronomy",
    desc: "Every seed coating and microbial input is backed by 20+ years of multi-climate field trials and soil spectroscopy.",
    icon: "sprout",
  },
  {
    title: "Zero-Guesswork Telemetry",
    desc: "LoRaWAN root-zone probes and 48-hour satellite NDVI deliver exact irrigation and NPK alerts straight to your phone.",
    icon: "cpu",
  },
  {
    title: "Measurable 1-Season ROI",
    desc: "Growers see an average +28% harvest uplift alongside 35–40% reductions in water and synthetic fertilizer costs.",
    icon: "trending",
  },
  {
    title: "24/7 Regional Field Support",
    desc: "Dedicated local agronomists and certified drone technicians assist you from pre-sowing soil prep to post-harvest offtake.",
    icon: "users",
  },
];

function WhyIcon({ name }: { name: string }) {
  switch (name) {
    case "sprout":
      return <SproutIcon className="w-5 h-5" />;
    case "cpu":
      return <CpuIcon className="w-5 h-5" />;
    case "trending":
      return <TrendingUpIcon className="w-5 h-5" />;
    default:
      return <UsersIcon className="w-5 h-5" />;
  }
}

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="ABOUT TERRAPULSE"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* 1. WHO WE ARE */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
              Who We Are
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E]">
              EVERY ACRE DESERVES PRECISION
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Global food systems face rising climate volatility and tighter input margins. We believe the answer isn&apos;t heavier chemistry—it&apos;s sharper intelligence. By combining living-soil microbials with real-time sensor telemetry, growers produce more with 35% fewer synthetic inputs.
            </p>
            <div className="space-y-3">
              {[
                "10,000+ progressive farms supported across 18 regions",
                "4.2 million acres monitored via satellite & IoT probes",
                "40% average water reduction with automated drip telemetry",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-700">
                  <CheckCircleIcon className="w-5 h-5 text-[#E08E26] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-6">
            <div className="group rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-xl border border-emerald-950/10 aspect-[16/10]">
              <img
                src="/images/farmer-tablet.jpg"
                alt="Farmer using TerraPulse tablet"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. OUR VISION & OUR MISSION (WITH IMAGES) */}
      <section className="py-12 lg:py-14 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
              Purpose &amp; Direction
            </span>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase text-[#0B3B2E]">
              OUR VISION &amp; MISSION
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Guided by regenerative science and farmer-first engineering, every innovation we build serves long-term soil health and farm profitability.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vision Card */}
            <Reveal delay={0}>
              <div className="group card-smooth bg-white rounded-3xl overflow-hidden border border-emerald-950/10 shadow-sm hover:shadow-xl h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/hero-sprout.jpg"
                    alt="Our Vision — Regenerative green future"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/90 via-[#0B3B2E]/30 to-transparent" />
                  <div className="absolute bottom-5 left-6 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#E08E26] text-white flex items-center justify-center shadow-md">
                      <GlobeIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5B041]">
                        Looking Ahead
                      </span>
                      <h3 className="font-display font-bold text-2xl uppercase text-white leading-none">
                        Our Vision
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1">
                  <p className="text-slate-700 leading-relaxed text-base">
                    To build a climate-resilient global agricultural ecosystem where every farm—whether a 5-acre family plot or a 5,000-acre enterprise—achieves regenerative abundance through real-time soil and crop intelligence.
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-sm text-slate-600">
                    <li className="flex items-center gap-2.5">
                      <CheckCircleIcon className="w-4 h-4 text-[#0B3B2E] shrink-0" />
                      <span>Net-positive soil organic carbon across 10M+ acres by 2030</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircleIcon className="w-4 h-4 text-[#0B3B2E] shrink-0" />
                      <span>Zero-runoff watershed protection in every partner region</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Mission Card */}
            <Reveal delay={120}>
              <div className="group card-smooth bg-white rounded-3xl overflow-hidden border border-emerald-950/10 shadow-sm hover:shadow-xl h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/seeds-planting.jpg"
                    alt="Our Mission — Empowering growers"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/90 via-[#0B3B2E]/30 to-transparent" />
                  <div className="absolute bottom-5 left-6 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#0B3B2E] border border-white/20 text-[#F5B041] flex items-center justify-center shadow-md">
                      <SproutIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5B041]">
                        Daily Commitment
                      </span>
                      <h3 className="font-display font-bold text-2xl uppercase text-white leading-none">
                        Our Mission
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1">
                  <p className="text-slate-700 leading-relaxed text-base">
                    To equip farmers with accessible IoT telemetry, biological soil enhancers, and autonomous precision robotics that eliminate input guesswork, protect biodiversity, and deliver predictable, high-margin harvests every season.
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-sm text-slate-600">
                    <li className="flex items-center gap-2.5">
                      <CheckCircleIcon className="w-4 h-4 text-[#E08E26] shrink-0" />
                      <span>Cut water &amp; synthetic fertilizer usage by 35–40% per acre</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircleIcon className="w-4 h-4 text-[#E08E26] shrink-0" />
                      <span>Deliver hands-on agronomy &amp; direct B2B market access</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (WITH LAYERED IMAGERY) */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Visual Column */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10 aspect-[4/5]">
              <img
                src="/images/agri-drone.jpg"
                alt="Autonomous AgriTech drone over crops"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          {/* Reasons Column */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal direction="right">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                Why Choose TerraPulse
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E] leading-[1.08]">
                THE SCIENCE-FIRST ADVANTAGE FOR MODERN GROWERS
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Unlike fragmented tool vendors, TerraPulse unifies biological inputs, field sensors, autonomous drones, and market linkage into one accountable partnership.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_US.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="group card-smooth rounded-2xl p-6 bg-[#F7F9F5] border border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-lg h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#0B3B2E] group-hover:bg-[#E08E26] text-white flex items-center justify-center transition-colors duration-300">
                      <WhyIcon name={item.icon} />
                    </div>
                    <h3 className="mt-4 font-display font-bold text-lg uppercase text-[#0B3B2E]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

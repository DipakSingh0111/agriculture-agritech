"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "./Icons";

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  crop: string;
  image: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "AgriVanta's soil moisture telemetry and variable-rate nitrogen prescriptions cut our synthetic urea use by 36% while delivering our highest corn yield in 12 years.",
    name: "Rajesh Patel",
    role: "Greenridge Valley Farms • 1,400 Acres",
    crop: "Corn & Soybeans",
    image: "/images/farmer-tablet.jpg",
  },
  {
    quote:
      "Automated subsurface drip valves triggered by root-zone sensors saved 42% irrigation water across our orchards without compromising fruit size or brix levels.",
    name: "Elena Morales",
    role: "Suncrest Orchards • 620 Acres",
    crop: "Citrus & Almonds",
    image: "/images/fresh-produce.jpg",
  },
  {
    quote:
      "Early multispectral drone scouting caught fungal stress 6 days before it was visible to the eye, saving over 85% of our seasonal wheat crop from blight loss.",
    name: "Vikram Singh",
    role: "Veridian Agro Co-op • 2,800 Acres",
    crop: "Wheat & Basmati",
    image: "/images/abundant-harvest.jpg",
  },
  {
    quote:
      "Switching to MicroBloom microbials and AgriVanta's foliar schedule boosted our greenhouse organic matter by 1.9% and improved export-grade packout rates.",
    name: "Meera Kulkarni",
    role: "Sahyadri Fresh Farms • 380 Acres",
    crop: "Horticulture",
    image: "/images/seeds-planting.jpg",
  },
  {
    quote:
      "With RTK auto-steer retrofits and unified Farm OS telemetry, our planting overlap dropped to near zero—saving fuel, seed, and 18 hours of labor every week.",
    name: "David Lindholm",
    role: "Prairie Ridge Estates • 3,200 Acres",
    crop: "Canola & Barley",
    image: "/images/tractor-field.jpg",
  },
];

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  useEffect(() => {
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [index, maxIndex]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const handlePrev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Viewport */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(-${(index * 100) / visibleCount}%)`,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              style={{ flex: `0 0 ${100 / visibleCount}%` }}
              className="px-3"
            >
              <div className="card-smooth rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 hover:border-[#E08E26] hover:bg-white hover:shadow-xl p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B3B2E] text-white">
                      {t.crop}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#E08E26]">
                      {[...Array(5)].map((_, sIdx) => (
                        <StarIcon key={sIdx} className="w-4 h-4 fill-[#E08E26]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-3.5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#E08E26]/50 shrink-0"
                  />
                  <div>
                    <div className="font-display font-bold text-base text-[#0B3B2E]">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Dots + Prev/Next */}
      <div className="mt-7 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setIndex(dotIdx)}
              aria-label={`Slide ${dotIdx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === dotIdx
                  ? "w-8 bg-[#E08E26]"
                  : "w-2.5 bg-[#0B3B2E]/20 hover:bg-[#0B3B2E]/45"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full border border-emerald-950/15 bg-white hover:bg-[#0B3B2E] hover:text-white text-[#0B3B2E] flex items-center justify-center transition-colors shadow-sm"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full border border-emerald-950/15 bg-white hover:bg-[#E08E26] hover:border-[#E08E26] hover:text-white text-[#0B3B2E] flex items-center justify-center transition-colors shadow-sm"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { StatsSectionProps } from "@/types/site";
import { MotionHoverCard, Reveal } from "@/components/ui/Motion";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  // Parse optional prefix (+), numeric target (e.g. 10,000 -> 10000), and suffix (+, %)
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const rawNum = match?.[2] ?? "0";
  const suffix = match?.[3] ?? "";
  const target = parseInt(rawNum.replace(/,/g, ""), 10) || 0;
  const hasCommas = rawNum.includes(",");

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || target === 0) return;

    let frameId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  const formatted = hasCommas ? count.toLocaleString("en-US") : String(count);

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function StatsSection({ data }: StatsSectionProps) {
  if (!data) return null;
  const { items } = data;

  return (
    <section className="py-8 lg:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <MotionHoverCard className="rounded-2xl bg-[#0B3B2E] text-white px-5 py-6 sm:py-7 text-center border border-emerald-950/10 shadow-md">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#F5B041] tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-medium text-emerald-100/85">
                  {stat.label}
                </div>
              </MotionHoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

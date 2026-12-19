import React from "react";
import type { BlogDetailSectionProps } from "@/types/site";
import { CalendarIcon, UsersIcon } from "@/components/ui/Icons";
import { MotionScale, Reveal } from "@/components/ui/Motion";

export function BlogDetailIntroSection({ data: post }: BlogDetailSectionProps) {
  if (!post) return null;

  return (
    <section className="py-10 lg:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="left" className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="px-3.5 py-1.5 rounded-full bg-[#0B3B2E] text-[#F5B041] uppercase tracking-wider font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF4F0] text-[#0B3B2E]">
              <CalendarIcon className="w-3.5 h-3.5 text-[#E08E26]" />
              {post.date}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
              {post.readTime}
            </span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase text-[#0B3B2E] leading-[1.12]">
            {post.title}
          </h2>

          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B3B2E]">
            <span className="w-8 h-8 rounded-full bg-[#E08E26]/15 text-[#E08E26] flex items-center justify-center">
              <UsersIcon className="w-4 h-4" />
            </span>
            <span>By {post.author}</span>
          </div>

          <p className="text-base sm:text-lg font-medium text-[#0B3B2E]/90 leading-relaxed border-l-4 border-[#E08E26] pl-4">
            {post.excerpt}
          </p>

          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            {post.content.slice(0, 2).map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </Reveal>

        <MotionScale delay={100} className="lg:col-span-6">
          <div className="group relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10 aspect-[4/3]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E08E26]">
                AgriVanta Research
              </span>
              <span className="text-xs font-medium text-emerald-100">
                {post.readTime}
              </span>
            </div>
          </div>
        </MotionScale>
      </div>
    </section>
  );
}

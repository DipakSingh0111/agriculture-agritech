import React from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import {
  CalendarIcon,
  SproutIcon,
  UsersIcon,
} from "@/components/ui/Icons";
import { MotionHoverCard, MotionScale, Reveal } from "@/components/ui/Motion";
import { Checklist } from "@/components/ui/Checklist";

export async function generateStaticParams() {
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Blog | AgriVanta" };
  }
  return {
    title: `${post.title} | AgriVanta Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <PageHero
        title={post.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      {/* SECTION 1: EDITORIAL INTRO SPLIT */}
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

      {/* SECTION 2: STRUCTURED POINT-WISE GUIDE + STICKY SIDEBAR */}
      <section className="py-10 lg:py-12 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Agronomist Field Tip */}
            <Reveal>
              <div className="rounded-3xl bg-[#0B3B2E] text-white p-6 sm:p-8 flex items-start gap-4 border-l-4 border-[#E08E26] shadow-lg">
                <span className="w-11 h-11 rounded-xl bg-[#E08E26] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <SproutIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F5B041]">
                    Agronomist Field Tip
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base text-emerald-50 leading-relaxed">
                    {post.fieldTip}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Point-Wise Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {post.sections.map((sec, idx) => (
                <Reveal key={sec.heading} delay={idx * 90}>
                  <MotionHoverCard className="h-full">
                    <div className="rounded-3xl bg-white border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl p-6 sm:p-7 space-y-4 h-full transition-colors">
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                        <span className="w-9 h-9 rounded-xl bg-[#0B3B2E] text-[#F5B041] font-display font-bold text-sm flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display font-bold text-lg uppercase text-[#0B3B2E] leading-snug">
                          {sec.heading}
                        </h3>
                      </div>
                      <Checklist items={sec.points} />
                    </div>
                  </MotionHoverCard>
                </Reveal>
              ))}
            </div>

            {/* Deep Dive Paragraphs */}
            <Reveal delay={120}>
              <div className="rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
                <h3 className="font-display font-bold text-xl uppercase text-[#0B3B2E]">
                  In-Field Performance &amp; Execution
                </h3>
                {post.content.slice(2).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Sticky Summary Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <Reveal direction="right">
              <div className="rounded-3xl bg-white border border-emerald-950/10 shadow-md p-6 sm:p-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                  Quick Summary
                </span>
                <h3 className="font-display font-bold text-xl uppercase text-[#0B3B2E]">
                  Key Agronomy Takeaways
                </h3>
                <Checklist items={post.keyTakeaways} />
              </div>
            </Reveal>

            <MotionScale delay={120}>
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-emerald-950/10 bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={post.secondaryImage}
                    alt={`${post.title} Field View`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-xs font-semibold uppercase tracking-wider text-center text-[#0B3B2E]">
                  Field Trial Implementation
                </div>
              </div>
            </MotionScale>
          </div>
        </div>
      </section>
    </div>
  );
}

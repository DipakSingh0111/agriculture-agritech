import React from "react";
import Link from "next/link";
import type { BlogPreviewSectionProps } from "@/types/site";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BlogPreviewSection({ data }: BlogPreviewSectionProps) {
  if (!data) return null;
  const { eyebrow, title, ctaLabel, ctaHref, readMoreLabel, posts } = data;
  return (
    <section className="py-12 lg:py-14 bg-[#F7F9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            className="mb-8"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post, idx) => (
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
                <h3 className="mt-2 font-display font-bold text-lg tracking-tight text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                  {readMoreLabel}{" "}
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

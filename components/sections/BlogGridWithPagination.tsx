"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";

export interface BlogPost {
  slug: string;
  href: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  author: string;
}

interface BlogGridWithPaginationProps {
  posts: BlogPost[];
  postsPerPage?: number;
}

export function BlogGridWithPagination({
  posts,
  postsPerPage = 3,
}: BlogGridWithPaginationProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));

  const startIdx = (currentPage - 1) * postsPerPage;
  const visiblePosts = posts.slice(startIdx, startIdx + postsPerPage);

  const goToPage = (page: number) => {
    const next = Math.min(totalPages, Math.max(1, page));
    setCurrentPage(next);
  };

  return (
    <div className="space-y-10">
      <div
        key={currentPage}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {visiblePosts.map((post, idx) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5 }}
            className="group bg-white rounded-3xl p-5 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex flex-col justify-between h-full transition-colors duration-300"
          >
            <div>
              <Link href={post.href} className="block overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </Link>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E08E26]">
                <span>{post.date}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{post.category}</span>
              </div>
              <Link href={post.href}>
                <h2 className="mt-2 font-display font-bold text-xl uppercase tracking-tight text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href={post.href}
                className="group/btn inline-flex items-center gap-2 bg-[#0B3B2E] hover:bg-[#E08E26] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors duration-300"
              >
                <span>Read More</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center pt-4 border-t border-emerald-950/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="w-10 h-10 rounded-full border border-emerald-950/15 bg-white text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-white disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              const isActive = currentPage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${
                    isActive
                      ? "bg-[#E08E26] text-white shadow-sm"
                      : "bg-white border border-emerald-950/15 text-[#0B3B2E] hover:border-[#E08E26]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="w-10 h-10 rounded-full border border-emerald-950/15 bg-white text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-white disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

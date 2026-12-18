"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { XIcon } from "@/components/ui/Icons";

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  return (
    <div>
      {/* Clean Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <motion.button
            key={item.title}
            type="button"
            onClick={() => setLightbox(item)}
            aria-label={`Open ${item.title}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.55,
              delay: (idx % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5 }}
            className="group cursor-pointer relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl text-left transition-colors"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.button>
        ))}
      </div>

      {/* Framer Motion Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-4xl w-full bg-[#0B3B2E] rounded-3xl overflow-hidden shadow-2xl border border-white/15 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="cursor-pointer absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-[#E08E26] text-white flex items-center justify-center transition-colors"
              >
                <XIcon className="w-5 h-5" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[80vh] object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MapPinIcon,
  XIcon,
} from "@/components/ui/Icons";
import { MotionHoverCard } from "@/components/ui/Motion";

export interface CareerRole {
  title: string;
  dept: string;
  location: string;
  type: string;
  summary: string;
}

export function CareersBoard({
  roles,
  applyLabel,
}: {
  roles: CareerRole[];
  applyLabel: string;
}) {
  const departments = [
    "All",
    ...Array.from(new Set(roles.map((r) => r.dept))),
  ];
  const [activeDept, setActiveDept] = useState("All");
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filtered =
    activeDept === "All"
      ? roles
      : roles.filter((r) => r.dept === activeDept);

  const openModal = (role: CareerRole) => {
    setSelectedRole(role);
    setSubmitted(false);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-7">
      {/* Department Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {departments.map((dept) => {
          const active = activeDept === dept;
          return (
            <button
              key={dept}
              type="button"
              onClick={() => setActiveDept(dept)}
              className={`cursor-pointer px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                active
                  ? "bg-[#0B3B2E] text-white shadow-sm"
                  : "bg-white border border-emerald-950/15 text-[#0B3B2E] hover:border-[#E08E26]"
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((role, idx) => (
          <motion.div
            key={role.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <MotionHoverCard className="h-full">
              <div className="rounded-3xl border border-emerald-950/10 bg-white p-6 sm:p-7 hover:border-[#E08E26] hover:shadow-xl transition-colors h-full flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EEF4F0] text-[#0B3B2E]">
                      {role.dept}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E08E26]/15 text-[#B4690E]">
                      {role.type}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0B3B2E]">
                    {role.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {role.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPinIcon className="w-4 h-4 text-[#E08E26]" />
                    {role.location}
                  </span>

                  <button
                    type="button"
                    onClick={() => openModal(role)}
                    className="cursor-pointer group inline-flex items-center gap-2 bg-[#0B3B2E] hover:bg-[#E08E26] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors"
                  >
                    <span>{applyLabel}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </MotionHoverCard>
          </motion.div>
        ))}
      </div>

      {/* Quick Apply Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-7 sm:p-8 shadow-2xl border border-emerald-950/10 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                aria-label="Close modal"
                className="cursor-pointer absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#E08E26] hover:text-white text-slate-600 flex items-center justify-center transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </button>

              {submitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#0B3B2E] text-[#F5B041] flex items-center justify-center mx-auto">
                    <CheckCircleIcon className="w-7 h-7" />
                  </div>
                  <h4 className="font-display font-bold text-2xl text-[#0B3B2E]">
                    Application Submitted!
                  </h4>
                  <p className="text-sm text-slate-600">
                    Thank you for applying for{" "}
                    <span className="font-semibold text-[#0B3B2E]">
                      {selectedRole.title}
                    </span>
                    . Our talent team will review your profile shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#E08E26]">
                      {selectedRole.dept} • {selectedRole.location}
                    </span>
                    <h4 className="mt-1 font-display font-bold text-2xl text-[#0B3B2E]">
                      Apply: {selectedRole.title}
                    </h4>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1">
                      LinkedIn / Portfolio URL
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://linkedin.com/in/..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer w-full bg-[#E08E26] hover:bg-[#C97B18] text-white font-semibold text-sm py-3 rounded-full transition-colors shadow-sm"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

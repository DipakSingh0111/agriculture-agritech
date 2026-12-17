"use client";

import React, { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { SITE_BRAND } from "@/lib/site-data";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        title="CONTACT US"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display font-bold text-3xl uppercase text-[#0B3B2E]">
              Regional Support Desk
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Whether you manage 50 acres or a 10,000-acre cooperative, our team responds within 24 hours.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#0B3B2E] flex items-center justify-center">
                  <MailIcon className="w-5 h-5" />
                </span>
                <span>{SITE_BRAND.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#0B3B2E] flex items-center justify-center">
                  <PhoneIcon className="w-5 h-5" />
                </span>
                <span>{SITE_BRAND.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-10 h-10 rounded-xl bg-[#EEF4F0] text-[#0B3B2E] flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5" />
                </span>
                <span>{SITE_BRAND.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-8 sm:p-10">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <h3 className="font-display font-bold text-2xl text-[#0B3B2E]">
                    Consultation Request Received!
                  </h3>
                  <p className="text-sm text-slate-600">
                    A certified TerraPulse agronomist will contact you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Rajesh Patel"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rajesh@greenvalley.ag"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        Farm Size (Acres)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 250 Acres"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        Area of Interest
                      </label>
                      <select className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]">
                        <option>IoT Soil Sensors &amp; Telemetry</option>
                        <option>Autonomous Agri-Drones</option>
                        <option>Quality Seeds &amp; Bio-Inputs</option>
                        <option>Automated Drip Irrigation</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your crops, soil challenges, or goals..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-6 pr-2.5 py-2.5 rounded-full transition-colors"
                  >
                    <span>Send Request</span>
                    <span className="w-8 h-8 rounded-full bg-[#E08E26] flex items-center justify-center">
                      <ArrowRightIcon className="w-4 h-4" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

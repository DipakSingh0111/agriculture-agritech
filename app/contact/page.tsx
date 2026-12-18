"use client";

import React, { useState } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Motion";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const CONTACT_CONTENT = sectionsData.Contact?.variants?.AgriVantaContact1;
  const SITE_BRAND = sectionsData.Global?.variants?.AgriVantaGlobal1;
  if (!CONTACT_CONTENT || !SITE_BRAND) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        title={CONTACT_CONTENT.pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal direction="left" className="lg:col-span-5 h-full">
            <div className="rounded-3xl overflow-hidden border border-emerald-950/10 bg-[#F7F9F5] shadow-lg h-full flex flex-col">
              <div className="group relative h-56 sm:h-64 overflow-hidden shrink-0">
                <img
                  src={CONTACT_CONTENT.image}
                  alt={CONTACT_CONTENT.imageAlt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5 flex-1">
                <div className="space-y-2">
                  <h2 className="font-display font-bold text-2xl uppercase text-[#0B3B2E]">
                    {CONTACT_CONTENT.heading}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {CONTACT_CONTENT.description}
                  </p>
                </div>

                <div className="space-y-3.5 pt-2 border-t border-emerald-950/10">
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-white border border-emerald-950/10 text-[#0B3B2E] flex items-center justify-center shadow-sm">
                      <MailIcon className="w-5 h-5" />
                    </span>
                    <span>{SITE_BRAND.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-white border border-emerald-950/10 text-[#0B3B2E] flex items-center justify-center shadow-sm">
                      <PhoneIcon className="w-5 h-5" />
                    </span>
                    <span>{SITE_BRAND.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-white border border-emerald-950/10 text-[#0B3B2E] flex items-center justify-center shadow-sm">
                      <MapPinIcon className="w-5 h-5" />
                    </span>
                    <span>{SITE_BRAND.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="lg:col-span-7 h-full">
            <div className="rounded-3xl bg-[#F7F9F5] border border-emerald-950/10 p-8 sm:p-10 h-full flex flex-col justify-between">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <h3 className="font-display font-bold text-2xl text-[#0B3B2E]">
                    {CONTACT_CONTENT.successTitle}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {CONTACT_CONTENT.successDescription}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        {CONTACT_CONTENT.form.fullNameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={CONTACT_CONTENT.form.fullNamePlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        {CONTACT_CONTENT.form.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={CONTACT_CONTENT.form.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        {CONTACT_CONTENT.form.farmSizeLabel}
                      </label>
                      <input
                        type="text"
                        placeholder={CONTACT_CONTENT.form.farmSizePlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                        {CONTACT_CONTENT.form.interestLabel}
                      </label>
                      <select className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]">
                        {CONTACT_CONTENT.interests.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0B3B2E] mb-1.5">
                      {CONTACT_CONTENT.form.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder={CONTACT_CONTENT.form.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B3B2E]"
                    />
                  </div>
                  <div className="pt-1">
                    <button
                      type="submit"
                      className="group w-full sm:w-auto sm:min-w-[200px] inline-flex items-center justify-center gap-3 bg-[#0B3B2E] hover:bg-[#114B3B] text-white font-semibold text-sm pl-7 pr-2.5 py-2.5 rounded-full shadow-md shadow-[#0B3B2E]/15 hover:shadow-lg hover:shadow-[#0B3B2E]/25 active:scale-[0.98] transition-all duration-300 cursor-pointer"
                    >
                      <span>{CONTACT_CONTENT.form.submitLabel}</span>
                      <span className="w-8 h-8 rounded-full bg-[#E08E26] group-hover:bg-[#C97B18] flex items-center justify-center transition-colors duration-300">
                        <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

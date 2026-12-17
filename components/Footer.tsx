"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE_BRAND } from "@/lib/site-data";
import { ArrowRightIcon, MailIcon, PhoneIcon, MapPinIcon } from "./Icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#07261E] text-white pt-14 pb-10">
      {/* Background Field Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/hero-sprout.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07261E]/75 via-[#0B3B2E]/80 to-[#061D17]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Watermark Brand Text matching reference */}
        <div className="text-center select-none pointer-events-none -mb-6 sm:-mb-10">
          <span className="font-display font-extrabold text-[4.2rem] sm:text-[7.5rem] lg:text-[10.5rem] tracking-tight leading-none text-white/90">
            {SITE_BRAND.name}
          </span>
        </div>

        {/* Frosted Glass Footer Container */}
        <div className="relative rounded-3xl bg-[#0B3B2E]/80 backdrop-blur-xl border border-white/15 p-8 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/images/footer_logo.png"
                  alt="AgriVanta"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>

              <p className="text-sm text-white/90 leading-relaxed max-w-xs">
                Empowering modern growers with precision IoT telemetry, resilient genetics, and sustainable crop intelligence for a more productive tomorrow.
              </p>

              <div className="space-y-2.5 text-sm text-white">
                <div className="flex items-center gap-2.5">
                  <MailIcon className="w-4 h-4 text-[#E08E26]" />
                  <span>{SITE_BRAND.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <PhoneIcon className="w-4 h-4 text-[#E08E26]" />
                  <span>{SITE_BRAND.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPinIcon className="w-4 h-4 text-[#E08E26]" />
                  <span>{SITE_BRAND.address}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#E08E26]">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/90">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
                <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
                <li><Link href="/resources" className="hover:text-white transition-colors">Resources</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#E08E26]">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-sm text-white/90">
                <li><Link href="/services" className="hover:text-white transition-colors">Nutrient Management</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Crop Planning</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Farm Mechanization</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Irrigation &amp; Water</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Post-Harvest Access</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Precision Farming</Link></li>
              </ul>
            </div>

            {/* Subscribe */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#E08E26]">
                Subscribe
              </h3>
              <p className="text-sm text-white/90 leading-relaxed">
                Stay updated with weekly agronomy briefs, yield reports, and AgriTech releases.
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white/10 border border-white/25 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-[#E08E26]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-10 h-10 shrink-0 rounded-full bg-[#E08E26] hover:bg-[#C97B18] text-white flex items-center justify-center transition-colors"
                >
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </form>
              {subscribed && (
                <p className="text-xs text-[#F5B041] font-medium">
                  Subscribed! Welcome to the TerraPulse Agronomy Brief.
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/85">
            <p>{SITE_BRAND.copyright}</p>
            <div className="flex items-center gap-5">
              <Link href="/resources/sustainability" className="hover:text-white transition-colors">
                Sustainability Charter
              </Link>
              <Link href="/resources/faq" className="hover:text-white transition-colors">
                FAQ
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Support Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { FooterSectionProps } from "@/types/site";
import {
  ArrowRightIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/Icons";

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "linkedin":
      return <LinkedinIcon className="w-4 h-4" />;
    case "instagram":
      return <InstagramIcon className="w-4 h-4" />;
    default:
      return <YoutubeIcon className="w-4 h-4" />;
  }
}

export function Footer({ data, globalData }: FooterSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (!data) return null;
  const {
    backgroundImage,
    description,
    quickLinksTitle,
    quickLinks,
    servicesTitle,
    serviceLinks,
    newsletterTitle,
    newsletterDescription,
    newsletterPlaceholder,
    newsletterSuccessPrefix,
    newsletterSuccessSuffix,
    followLabel,
    socialLinks,
    legalLinks,
  } = data;
  const brand = globalData ?? data.brand;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#06221B] text-white pt-12 pb-8">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#06221B]/85 via-[#093227]/90 to-[#041712]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center select-none pointer-events-none mb-4 sm:mb-6">
          <span className="font-display font-extrabold text-[4rem] sm:text-[7.2rem] lg:text-[9.8rem] tracking-tight leading-none text-white/90">
            {brand.name}
          </span>
        </div>

        <div className="relative rounded-3xl bg-[#093328]/85 backdrop-blur-xl border border-white/15 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center">
                <img
                  src={brand.footerLogo}
                  alt={brand.name}
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>

              <p className="text-sm text-white/80 leading-relaxed max-w-sm">
                {description}
              </p>

              <div className="space-y-3 text-sm text-white/90 pt-1">
                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-3 hover:text-[#F5B041] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-[#F5B041] group-hover:bg-[#E08E26] group-hover:text-white transition-colors">
                    <MailIcon className="w-4 h-4" />
                  </span>
                  <span>{brand.email}</span>
                </a>
                <a
                  href={`tel:${brand.phone}`}
                  className="flex items-center gap-3 hover:text-[#F5B041] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-[#F5B041] group-hover:bg-[#E08E26] group-hover:text-white transition-colors">
                    <PhoneIcon className="w-4 h-4" />
                  </span>
                  <span>{brand.phone}</span>
                </a>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-[#F5B041] shrink-0">
                    <MapPinIcon className="w-4 h-4" />
                  </span>
                  <span className="text-white/85">{brand.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#F5B041]">
                {quickLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#E08E26]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#F5B041]">
                {servicesTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#E08E26]" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[#F5B041]">
                {newsletterTitle}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {newsletterDescription}
              </p>

              <form
                onSubmit={handleSubscribe}
                className="flex items-center bg-white/10 border border-white/20 rounded-full p-1 focus-within:border-[#E08E26] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletterPlaceholder}
                  className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder-white/55 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-9 h-9 shrink-0 rounded-full bg-[#E08E26] hover:bg-[#C97B18] text-white flex items-center justify-center transition-colors"
                >
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </form>

              {subscribed && (
                <p className="text-xs text-[#F5B041] font-medium">
                  {newsletterSuccessPrefix} {brand.name} {newsletterSuccessSuffix}
                </p>
              )}

              <div className="pt-2 flex items-center gap-2.5">
                <span className="text-xs text-white/60 mr-1">{followLabel}</span>
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/10 border border-white/15 hover:bg-[#E08E26] hover:border-[#E08E26] flex items-center justify-center text-white transition-colors"
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
            <p>
              {brand.copyright.includes("Lestow") ? (
                <>
                  {brand.copyright.split("Lestow")[0]}
                  <a
                    href="https://Lestow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5B041] hover:underline font-medium"
                  >
                    Lestow
                  </a>
                  {brand.copyright.split("Lestow")[1]}
                </>
              ) : (
                brand.copyright
              )}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

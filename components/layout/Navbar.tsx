"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavbarSectionProps } from "@/types/site";
import { ArrowRightIcon, ChevronDownIcon, MenuIcon, XIcon } from "@/components/ui/Icons";

export function Navbar({ data }: NavbarSectionProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!data) return null;
  const { brand, navItems } = data;

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 border-emerald-950/10 shadow-md"
          : "bg-white/85 border-emerald-950/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0 group">
          <img
            src={brand.navbarLogo}
            alt={brand.name}
            className="h-16 sm:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            const navLinkBase =
              "relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ease-out after:content-[''] after:absolute after:bottom-1 after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-[#E08E26] after:transition-transform after:duration-300 after:ease-out";
            const navLinkState = isActive
              ? "text-[#0B3B2E] bg-[#EEF4F0] after:scale-x-100"
              : "text-slate-700 hover:text-[#0B3B2E] hover:bg-[#EEF4F0]/75 hover:-translate-y-0.5 after:scale-x-0 hover:after:scale-x-100";

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link href={item.href} className={`${navLinkBase} ${navLinkState}`}>
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`w-4 h-4 opacity-75 transition-transform duration-300 ${
                        openDropdown === item.label ? "rotate-180 text-[#E08E26]" : ""
                      }`}
                    />
                  </Link>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-2.5 w-64 z-50 animate-scale-in">
                      <div className="bg-white rounded-2xl shadow-xl border border-emerald-950/10 p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-[#EEF4F0] hover:translate-x-1 transition-all duration-200 group/item"
                          >
                            <div className="text-sm font-semibold text-[#0B3B2E] group-hover/item:text-[#E08E26] transition-colors">
                              {child.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${navLinkBase} ${navLinkState}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href={brand.ctaHref}
            className="hidden sm:inline-flex items-center gap-2.5 bg-[#E08E26] hover:bg-[#C97B18] text-white font-semibold text-sm pl-5 pr-2 py-1.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group"
          >
            <span>{brand.ctaLabel}</span>
            <span className="w-8 h-8 rounded-full bg-[#0B3B2E] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRightIcon className="w-4 h-4" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden w-11 h-11 rounded-xl border border-slate-200 flex items-center justify-center text-[#0B3B2E]"
          >
            {mobileOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-5 space-y-3 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label} className="space-y-1">
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg font-semibold text-[#0B3B2E] hover:bg-[#EEF4F0]"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="pl-4 space-y-1 border-l-2 border-[#E08E26]/40 ml-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-sm text-slate-600 hover:text-[#0B3B2E]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <Link
              href={brand.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#0B3B2E] text-white font-semibold py-3 rounded-full"
            >
              <span>{brand.ctaLabel}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

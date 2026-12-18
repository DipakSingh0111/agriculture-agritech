import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface PillButtonProps {
  href?: string;
  label: string;
  variant?: "primary" | "gold" | "outline-light" | "outline-dark";
  size?: "sm" | "md";
  type?: "button" | "submit";
  className?: string;
}

export function PillButton({
  href,
  label,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
}: PillButtonProps) {
  const base =
    "group inline-flex items-center gap-2.5 font-semibold text-sm rounded-full transition-all duration-300";

  if (variant === "outline-light") {
    const classes = `${base} bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 ${className}`;
    return href ? (
      <Link href={href} className={classes}>
        {label}
      </Link>
    ) : (
      <button type={type} className={classes}>
        {label}
      </button>
    );
  }

  if (variant === "outline-dark") {
    const classes = `${base} border border-slate-300 hover:border-[#0B3B2E] text-[#0B3B2E] px-6 py-2.5 ${className}`;
    return href ? (
      <Link href={href} className={classes}>
        {label}
      </Link>
    ) : (
      <button type={type} className={classes}>
        {label}
      </button>
    );
  }

  const isGold = variant === "gold";
  const bgClass = isGold
    ? "bg-[#E08E26] hover:bg-[#C97B18] text-white"
    : "bg-[#0B3B2E] hover:bg-[#114B3B] text-white";
  const badgeClass = isGold ? "bg-[#0B3B2E]" : "bg-[#E08E26]";
  const padClass = size === "sm" ? "pl-5 pr-2 py-2" : "pl-6 pr-2 py-2";
  const iconBox = size === "sm" ? "w-7 h-7" : "w-8 h-8";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  const classes = `${base} ${bgClass} ${padClass} shadow-sm hover:shadow-md hover:-translate-y-0.5 ${className}`;
  const inner = (
    <>
      <span>{label}</span>
      <span
        className={`${iconBox} rounded-full ${badgeClass} text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5`}
      >
        <ArrowRightIcon className={iconSize} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {inner}
    </button>
  );
}

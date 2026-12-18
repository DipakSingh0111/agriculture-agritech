import React from "react";
import { CheckCircleIcon } from "./Icons";

interface ChecklistProps {
  items: string[];
  accent?: "gold" | "emerald";
  className?: string;
}

export function Checklist({
  items,
  accent = "gold",
  className = "",
}: ChecklistProps) {
  const iconColor = accent === "gold" ? "text-[#E08E26]" : "text-[#0B3B2E]";
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
          <CheckCircleIcon className={`w-4 h-4 shrink-0 ${iconColor}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

import React from "react";
import Link from "next/link";
import type { TeamPageData } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function TeamGridSection({ data }: { data?: TeamPageData }) {
  if (!data) return null;
  const { eyebrow, heading, description, members } = data;

  return (
    <section className="py-10 lg:py-14 bg-[#F7F9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={heading}
            description={description}
            align="center"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {members.map((member, idx) => (
            <Reveal key={member.slug} delay={idx * 70}>
              <Link
                href={`/team/${member.slug}`}
                className="group card-smooth rounded-3xl overflow-hidden bg-white border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl flex flex-col h-full"
              >
                <div className="h-64 overflow-hidden relative bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider bg-[#0B3B2E]/90 text-white px-3 py-1 rounded-full">
                    {member.department}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#E08E26]">
                      {member.role}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {member.bio}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B3B2E] group-hover:text-[#E08E26] pt-2 border-t border-slate-100">
                    <span>View Profile</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

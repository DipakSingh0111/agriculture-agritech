import React from "react";
import type { TeamDetailSectionProps } from "@/types/site";
import { SproutIcon, UsersIcon } from "@/components/ui/Icons";
import { MotionScale, Reveal } from "@/components/ui/Motion";
import { Checklist } from "@/components/ui/Checklist";

export function TeamDetailProfileSection({ data: member }: TeamDetailSectionProps) {
  if (!member) return null;

  return (
    <section className="py-8 lg:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <MotionScale className="lg:col-span-5">
          <div className="group relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10 aspect-[4/4.2]">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#E08E26] text-white">
                {member.department}
              </span>
              <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20">
                {member.experience}
              </span>
            </div>
          </div>
        </MotionScale>

        <Reveal direction="right" delay={100} className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
              {member.role}
            </span>
            <h2 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl uppercase text-[#0B3B2E]">
              {member.name}
            </h2>
            <div className="mt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500">
              <UsersIcon className="w-4 h-4 text-[#E08E26]" />
              <span>{member.education}</span>
            </div>
          </div>

          <p className="text-base text-slate-600 leading-relaxed">
            {member.bio}
          </p>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
              Core Specialties
            </div>
            <div className="flex flex-wrap gap-2">
              {member.specialties.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF4F0] text-[#0B3B2E] text-xs font-semibold"
                >
                  <SproutIcon className="w-3.5 h-3.5 text-[#E08E26]" />
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F7F9F5] border border-emerald-950/10 p-6 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#0B3B2E]">
              Key Milestones &amp; Impact
            </h3>
            <Checklist items={member.achievements} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { TEAM_PAGE_CONTENT } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillButton } from "@/components/ui/PillButton";

export const metadata = {
  title: "Our Team | AgriVanta",
  description:
    "Meet the soil scientists, IoT engineers, drone roboticists, and field agronomists powering AgriVanta.",
};

export default function TeamPage() {
  const { pageTitle, eyebrow, heading, description, members } = TEAM_PAGE_CONTENT;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              description={description}
              className="max-w-3xl"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {members.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 70}>
                <div className="group card-smooth bg-white rounded-3xl overflow-hidden border border-emerald-950/10 hover:border-[#E08E26] hover:shadow-xl h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061D17]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E08E26] text-white">
                      {member.department}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5 flex-1">
                    <h2 className="font-display font-bold text-xl text-[#0B3B2E] group-hover:text-[#E08E26] transition-colors">
                      {member.name}
                    </h2>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {member.role}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150} className="pt-4 text-center">
            <PillButton href="/careers" label="Join Our Team" variant="gold" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

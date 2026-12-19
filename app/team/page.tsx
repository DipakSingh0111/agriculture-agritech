import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { TeamGridSection } from "@/components/sections/TeamGridSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Our Team | AgriVanta",
  description:
    "Meet the soil scientists, IoT engineers, drone roboticists, and field agronomists powering AgriVanta.",
};

export default function TeamPage() {
  const teamData = sectionsData.Team?.variants?.AgriVantaTeam1;
  if (!teamData) return null;

  return (
    <div>
      <PageHero
        title={teamData.pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
      />
      <TeamGridSection data={teamData} />
      <CtaBanner data={sectionsData.CtaBanner?.variants?.AgriVantaCtaBanner1} />
    </div>
  );
}

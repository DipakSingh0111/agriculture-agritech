import React from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { TeamDetailProfileSection } from "@/components/sections/TeamDetailProfileSection";
import { TeamDetailBioSection } from "@/components/sections/TeamDetailBioSection";

export async function generateStaticParams() {
  const members = sectionsData.Team?.variants?.AgriVantaTeam1?.members ?? [];
  return members.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const members = sectionsData.Team?.variants?.AgriVantaTeam1?.members ?? [];
  const member = members.find((m) => m.slug === slug);
  if (!member) {
    return { title: "Our Team | AgriVanta" };
  }
  return {
    title: `${member.name} — ${member.role} | AgriVanta`,
    description: member.bio,
  };
}

export default async function TeamMemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const members = sectionsData.Team?.variants?.AgriVantaTeam1?.members ?? [];
  const member = members.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  return (
    <div>
      <PageHero
        title={member.name}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Team", href: "/team" },
          { label: member.name },
        ]}
      />
      <TeamDetailProfileSection data={member} />
      <TeamDetailBioSection data={member} />
    </div>
  );
}

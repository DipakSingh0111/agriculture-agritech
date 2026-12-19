import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { ServiceDetailOverviewSection } from "@/components/sections/ServiceDetailOverviewSection";
import { ServiceDetailWorkflowSection } from "@/components/sections/ServiceDetailWorkflowSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateStaticParams() {
  const services = sectionsData.Services?.variants?.AgriVantaServices1?.services ?? [];
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const services = sectionsData.Services?.variants?.AgriVantaServices1?.services ?? [];
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service | AgriVanta" };
  }
  return {
    title: `${service.title} | AgriVanta`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const services = sectionsData.Services?.variants?.AgriVantaServices1?.services ?? [];
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div>
      <PageHero
        title={service.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />
      <ServiceDetailOverviewSection data={service} />
      <ServiceDetailWorkflowSection data={service} />
      <CtaBanner data={sectionsData.CtaBanner?.variants?.AgriVantaCtaBanner1} />
    </div>
  );
}

import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogGridWithPagination } from "@/components/sections/BlogGridWithPagination";

export const metadata = {
  title: "Our Blog | AgriVanta",
  description:
    "Field research, precision irrigation playbooks, and regenerative agronomy insights from AgriVanta.",
};

export default function BlogPage() {
  const blogVariant = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1;
  const blogPage = blogVariant?.page;
  const INSIGHTS_DATA = blogVariant?.posts ?? [];
  if (!blogPage) return null;
  const { pageTitle, eyebrow, heading, description } = blogPage;

  return (
    <div>
      <PageHero
        title={pageTitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Blog" }]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              description={description}
            />
          </Reveal>

          <BlogGridWithPagination posts={INSIGHTS_DATA} postsPerPage={3} />
        </div>
      </section>
    </div>
  );
}

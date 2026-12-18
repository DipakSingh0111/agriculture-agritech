import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { BLOG_PAGE_CONTENT, INSIGHTS_DATA } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogGridWithPagination } from "@/components/sections/BlogGridWithPagination";

export const metadata = {
  title: "Our Blog | AgriVanta",
  description:
    "Field research, precision irrigation playbooks, and regenerative agronomy insights from AgriVanta.",
};

export default function BlogPage() {
  const { pageTitle, eyebrow, heading, description } = BLOG_PAGE_CONTENT;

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

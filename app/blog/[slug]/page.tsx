import React from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { BlogDetailIntroSection } from "@/components/sections/BlogDetailIntroSection";
import { BlogDetailContentSection } from "@/components/sections/BlogDetailContentSection";

export async function generateStaticParams() {
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Blog | AgriVanta" };
  }
  return {
    title: `${post.title} | AgriVanta Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = sectionsData.BlogNews?.variants?.AgriVantaBlogNews1?.posts ?? [];
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <PageHero
        title={post.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Blog", href: "/blog" },
          { label: post.category },
        ]}
      />
      <BlogDetailIntroSection data={post} />
      <BlogDetailContentSection data={post} />
    </div>
  );
}

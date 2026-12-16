import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Hero from "@/components/sections/hero/Hero";
import HeroSkeleton from "@/components/sections/hero/HeroSkeleton";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  sanityFetchStaticParams,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { buildMetadata } from "@/sanity/metadata";
import { SERVICE_QUERY, SLUGS_BY_TYPE_QUERY } from "@/sanity/queries";
import { PageBuilder } from "@/components/sanity/page-builder/PageBuilder";

export async function generateStaticParams() {
  const { data } = await sanityFetchStaticParams({
    query: SLUGS_BY_TYPE_QUERY,
    params: { type: "service" },
  });
  return data.length ? data : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const [{ slug }, { perspective }] = await Promise.all([params, getDynamicFetchOptions()]);
  const { data } = await sanityFetchMetadata({
    query: SERVICE_QUERY,
    params: { slug },
    perspective,
  });
  return buildMetadata(data?.seo);
}

// `params` is URL data, so it's read inside <Suspense>: the layout, header and
// footer stay in the App Shell that all links to this route share, and
// navigation is instant. Menu links use `prefetch`, which loads this page's
// cached content before the click, so the fallback rarely shows. On a direct
// visit, pages from generateStaticParams have the content in their static HTML.
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <main>
      <Suspense fallback={<HeroSkeleton />}>
        {renderWithDraftMode(async (options) => {
          const { slug } = await params;
          return <Service slug={slug} {...options} />;
        })}
      </Suspense>
    </main>
  );
}

async function Service({ slug, ...options }: { slug: string } & DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: SERVICE_QUERY, params: { slug }, ...options });
  if (!data) notFound();

  const { title, hero, sections } = data;

  return (
    <>
      <Hero
        chip={title}
        hero={{
          eyebrow: hero?.eyebrow ?? null,
          heading: hero?.heading ?? title,
          body: hero?.body ?? null,
          align: hero?.align ?? null,
          image: hero?.image ?? null,
          links: hero?.links ?? null,
        }}
      />

      <PageBuilder sections={sections} />
    </>
  );
}

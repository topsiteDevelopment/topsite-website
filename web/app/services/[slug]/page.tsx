import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/sections/hero/Hero";
import { toHeroProps } from "@/components/sections/hero/toHeroProps";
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

export const instant = false;

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <main>
      {renderWithDraftMode(async (options) => {
        return <Service params={params} {...options} />;
      })}
    </main>
  );
}

async function Service({
  params,
  ...options
}: { params: Promise<{ slug: string }> } & DynamicFetchOptions) {
  const { slug } = await params;
  const { data } = await cachedSanity({ query: SERVICE_QUERY, params: { slug }, ...options });
  if (!data) notFound();

  const { title, hero, sections } = data;

  return (
    <>
      <Hero chip={title} hero={toHeroProps(hero, title)} />

      <PageBuilder sections={sections} />
    </>
  );
}

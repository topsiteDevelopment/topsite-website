import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Section from "@/components/sections/section/Section";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  sanityFetchStaticParams,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { buildMetadata } from "@/sanity/metadata";
import { PAGE_QUERY, SLUGS_BY_TYPE_QUERY } from "@/sanity/queries";

// Standalone pages (About, Contact, ...): `page` documents in the Studio.

export async function generateStaticParams() {
  const { data } = await sanityFetchStaticParams({
    query: SLUGS_BY_TYPE_QUERY,
    params: { type: "page" },
  });
  return data.length ? data : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const [{ slug }, { perspective }] = await Promise.all([params, getDynamicFetchOptions()]);
  const { data } = await sanityFetchMetadata({ query: PAGE_QUERY, params: { slug }, perspective });
  return buildMetadata(data?.seo);
}

// `params` is URL data, so it's read inside <Suspense>: the layout, header and
// footer stay in the App Shell that all links to this route share, and
// navigation is instant. Menu links use `prefetch`, which loads this page's
// cached content before the click, so the fallback rarely shows. On a direct
// visit, pages from generateStaticParams have the content in their static HTML.
export default function Page({ params }: PageProps<"/[slug]">) {
  return (
    <main>
      <Suspense fallback={<PageSkeleton />}>
        {renderWithDraftMode(async (options) => {
          const { slug } = await params;
          return <PageContent slug={slug} {...options} />;
        })}
      </Suspense>
    </main>
  );
}

async function PageContent({ slug, ...options }: { slug: string } & DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: PAGE_QUERY, params: { slug }, ...options });
  if (!data) notFound();

  // Only the title for now; content fields (hero, sections) come later.
  return (
    <Section top={false} bottom={false} background="background">
      <h1 className="text-4xl font-bold">{data.title}</h1>
    </Section>
  );
}

/** Stands in for the page while it loads: the title's space, as a grey bar. */
function PageSkeleton() {
  return (
    <Section top={false} bottom={false} background="background">
      <div role="status">
        <span className="sr-only">Loading…</span>
        <div
          aria-hidden="true"
          className="h-10 w-64 rounded-full bg-muted motion-safe:animate-pulse"
        />
      </div>
    </Section>
  );
}

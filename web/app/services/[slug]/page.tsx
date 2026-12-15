import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText, stegaClean } from "next-sanity";
import Hero from "@/components/sections/hero/Hero";
import { Link } from "@/components/ui/link/Link";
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
  const { data } = await sanityFetchMetadata({ query: SERVICE_QUERY, params: { slug }, perspective });
  return buildMetadata(data?.seo);
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return renderWithDraftMode(async (options) => {
    const { slug } = await params;
    return <Service slug={slug} {...options} />;
  });
}

async function Service({ slug, ...options }: { slug: string } & DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: SERVICE_QUERY, params: { slug }, ...options });
  if (!data) notFound();

  const { title, summary, hero, body, links } = data;

  return (
    <main>
      {/* Falls back to the service's title and summary where the hero is empty. */}
      <Hero
        chip={title}
        hero={{
          eyebrow: hero?.eyebrow ?? null,
          title: hero?.title ?? title,
          subtitle: hero?.subtitle ?? summary,
          image: hero?.image ?? null,
          links: hero?.links ?? null,
        }}
      />

      {body?.length ? (
        <div className="prose mx-auto max-w-3xl p-8">
          <PortableText value={body} />
        </div>
      ) : null}

      {links?.length ? (
        <div className="flex justify-center gap-4 p-8">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link._key}
                href={link.href}
                variant={stegaClean(link.variant) ?? "primary"}
                size="lg"
              >
                {link.label}
              </Link>
            ) : null,
          )}
        </div>
      ) : null}
    </main>
  );
}

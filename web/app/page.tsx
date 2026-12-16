import type { Metadata } from "next";
import Hero from "@/components/sections/hero/Hero";
import { RichText } from "@/components/sanity/rich-text/RichText";
import { buildMetadata } from "@/sanity/metadata";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { HOME_PAGE_QUERY } from "@/sanity/queries";

export async function generateMetadata(): Promise<Metadata> {
  const { perspective } = await getDynamicFetchOptions();
  const { data } = await sanityFetchMetadata({ query: HOME_PAGE_QUERY, perspective });
  return buildMetadata(data?.seo);
}

export default function Home() {
  return renderWithDraftMode((options) => <HomeContent {...options} />);
}

async function HomeContent(options: DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: HOME_PAGE_QUERY, ...options });
  if (!data) {
    return <main className="p-8">Create the Home page document in Studio.</main>;
  }

  const { hero, intro, featuredServices } = data;

  return (
    <main>
      {/* Falls back to the document title until the hero is filled in. */}
      <Hero
        hero={{
          eyebrow: hero?.eyebrow ?? null,
          heading: hero?.heading ?? data.title,
          body: hero?.body ?? null,
          align: hero?.align ?? null,
          image: hero?.image ?? null,
          links: hero?.links ?? null,
        }}
      />

      {intro?.length ? (
        <RichText value={intro} className="mx-auto max-w-3xl p-8" />
      ) : null}

      {featuredServices?.length ? (
        <div className="mx-auto grid max-w-5xl gap-6 p-8 md:grid-cols-3">
          {featuredServices.map((service) => (
            <div key={service._id} className="rounded-xl border p-6">
              <h2 className="text-xl font-semibold">{service.title}</h2>
              {service.summary && <p>{service.summary}</p>}
            </div>
          ))}
        </div>
      ) : null}
    </main>
  );
}

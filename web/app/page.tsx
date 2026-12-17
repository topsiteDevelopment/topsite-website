import type { Metadata } from "next";
import Hero from "@/components/sections/hero/Hero";
import { toHeroProps } from "@/components/sections/hero/toHeroProps";
import { RichText } from "@/components/sanity/rich-text/RichText";
import { buildMetadata } from "@/sanity/metadata";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { HOME_PAGE_QUERY, SERVICES_QUERY } from "@/sanity/queries";
import HomeHero from "@/components/sections/hero/homeHero/HomeHero";
import Section from "@/components/sections/section/Section";
import { HeadingBody } from "@/components/sanity/text-content/HeadingBody";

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
  const services = ["SEO", "Websites", "Google Ads", "Social Advertising", "Email Marketing"];
  if (!data) {
    return <main className="p-8">Create the Home page document in Studio.</main>;
  }

  const { hero, intro, featuredServices } = data;

  return (
    <main>
      <HomeHero services={services} />
      <Section top={false} bottom={"right"}>
        <HeadingBody
          heading="Marketing Services"
          align="center"
          body={
            <p>
              We’re a small agency working in the heart of downtown Guelph, helping businesses
              across Ontario get noticed with digital marketing.
            </p>
          }
        />
      </Section>
    </main>
  );
}

import type { Metadata } from "next";
import { buildMetadata } from "@/sanity/metadata";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { HOME_PAGE_QUERY } from "@/sanity/queries";
import HomeHero from "@/components/sections/hero/homeHero/HomeHero";
import { toHeroProps } from "@/components/sections/hero/toHeroProps";
import Section from "@/components/sections/section/Section";
import { Wave } from "@/components/sections/wave/Wave";
import { CtaBanner } from "@/components/sections/cta-banner/CtaBanner";
import { SanityTextContent } from "@/components/sanity/text-content/SanityTextContent";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeCaseStudy } from "@/components/home/HomeCaseStudy";

export async function generateMetadata(): Promise<Metadata> {
  const { perspective } = await getDynamicFetchOptions();
  const { data } = await sanityFetchMetadata({ query: HOME_PAGE_QUERY, perspective });
  return buildMetadata(data?.seo);
}

export default function Home() {
  return renderWithDraftMode((options) => <HomeContent {...options} />);
}

/**
 * The home page: a fixed layout, one band per field of the `homePage` document
 * (not the page builder). This file owns the bands and waves; each `Home*`
 * component renders its content. A section with nothing to show yet is left out.
 */
async function HomeContent(options: DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: HOME_PAGE_QUERY, ...options });
  if (!data) {
    return <main className="p-8">Create the Home page document in Studio.</main>;
  }

  const { title, hero, services, process, caseStudy, cta } = data;
  const serviceNames = (services?.featured ?? []).flatMap((service) =>
    service.title ? [service.title] : [],
  );

  return (
    <main>
      <HomeHero hero={toHeroProps(hero, title)} services={serviceNames} />

      {services && (
        <Section top={false} bottom="right">
          <HomeServices content={services} />
        </Section>
      )}

      {process?.steps?.length ? (
        <Section top={false} bottom={false} background="background">
          <HomeProcess content={process} />
        </Section>
      ) : null}

      {caseStudy && (
        <>
          {/* From white into navy, with the hero's steel and mist ribbons along the curve. */}
          <Wave highlight band="secondary" />
          <Section top={false} bottom={false}>
            <HomeCaseStudy content={caseStudy} />
          </Section>
        </>
      )}

      {cta?.heading && (
        <CtaBanner backdrop={caseStudy ? "primary" : "background"}>
          <SanityTextContent content={cta} />
        </CtaBanner>
      )}
    </main>
  );
}

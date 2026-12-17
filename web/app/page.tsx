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
import { CtaBanner } from "@/components/sections/cta-banner/CtaBanner";
import { ServiceCards } from "@/components/cards/service-card/ServiceCards";
import type { ServiceCardProps } from "@/components/cards/service-card/ServiceCard";
import CompareSlider from "@/components/elements/compareSlider/CompareSlider";

// Static for now; switch to `featuredServices` from the query once the look is final.
const serviceCards: ServiceCardProps[] = [
  { title: "Websites", href: "/services/websites", imageSrc: "/sample.jpeg" },
  { title: "SEO", href: "/services/seo", imageSrc: "/sample.jpeg" },
  { title: "Google Ads", href: "/services/google-ads", imageSrc: "/sample.jpeg" },
  { title: "Email Marketing", href: "/services/email-marketing", imageSrc: "/sample.jpeg" },
  { title: "Social Advertising", href: "/services/social-advertising", imageSrc: "/sample.jpeg" },
];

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
      <Section top={false} bottom={false}>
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
        <div className="mt-12">
          <ServiceCards services={serviceCards} label="Marketing services" />
        </div>
      </Section>


      <Section top={false} bottom={false}>
        <HeadingBody
          heading="Compare Our Work"
          align="center"
          body={
            <p>
              See the difference our marketing services can make for your business.
            </p>
          }
        />
        <div className="mt-12">
          <CompareSlider
            image1="/gaga-portrait-1.jpg"
            image2="/gaga-portrait-2.jpg"
            fit="cover"
            image2Style={{ objectPosition: "20% 75%" }}
          />
        </div>
      </Section>

      <CtaBanner
        heading="Ready to Get Started?"
        body={
          <p>
            Fill out the form with the details we need and we&apos;ll book a short call, confirm
            your package and send a clear quote.
          </p>
        }
        links={[{ label: "Contact for Pricing", href: "/contact", variant: "accent" }]}
      />


    
    </main>
  );
}

import { pathFor } from "@topsite/routes";
import { ServiceCards } from "@/components/cards/service-card/ServiceCards";
import type { ServiceCardProps } from "@/components/cards/service-card/ServiceCard";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import { blurPlaceholder } from "@/sanity/blur";
import { urlFor } from "@/sanity/image";
import type { HomeSection } from "./types";

/** The home page's services: heading and text above a card for each featured service. */
export function HomeServices({ content }: { content: HomeSection<"services"> }) {
  const cards: ServiceCardProps[] = (content.featured ?? []).flatMap((service) => {
    const href = pathFor("service", service.slug);
    if (!href || !service.image?.asset) return [];
    return [
      {
        title: service.title ?? "",
        href,
        description: service.summary ?? undefined,
        imageSrc: urlFor(service.image).width(600).height(800).auto("format").url(),
        blurDataURL: blurPlaceholder(service.image).blurDataURL,
      },
    ];
  });

  return (
    <div className="flex flex-col gap-12">
      <SanityHeadingBody content={content} />
      {cards.length > 0 && <ServiceCards services={cards} label="Marketing services" />}
    </div>
  );
}

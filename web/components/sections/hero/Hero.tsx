import Image from "next/image";
import { stegaClean, type StegaBranded } from "@sanity/client/stega";
import Section from "@/components/sections/section/Section";
import { Chip } from "@/components/ui/chip/Chip";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";

type HeroQueryResult = NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["hero"]>;
export type HeroData = HeroQueryResult | StegaBranded<HeroQueryResult>;

export interface HeroProps {
  hero: HeroData;
  /** Small label above the heading, e.g. the service name. Not part of the hero object. */
  chip?: string | null;
}

/** Top-of-page section: chip, eyebrow, title, subtitle, up to two buttons and an image. */
export default function Hero({ hero, chip }: HeroProps) {
  const { eyebrow, title, subtitle, image, links } = hero;

  return (
    <Section top={false} bottom={false} background="background">
      {/* Two equal columns on desktop; the text is centred vertically against the image. */}
      <div className="grid items-center gap-16 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-8">
          {chip && (
            <Chip className="mb-6" variant="outline">
              {chip}
            </Chip>
          )}
          <div className="flex flex-col gap-4">
            {eyebrow && <p className="text-sm font-semibold text-highlight">{eyebrow}</p>}
            {title && <h1 className="text-4xl font-bold">{title}</h1>}
          </div>
          {subtitle && <p className="">{subtitle}</p>}
          {links?.length ? (
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {links.map((link) =>
                link.href ? (
                  <Link
                    key={link._key}
                    href={link.href}
                    variant={stegaClean(link.variant) ?? "primary"}
                  >
                    {link.label}
                  </Link>
                ) : null,
              )}
            </div>
          ) : null}
        </div>
        {image?.asset && (
          // Height comes from the width (aspect-square), so `fill` has a real box to cover.
          <div className="relative aspect-square w-full max-w-120 md:justify-self-end">
            <Image
              className="rounded-xl object-cover"
              // Same shape as the box; Sanity crops around the editor's hotspot.
              src={urlFor(image).width(1200).height(1200).url()}
              alt={image.alt ?? ""}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              preload
            />
          </div>
        )}
      </div>
    </Section>
  );
}

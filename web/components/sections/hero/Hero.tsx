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
      <div className="flex flex-col items-center gap-20 justify-between md:flex-row">
        <div className="flex flex-col gap-8 md:w-1/2">
          {chip && <Chip>{chip}</Chip>}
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
          <div className="md:w-1/3">
            <Image
              className="rounded-xl  w-auto aspect-square object-cover"
              src={urlFor(image).width(800).height(600).url()}
              alt={image.alt ?? ""}
              width={800}
              height={600}
              preload
            />
          </div>
        )}
      </div>
    </Section>
  );
}

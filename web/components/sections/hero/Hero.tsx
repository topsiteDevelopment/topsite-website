import Image from "next/image";
import type { StegaBranded } from "@sanity/client/stega";
import Section from "@/components/sections/section/Section";
import { Chip } from "@/components/ui/chip/Chip";
import { SanityTextContent } from "@/components/sanity/text-content/SanityTextContent";
import { urlFor } from "@/sanity/image";
import type { HERO_FRAGMENT_RESULT } from "@/sanity.types";

/** A hero as `heroFields` in sanity/queries.ts projects it, on any page. */
export type HeroQueryResult = NonNullable<HERO_FRAGMENT_RESULT>;
export type HeroData = HeroQueryResult | StegaBranded<HeroQueryResult>;

export interface HeroProps {
  hero: HeroData;
  chip?: string | null;
}

/** Top-of-page section: chip, eyebrow, heading, rich text, up to two buttons and an image. */
export default function Hero({ hero, chip }: HeroProps) {
  const { image } = hero;

  return (
    <Section top={false} bottom={false} background="background">
      {/* Two equal columns on desktop; the text is centred vertically against the image. */}
      <div className="grid items-center gap-16 md:grid-cols-2 md:gap-16">
        <SanityTextContent
          content={hero}
          headingLevel={1}
          eyebrow={hero.eyebrow}
          before={
            chip && (
              <Chip className="mb-2" variant="outline">
                {chip}
              </Chip>
            )
          }
        />
        {image?.asset && (
          // Height comes from the width (aspect-square), so `fill` has a real box to cover.
          <div className="relative aspect-square w-full max-w-120 md:justify-self-end">
            <Image
              className="rounded-xl object-cover"
              // Same shape as the box; Sanity crops around the editor's hotspot.
              src={urlFor(image).width(1200).height(1200).url()}
              alt={image.alt ?? ""}
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              preload
            />
          </div>
        )}
      </div>
    </Section>
  );
}

import { SanityTextContent } from "@/components/sanity/text-content/SanityTextContent";
import { Chip } from "@/components/ui/chip/Chip";
import { Wave } from "@/components/sections/wave/Wave";
import { SanityImage } from "@/components/sanity/image/SanityImage";
import type { HeroData } from "@/components/sections/hero/Hero";

export interface HomeHeroProps {
  hero: HeroData;
  /** Service names shown as chips under the heading. */
  services?: readonly string[];
}

/**
 * The home page's hero: full-height navy band with the hero image as a backdrop,
 * the page's `<h1>`, service chips, text and buttons, ending in the large wave.
 */
export default function HomeHero({ hero, services = [] }: HomeHeroProps) {
  const { image } = hero;

  return (
    <section className="relative -mt-20 flex min-h-[clamp(36rem,100svh,64rem)] items-center overflow-hidden bg-navy text-white">
      {image?.asset && (
        <div className="absolute inset-y-0 left-1/2 w-full max-w-625 -translate-x-1/2 min-[2500px]:mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Decorative, under the overlay: no alt text and no blur. A hotspot set in Studio
              replaces the default object-position below. */}
          <SanityImage
            image={image}
            alt=""
            blur={false}
            fill
            sizes="(min-width: 2500px) 2500px, 100vw"
            preload
            className="object-cover object-[100%_60%]"
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/85 md:bg-transparent md:bg-linear-to-r md:from-navy/87 md:to-steel/10"
      />

      {/* pt clears the header; pb clears the wave, which grows with the screen. */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-32 sm:pb-44 lg:pb-64">
        <div className="max-w-2xl">
          <SanityTextContent
            content={hero}
            headingLevel={1}
            eyebrow={hero.eyebrow}
            eyebrowClassName="text-mist"
            headingClassName="text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl"
            afterHeading={
              services.length > 0 && (
                <ul aria-label="Services" className="flex flex-wrap gap-2">
                  {services.map((service) => (
                    <li key={service}>
                      <Chip className="border-white text-white" variant="outline">
                        {service}
                      </Chip>
                    </li>
                  ))}
                </ul>
              )
            }
          />
        </div>
      </div>

      <Wave
        fill="primary"
        band="secondary"
        className="absolute bottom-0 left-0 h-24 sm:h-42 lg:h-48"
      />
    </section>
  );
}

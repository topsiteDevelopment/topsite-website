import Image from "next/image";
import { TextContent } from "@/components/sanity/text-content/TextContent";
import { Chip } from "@/components/ui/chip/Chip";
import { Wave } from "@/components/sections/wave/Wave";

//

interface homeHeroProps {
  services: string[];
}

export default function HomeHero({ services }: homeHeroProps) {
  return (
    <section className="relative -mt-20 flex min-h-[clamp(36rem,100svh,64rem)] items-center overflow-hidden bg-navy text-white">
      <div className="absolute inset-y-0 left-1/2 w-full max-w-625 -translate-x-1/2 min-[2500px]:mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <Image
          src="/HomepageHeroBackdrop.png"
          alt=""
          fill
          sizes="(min-width: 2500px) 2500px, 100vw"
          preload
          className="object-cover object-[100%_60%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/85 md:bg-transparent md:bg-linear-to-r md:from-navy/87 md:to-steel/10"
      />

      {/* pt clears the header; pb clears the wave, which grows with the screen. */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-32 sm:pb-44 lg:pb-64">
        <div className="max-w-2xl">
          <TextContent
            headingLevel={1}
            eyebrow="Visibility for Your Organization"
            eyebrowClassName="text-mist"
            headingClassName="text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl"
            heading="Get the Marketing Services You're After"
            afterHeading={
              <ul aria-label="Services" className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <li key={service}>
                    <Chip className="border-white text-white" variant="outline">
                      {service}
                    </Chip>
                  </li>
                ))}
              </ul>
            }
            body={
              <p className="text-balance">
                We help organizations increase their visibility and reach through tailored marketing
                strategies.
              </p>
            }
            links={[
              { label: "Contact For Pricing", href: "/learn-more", variant: "accent" },
              { label: "See Packages", href: "/packages", variant: "secondary" },
            ]}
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

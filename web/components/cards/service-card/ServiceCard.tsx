import Image from "next/image";
import { Link } from "@/components/ui/link/Link";

export interface ServiceCardProps {
  title: string;
  /** The service's page. The whole card is the link. */
  href: string;
  /** Image URL: a file in /public, or a Sanity image via `urlFor(...).url()`. Decorative: the title names the card. */
  imageSrc: string;
  /** How wide the card is drawn, for picking the image size. Defaults to the widths `ServiceCards` uses. */
  sizes?: string;
  /** The title's heading level: one below the heading the cards sit under. Defaults to 3. */
  headingLevel?: 2 | 3 | 4;
}

/** `ServiceCards`' slide widths: 75% / 45% / a third / a fifth, capped by the 1280px page. */
export const SERVICE_CARD_SIZES =
  "(min-width: 1280px) 256px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, (min-width: 640px) 45vw, 75vw";

/** A photo card for a service: title and arrow over a fade at the bottom. One link, the whole card. */
export function ServiceCard({
  title,
  href,
  imageSrc,
  sizes = SERVICE_CARD_SIZES,
  headingLevel = 3,
}: ServiceCardProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <Link
      href={href}
      variant="nav"
      className="group/card relative block aspect-3/4 overflow-hidden rounded-2xl text-white data-hovered:no-underline"
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-data-hovered/card:scale-105"
      />
      {/* Darkens the bottom so the white title reads on any photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/90 via-navy/40 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
        <Heading className="text-sm font-semibold">{title}</Heading>
        <span
          aria-hidden="true"
          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-transform group-data-hovered/card:translate-x-0.5"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

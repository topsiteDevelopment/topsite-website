import Image from "next/image";
import { Link } from "@/components/ui/link/Link";

export interface ServiceCardProps {
  title: string;
  description?: string;
  href: string;
  imageSrc: string;
  /** A tiny blurred copy (e.g. Sanity's LQIP), shown while the photo loads. */
  blurDataURL?: string;
  sizes?: string;
  headingLevel?: 2 | 3 | 4;
}

/** `ServiceCards`' slide widths: 75% / 45% / a third / a fifth, capped by the 1280px page. */
export const SERVICE_CARD_SIZES =
  "(min-width: 1280px) 256px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, (min-width: 640px) 45vw, 75vw";

/** A photo card for a service: title and arrow over a fade at the bottom, with the description
 * opening below them on hover or focus. One link, the whole card. */
export function ServiceCard({
  title,
  description,
  href,
  imageSrc,
  blurDataURL,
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
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        className="object-cover transition-transform duration-300 group-data-hovered/card:scale-105"
      />
      {/* Darkens the bottom so the white text reads on any photo. The fade is on this
          block itself, so it grows to cover the description when that opens. */}
      <div className="absolute inset-x-0 bottom-0 flex min-h-1/2 flex-col justify-end bg-linear-to-t from-navy/95 via-navy/75 via-50% to-transparent p-4 pt-16">
        <div className="flex w-full items-center justify-between gap-3">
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
        {description && (
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-data-focus-visible/card:grid-rows-[1fr] group-data-hovered/card:grid-rows-[1fr] motion-reduce:transition-none">
            <p className="overflow-hidden text-sm text-white/80 opacity-0 transition-opacity duration-300 group-data-focus-visible/card:opacity-100 group-data-hovered/card:opacity-100 motion-reduce:transition-none">
              <span className="block pt-2">{description}</span>
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}

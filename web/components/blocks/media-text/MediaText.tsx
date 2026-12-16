import Image from "next/image";
import { PortableText } from "next-sanity";
import { stegaClean } from "@sanity/client/stega";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";
import { BlockOf } from "@/components/sanity/page-builder/types";

export interface MediaTextProps {
  block: BlockOf<"mediaText">;
}

/**
 * An image beside a heading, rich text and optional buttons. Content only: the
 * page builder wraps it in a `Section` for the background and waves.
 */
export function MediaText({ block }: MediaTextProps) {
  const { image, heading, body, links } = block;
  // A layout decision, so clean it: in draft mode it may carry stega characters.
  const imageRight = stegaClean(block.imagePosition) === "right";

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
      {image?.asset && (
        <div
          className={`relative aspect-5/3 w-full overflow-hidden rounded-2xl ${
            imageRight ? "md:order-last" : ""
          }`}
        >
          <Image
            className="object-cover"
            src={urlFor(image).width(1000).height(600).url()}
            alt={image.alt ?? ""}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      )}
      <div className="flex flex-col gap-6">
        {heading && <h2 className="text-2xl font-semibold md:text-3xl">{heading}</h2>}
        {body?.length ? (
          <div className="flex flex-col gap-4 text-sm leading-relaxed opacity-90 md:text-base">
            <PortableText value={body} />
          </div>
        ) : null}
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
    </div>
  );
}

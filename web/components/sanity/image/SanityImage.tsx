import { Image, type ImageProps, type SanityImageObject } from "next-sanity/image";
import { blurPlaceholder } from "@/sanity/blur";
import { dataset, projectId } from "@/sanity/env";

/** An image as `imageFields` in sanity/queries.ts projects it: asset, crop, hotspot, alt and `lqip`. */
export interface SanityImageValue extends SanityImageObject {
  lqip?: string | null;
}

export interface SanityImageProps extends Omit<
  ImageProps,
  "src" | "alt" | "projectId" | "dataset" | "placeholder" | "blurDataURL"
> {
  image: SanityImageValue | null | undefined;
  /** Overrides the editor's alt text, e.g. `""` for a decorative backdrop. */
  alt?: string;
  /** Show the LQIP blur while loading. Defaults to true; turn off for icons and logos. */
  blur?: boolean;
}

/**
 * A Sanity image through `next-sanity`'s `Image`: sized by Sanity's CDN for
 * each screen width (no second pass through Next's optimizer), with the Studio
 * crop applied and, with `fill`, positioned around the hotspot. Adds the
 * editor's alt text and the LQIP blur. Renders nothing until an image is set.
 *
 * Takes every other `next/image` prop: `fill` + `sizes` inside a sized box, or
 * `width` (the height follows the image's shape).
 */
export function SanityImage({ image, alt, blur = true, ...props }: SanityImageProps) {
  if (!image?.asset) return null;

  return (
    <Image
      src={image}
      projectId={projectId}
      dataset={dataset}
      alt={alt ?? image.alt ?? ""}
      {...(blur ? blurPlaceholder(image) : {})}
      {...props}
    />
  );
}

import { stegaClean } from "@sanity/client/stega";
/**
 * `next/image` props that show an image's LQIP (`lqip` in the query: a tiny
 * blurred copy Sanity makes on upload) while the real image loads. Spread onto
 * `<Image>`; returns nothing when there's no LQIP. For photos, not icons or logos.
 */
export function blurPlaceholder(image: { lqip?: string | null } | null | undefined) {
  // Cleaned: in draft mode stega characters would break the data URL.
  const lqip = stegaClean(image?.lqip);
  return lqip ? { placeholder: "blur" as const, blurDataURL: lqip } : {};
}

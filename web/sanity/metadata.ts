import type { Metadata } from "next";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "./image";

/**
 * The shape every query's `seo` projection returns (see `seoFields` in
 * queries.ts). Fallbacks are already applied in GROQ, so values here are final.
 */
export interface SeoFields {
  title: string | null;
  description: string | null;
  image: (SanityImageSource & { asset?: unknown }) | null;
  noIndex: boolean;
}

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

/**
 * Turns a query's `seo` object into Next.js metadata. Unset values are left
 * `undefined` so Next inherits them from the layout (title template, default
 * description). Fetch with `sanityFetchMetadata` so the strings are stega-free.
 */
export function buildMetadata(seo: SeoFields | null | undefined): Metadata {
  if (!seo) return {};

  const title = seo.title ?? undefined;
  const description = seo.description ?? undefined;
  const image = seo.image?.asset
    ? urlFor(seo.image).width(OG_WIDTH).height(OG_HEIGHT).fit("crop").url()
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image, width: OG_WIDTH, height: OG_HEIGHT }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
  };
}

/**
 * Favicon links from Site settings' favicon: PNGs cropped square by Sanity, so
 * an editor uploads one image and every size is made from it. Undefined when
 * none is set, so browsers fall back to public/favicon.ico.
 *
 * The URLs include the asset ID, so a new upload gets a new URL and browsers
 * can't keep showing the old icon from their cache.
 */
export function buildIcons(
  favicon: { asset?: unknown } | null | undefined,
): Metadata["icons"] | undefined {
  if (!favicon?.asset) return undefined;
  const png = (size: number) =>
    urlFor(favicon as SanityImageSource)
      .width(size)
      .height(size)
      .fit("crop")
      .format("png");

  return {
    icon: [
      { url: png(32).url(), sizes: "32x32", type: "image/png" },
      { url: png(192).url(), sizes: "192x192", type: "image/png" },
    ],
    // iOS shows transparent areas as black: give the home-screen icon a white background.
    apple: [{ url: png(180).bg("ffffff").url(), sizes: "180x180", type: "image/png" }],
  };
}

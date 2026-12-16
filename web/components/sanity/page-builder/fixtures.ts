// Sample Sanity-shaped data for stories, matching what the queries return.
import type { SERVICE_QUERY_RESULT } from "@/sanity.types";

// The plain (not stega-branded) block, as typegen generates it.
type MediaTextBlock = Extract<
  NonNullable<NonNullable<SERVICE_QUERY_RESULT>["sections"]>[number],
  { _type: "mediaText" }
>;

/** A real asset in the project's dataset; image URLs are built from the ID alone. */
export const sampleImage: NonNullable<MediaTextBlock["image"]> = {
  _type: "accessibleImage",
  asset: {
    _ref: "image-bd229009f3ea800f810021a3d786851014c243cf-1200x1600-png",
    _type: "reference",
  },
  hotspot: null,
  crop: null,
  alt: "Analytics dashboard showing campaign reach",
};

/** One plain paragraph of Portable Text. */
export function paragraph(key: string, text: string) {
  return {
    _type: "block" as const,
    _key: key,
    style: "normal" as const,
    markDefs: [],
    children: [{ _type: "span" as const, _key: `${key}-span`, text, marks: [] }],
  };
}

export const sampleMediaText: MediaTextBlock = {
  _key: "what-is",
  _type: "mediaText",
  settings: { background: "primary", top: "left", bottom: "left" },
  image: sampleImage,
  imagePosition: "left",
  heading: "What is Social Advertising?",
  body: [
    paragraph(
      "p1",
      "Social advertising is paid advertising on Facebook and Instagram. We run it for awareness, which means putting your business in front of more people. We set up your ads, manage them every month and report on what we did and measured.",
    ),
  ],
  links: null,
};

// Sample Sanity-shaped data for stories, matching what the queries return.
import type { SERVICE_QUERY_RESULT } from "@/sanity.types";

// The plain (not stega-branded) blocks, as typegen generates them.
type QueryBlock = NonNullable<NonNullable<SERVICE_QUERY_RESULT>["sections"]>[number];
type MediaTextBlock = Extract<QueryBlock, { _type: "mediaText" }>;
type IconCardGridBlock = Extract<QueryBlock, { _type: "iconCardGrid" }>;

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

/** One bullet-list item of Portable Text, optionally starting with bold words. */
export function bulletItem(key: string, text: string, boldLead?: string) {
  const spans = [
    ...(boldLead ? [{ _type: "span" as const, _key: `${key}-b`, text: boldLead, marks: ["strong"] }] : []),
    { _type: "span" as const, _key: `${key}-span`, text, marks: [] },
  ];
  return {
    _type: "block" as const,
    _key: key,
    style: "normal" as const,
    listItem: "bullet" as const,
    level: 1,
    markDefs: [],
    children: spans,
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
  align: "left",
};

/** A plain image (no alt field), as an icon card's icon. Same asset as `sampleImage`. */
const sampleIcon: NonNullable<NonNullable<IconCardGridBlock["cards"]>[number]["icon"]> = {
  _type: "image",
  asset: sampleImage.asset,
  hotspot: null,
  crop: null,
  alt: null,
};

export const sampleIconCardGrid: IconCardGridBlock = {
  _key: "why-us",
  _type: "iconCardGrid",
  columns: 3,
  footer: null,
  settings: { background: "background", top: "none", bottom: "none" },
  heading: "Why work with us?",
  body: [
    paragraph(
      "p1",
      "We manage your ads every month, so you can get on with running your business.",
    ),
  ],
  align: "left",
  cards: [
    {
      _key: "setup",
      icon: sampleIcon,
      title: "Set up for you",
      description: "We build your campaigns, audiences and ads from scratch.",
    },
    {
      _key: "managed",
      icon: sampleIcon,
      title: "Managed monthly",
      description: "We adjust budgets and creative as results come in.",
    },
    {
      _key: "reports",
      icon: sampleIcon,
      title: "Clear reports",
      description: "Every month you see what we did and what it achieved.",
    },
  ],
};

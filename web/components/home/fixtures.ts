// Sample home page content for stories, shaped like HOME_PAGE_QUERY's result.
import { paragraph, sampleImage } from "@/components/sanity/page-builder/fixtures";
import type { HomePageData } from "./types";

type Section<K extends keyof HomePageData> = NonNullable<HomePageData[K]>;

const stepDescription =
  "A quick call to confirm we’re the right fit and agree on what’s included, so the scope is settled before any work starts.";

export const sampleHero: Section<"hero"> = {
  eyebrow: "Visibility for Your Organization",
  heading: "Get the Marketing Services You’re After",
  body: [
    paragraph(
      "hero",
      "We help organizations increase their visibility and reach through tailored marketing strategies.",
    ),
  ],
  align: "left",
  links: [
    { _key: "pricing", label: "Contact For Pricing", variant: "accent", href: "/contact" },
    { _key: "packages", label: "See Packages", variant: "secondary", href: "/packages" },
  ],
  image: sampleImage,
};

export const sampleServiceNames = [
  "SEO",
  "Websites",
  "Google Ads",
  "Social Advertising",
  "Email Marketing",
];

export const sampleServices: Section<"services"> = {
  heading: "Marketing Services",
  body: [
    paragraph(
      "services",
      "We’re a small agency working in the heart of downtown Guelph, helping businesses across Ontario get noticed with digital marketing.",
    ),
  ],
  align: "center",
  featured: sampleServiceNames.map((title) => ({
    _id: title,
    title,
    slug: title.toLowerCase().replaceAll(" ", "-"),
    summary: `${title} with a set scope and a clear monthly report.`,
    image: sampleImage,
  })),
};

export const sampleProcess: Section<"process"> = {
  heading: "How We Work",
  body: null,
  align: "center",
  steps: ["Request", "Short Call", "Audit", "Quarter Plan", "Monthly Report"].map((title) => ({
    _key: title,
    title,
    description:
      title === "Request"
        ? "Tell us which services you need with a short form fill."
        : stepDescription,
    icon: null,
  })),
};

export const sampleCaseStudy: Section<"caseStudy"> = {
  heading: "MANTECH Website: Before and After",
  body: [
    paragraph(
      "case-study",
      "We build clean, well-organized sites from your content and brand, with a clear page structure and simple navigation.",
    ),
  ],
  align: "center",
  before: {
    image: { ...sampleImage, alt: "The old site" },
    caption:
      "Content was spread across too many pages in a cluttered layout. Visitors had to hunt for the right analyzer.",
  },
  after: {
    image: { ...sampleImage, alt: "The new site" },
    caption:
      "Content is consolidated and easy to navigate. Visitors can quickly find the right analyzer.",
  },
};

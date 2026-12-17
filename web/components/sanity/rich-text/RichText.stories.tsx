import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { bulletItem, paragraph, sampleImage } from "@/components/sanity/page-builder/fixtures";
import { RichText } from "./RichText";

const whoPays = [
  bulletItem("fee", " covers the work on the checklist above.", "Our fee"),
  bulletItem("spend", " is paid by you directly to Meta, separate from our fee.", "Ad spend"),
  bulletItem(
    "account",
    " is yours. You own it, and you can see what's being spent at all times.",
    "The ad account",
  ),
];

/** A block in one of the heading or quote styles. */
function styled(style: "h2" | "h3" | "h4" | "blockquote", key: string, text: string) {
  return { ...paragraph(key, text), style };
}

/** A paragraph with one link in it, as the query returns it (href resolved). */
function withLink(key: string, before: string, label: string, href: string | null) {
  return {
    ...paragraph(key, before),
    markDefs: [{ _type: "link" as const, _key: `${key}-link`, href }],
    children: [
      { _type: "span" as const, _key: `${key}-a`, text: before, marks: [] },
      { _type: "span" as const, _key: `${key}-b`, text: label, marks: [`${key}-link`] },
      { _type: "span" as const, _key: `${key}-c`, text: ".", marks: [] },
    ],
  };
}

const meta = preview.meta({
  component: RichText,
  tags: ["autodocs"],
  // It sets no colour or width of its own: on the page it sits in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: {
    value: [
      paragraph("p1", "Social advertising is paid advertising on Facebook and Instagram."),
      paragraph("p2", "Ad spend is paid directly to Meta, so you always see what's spent."),
    ],
  },
});

export const Paragraphs = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/paid advertising on Facebook/)).toBeVisible();
    await expect(canvas.getByText(/paid directly to Meta/)).toBeVisible();
  },
});

export const BulletList = meta.story({
  // Lists keep their markers: Tailwind's base styles remove them from every ul.
  args: { value: whoPays },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole("list")).listStyleType).toBe("disc");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByText("Our fee").tagName).toBe("STRONG");
  },
});

export const NumberedList = meta.story({
  args: {
    value: whoPays.map((item) => ({ ...item, listItem: "number" as const })),
  },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole("list")).listStyleType).toBe("decimal");
  },
});

export const ParagraphThenList = meta.story({
  args: {
    value: [paragraph("intro", "Here's who pays for what:"), ...whoPays],
  },
});

export const CenteredList = meta.story({
  // Centred text: the markers sit inside the lines, so they stay next to the text.
  args: { value: whoPays, centered: true, className: "text-center" },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole("list")).listStylePosition).toBe("inside");
  },
});

export const Headings = meta.story({
  args: {
    value: [
      styled("h2", "h2", "How we run your ads"),
      paragraph("p1", "We set up your campaigns and manage them every month."),
      styled("h3", "h3", "Setup"),
      paragraph("p2", "Accounts, tracking, audiences and the first ads."),
      styled("h4", "h4", "What we need from you"),
      paragraph("p3", "Images or video, and access to your Meta Business account."),
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "How we run your ads" }),
    ).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 3, name: "Setup" })).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 4, name: "What we need from you" }),
    ).toBeVisible();
    // Headings are back to their own size (Tailwind's base styles reset them to body size).
    const h2Size = parseFloat(getComputedStyle(canvas.getByRole("heading", { level: 2 })).fontSize);
    const bodySize = parseFloat(
      getComputedStyle(canvas.getByText(/set up your campaigns/)).fontSize,
    );
    await expect(h2Size).toBeGreaterThan(bodySize);
  },
});

export const Quote = meta.story({
  args: {
    value: [
      paragraph("p1", "Here's what one client said after three months:"),
      styled("blockquote", "q", "We finally know what our ad spend is doing."),
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/know what our ad spend/).closest("blockquote")).not.toBeNull();
  },
});

export const Links = meta.story({
  args: {
    value: [
      withLink("internal", "Read more about ", "our packages", "/packages"),
      withLink(
        "external",
        "Ad spend is paid directly to ",
        "Meta",
        "https://www.facebook.com/business",
      ),
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "our packages" })).toHaveAttribute(
      "href",
      "/packages",
    );
    await expect(canvas.getByRole("link", { name: "Meta" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/business",
    );
  },
});

export const LinkWithoutDestination = meta.story({
  // A link not finished in Studio (no page or URL yet) renders as plain text.
  args: { value: [withLink("draft", "Read more about ", "our packages", null)] },
  play: async ({ canvas }) => {
    // The label is a bare text node now (no <a> around it), so match the whole
    // paragraph: getByText only matches elements, by their full text.
    await expect(canvas.getByText("Read more about our packages.")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
});

export const WithImage = meta.story({
  args: {
    value: [
      paragraph("p1", "Every month you get a report like this one."),
      { ...sampleImage, _key: "img" },
      paragraph("p2", "It shows reach, clicks and what each result cost."),
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: sampleImage.alt! })).toBeVisible();
  },
});

export const OnNavy = meta.story({
  // No colours of its own: headings, quote rule and link underlines follow the Section.
  args: {
    value: [
      styled("h2", "h2", "How we run your ads"),
      withLink("internal", "Read more about ", "our packages", "/packages"),
      styled("blockquote", "q", "We finally know what our ad spend is doing."),
      ...whoPays,
    ],
  },
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { MediaText } from "./MediaText";
import { paragraph, sampleMediaText } from "@/components/sanity/page-builder/fixtures";

const meta = preview.meta({
  component: MediaText,
  // Blocks are content only; on the page, PageBuilder wraps each in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { block: sampleMediaText },
});

export const ImageLeft = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "What is Social Advertising?" }),
    ).toBeVisible();
    await expect(canvas.getByRole("img", { name: sampleMediaText.image!.alt! })).toBeVisible();
  },
});

export const ImageRight = meta.story({
  args: { block: { ...sampleMediaText, imagePosition: "right" } },
});

export const LargeImage = meta.story({
  // A wide 2:1 image taking about 60% of the row.
  args: { block: { ...sampleMediaText, imageSize: "large" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img").closest(".aspect-2\\/1")).not.toBeNull();
  },
});

export const SmallImage = meta.story({
  // A square image taking about a third of the row.
  args: { block: { ...sampleMediaText, imageSize: "small", imagePosition: "right" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img").closest(".aspect-square")).not.toBeNull();
  },
});

export const WithButtons = meta.story({
  args: {
    block: {
      ...sampleMediaText,
      links: [
        { _key: "contact", label: "Contact for Pricing", variant: "accent", href: "/contact" },
        { _key: "packages", label: "See packages", variant: "secondary", href: "/packages" },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Contact for Pricing" })).toHaveAttribute(
      "href",
      "/contact",
    );
  },
});

export const Centered = meta.story({
  // Text alignment: Centre. The heading, text and buttons centre in their column.
  args: {
    block: {
      ...sampleMediaText,
      align: "center",
      links: [
        { _key: "contact", label: "Contact for Pricing", variant: "accent", href: "/contact" },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 }).closest(".text-center")).not.toBeNull();
  },
});

export const SeveralParagraphs = meta.story({
  args: {
    block: {
      ...sampleMediaText,
      body: [
        ...sampleMediaText.body!,
        paragraph("p2", "Ad spend is paid directly to Meta, so you always see what's spent."),
      ],
    },
  },
});

export const WithoutImage = meta.story({
  // An image is required in Studio, but drafts can be incomplete: the text still renders.
  args: { block: { ...sampleMediaText, image: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
  },
});

export const OnWhite = meta.story({
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { TextBlock } from "./TextBlock";
import { paragraph, sampleTextBlock } from "@/components/sanity/page-builder/fixtures";

const meta = preview.meta({
  component: TextBlock,
  // Blocks are content only; on the page, PageBuilder wraps each in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="primary" top="left" bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { block: sampleTextBlock },
});

export const CallToAction = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Ready to Get Started?" }),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Contact for Pricing" })).toHaveAttribute(
      "href",
      "/contact",
    );
  },
});

export const TwoButtons = meta.story({
  args: {
    block: {
      ...sampleTextBlock,
      links: [
        ...sampleTextBlock.links!,
        { _key: "packages", label: "See packages", variant: "secondary", href: "/packages" },
      ],
    },
  },
});

export const LeftAligned = meta.story({
  args: {
    block: {
      ...sampleTextBlock,
      align: "left",
      body: [
        ...sampleTextBlock.body!,
        paragraph("p2", "Ad spend is paid directly to Meta, so you always see what's spent."),
      ],
    },
  },
});

export const WithoutButtons = meta.story({
  args: { block: { ...sampleTextBlock, links: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
});

export const UnfinishedButton = meta.story({
  // A button with no destination yet is skipped, not rendered broken.
  args: {
    block: {
      ...sampleTextBlock,
      links: [{ _key: "contact", label: "Contact for Pricing", variant: "accent", href: null }],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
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

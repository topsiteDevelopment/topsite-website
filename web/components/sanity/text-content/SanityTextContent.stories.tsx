import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { paragraph } from "@/components/sanity/page-builder/fixtures";
import { SanityTextContent, type TextContentData } from "./SanityTextContent";

// Shape matches what `textContentFields` returns from Sanity.
const content: TextContentData = {
  heading: "Get your business in front of more people",
  body: [paragraph("p1", "Paid Facebook and Instagram campaigns, planned and run for you.")],
  align: "left",
  links: [
    { _key: "contact", label: "Contact for pricing", variant: "accent", href: "/contact" },
    { _key: "packages", label: "See packages", variant: "secondary", href: "/services/packages" },
  ],
};

const meta = preview.meta({
  component: SanityTextContent,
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
  args: { content },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Contact for pricing" })).toHaveAttribute(
      "href",
      "/contact",
    );
    await expect(canvas.getByRole("link", { name: "See packages" })).toHaveAttribute(
      "href",
      "/services/packages",
    );
  },
});

export const Centered = meta.story({
  // Heading, text and buttons all centre together.
  args: { content: { ...content, align: "center" } },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Contact for pricing" });
    await expect(link.parentElement).toHaveClass("justify-center");
  },
});

export const SingleButton = meta.story({
  args: { content: { ...content, links: [content.links![0]] } },
});

export const NoButtons = meta.story({
  // Same as SanityHeadingBody when there are no buttons.
  args: { content: { ...content, links: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
});

export const LinkWithoutDestination = meta.story({
  // An editor added a button but never picked a page; it is skipped, not rendered broken.
  args: {
    content: {
      ...content,
      links: [
        content.links![0],
        { _key: "broken", label: "Unfinished link", variant: "primary", href: null },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Contact for pricing" })).toBeVisible();
    await expect(canvas.queryByText("Unfinished link")).not.toBeInTheDocument();
  },
});

export const OnNavy = meta.story({
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

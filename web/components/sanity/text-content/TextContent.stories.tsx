import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { TextContent } from "./TextContent";

// Plain props, no Sanity: e.g. building a section statically before wiring it to Studio.
const meta = preview.meta({
  component: TextContent,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: {
    heading: "Get your business in front of more people",
    body: "Paid Facebook and Instagram campaigns, planned and run for you.",
    links: [
      { label: "Contact for pricing", href: "/contact", variant: "accent" },
      { label: "See packages", href: "/services/packages", variant: "secondary" },
    ],
  },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Contact for pricing" })).toHaveAttribute(
      "href",
      "/contact",
    );
  },
});

export const PageHeading = meta.story({
  name: "Page heading (level 1, eyebrow, centred)",
  args: { headingLevel: 1, eyebrow: "Social advertising", align: "center" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "See packages" }).parentElement).toHaveClass(
      "justify-center",
    );
  },
});

export const AfterHeading = meta.story({
  name: "Content between heading and body",
  args: {
    afterHeading: (
      <p className="text-sm font-semibold">Anything goes here: a badge, a rating, an image</p>
    ),
  },
});

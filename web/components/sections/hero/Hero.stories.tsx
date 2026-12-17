import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Hero, { type HeroData } from "./Hero";
import { paragraph } from "@/components/sanity/page-builder/fixtures";

// Shapes match what `heroFields` returns from Sanity (see HeroData).
const baseHero: HeroData = {
  eyebrow: "Social advertising",
  heading: "Get your business in front of more people",
  body: [paragraph("sub", "Paid Facebook and Instagram campaigns, planned and run for you.")],
  align: "left",
  image: null,
  links: [
    { _key: "contact", label: "Contact for pricing", variant: "accent", href: "/contact" },
    { _key: "packages", label: "See packages", variant: "secondary", href: "/services/packages" },
  ],
};

// A real asset from the project's dataset; the image URL is built from the ID.
const sanityImage: HeroData["image"] = {
  _type: "accessibleImage",
  asset: {
    _ref: "image-bd229009f3ea800f810021a3d786851014c243cf-1200x1600-png",
    _type: "reference",
  },
  hotspot: null,
  crop: null,
  alt: "Cocktail shaker on a bar counter",
  lqip: null,
};

const meta = preview.meta({
  component: Hero,
  // Sections run edge to edge on the page, so show them without the canvas padding.
  parameters: { layout: "fullscreen" },
  args: { hero: baseHero },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1, name: baseHero.heading! })).toBeVisible();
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

export const WithChip = meta.story({
  // Service pages pass the service name as the chip.
  args: { chip: "Social Advertising" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Social Advertising", { selector: "span" })).toBeVisible();
  },
});

export const WithImage = meta.story({
  args: { hero: { ...baseHero, image: sanityImage } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: sanityImage!.alt! })).toBeInTheDocument();
  },
});

export const HeadingOnly = meta.story({
  args: {
    hero: {
      eyebrow: null,
      heading: baseHero.heading,
      body: null,
      align: null,
      image: null,
      links: null,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
});

export const Centered = meta.story({
  // Heading, text and buttons centred in their column (Text alignment: Centre).
  args: { hero: { ...baseHero, align: "center" }, chip: "Social Advertising" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 }).closest(".text-center")).not.toBeNull();
  },
});

export const SingleButton = meta.story({
  args: { hero: { ...baseHero, links: [baseHero.links![0]] } },
});

export const PrimaryButtonStyle = meta.story({
  name: "Primary button style",
  args: {
    hero: {
      ...baseHero,
      links: [{ _key: "start", label: "Get started", variant: "primary", href: "/contact" }],
    },
  },
});

export const LinkWithoutDestination = meta.story({
  // An editor added a button but never picked a page; it is skipped, not rendered broken.
  args: {
    hero: {
      ...baseHero,
      links: [
        { _key: "ok", label: "Contact for pricing", variant: "accent", href: "/contact" },
        { _key: "broken", label: "Unfinished link", variant: "primary", href: null },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Contact for pricing" })).toBeVisible();
    await expect(canvas.queryByText("Unfinished link")).not.toBeInTheDocument();
  },
});

export const NarrowWithWrappedButtons = meta.story({
  name: "Narrow (buttons wrap)",
  // On a phone the two buttons stack; they should sit close together, not 48px apart.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import type { ServiceCardProps } from "./ServiceCard";
import { ServiceCards } from "./ServiceCards";

const titles = ["Websites", "SEO", "Google Ads", "Email Marketing", "Social Advertising"];

const services: ServiceCardProps[] = titles.map((title) => ({
  title,
  href: `/services/${title.toLowerCase().replaceAll(" ", "-")}`,
  imageSrc: "/sample.jpeg",
}));

const meta = preview.meta({
  component: ServiceCards,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { services, label: "Marketing services" },
});

export default meta;

export const FiveOnDesktop = meta.story({
  name: "Five, desktop (one row)",
  globals: { viewport: { value: "desktop", isRotated: false } },
  play: async ({ canvas }) => {
    // A row, not a carousel: no controls, and no carousel region.
    await expect(canvas.getAllByRole("link")).toHaveLength(5);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
  },
});

export const FiveOnPhone = meta.story({
  name: "Five, phone (carousel)",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Marketing services" })).toBeInTheDocument();
    await expect(canvas.getAllByRole("button", { name: /Go to slide/ }).length).toBeGreaterThan(1);
  },
});

const more: ServiceCardProps[] = [
  ...services,
  { title: "Branding", href: "/services/branding", imageSrc: "/sample.jpeg" },
  { title: "Photography", href: "/services/photography", imageSrc: "/sample.jpeg" },
];

export const MoreThanFive = meta.story({
  name: "More than five, desktop (carousel)",
  // Seven don't fit in a row: it stays a carousel, with arrows.
  globals: { viewport: { value: "desktop", isRotated: false } },
  args: { services: more },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Marketing services" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Next slide" })).toBeVisible();
  },
});

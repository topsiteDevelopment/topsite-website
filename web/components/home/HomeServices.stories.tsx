import preview from "../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { sampleServices } from "./fixtures";
import { HomeServices } from "./HomeServices";

const meta = preview.meta({
  component: HomeServices,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section top={false} bottom="right">
        <Story />
      </Section>
    ),
  ],
  args: { content: sampleServices },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Marketing Services" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /Social Advertising/ })).toHaveAttribute(
      "href",
      "/services/social-advertising",
    );
  },
});

export const UnfinishedService = meta.story({
  // A service with no slug yet gets no card, rather than a broken link.
  args: {
    content: {
      ...sampleServices,
      featured: [
        { ...sampleServices.featured![0], slug: null },
        ...sampleServices.featured!.slice(1),
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link", { name: /^SEO/ })).toBeNull();
  },
});

export const NoServices = meta.story({
  args: { content: { ...sampleServices, featured: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).toBeNull();
  },
});

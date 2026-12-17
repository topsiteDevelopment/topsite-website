import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { sampleHero, sampleServiceNames } from "@/components/home/fixtures";
import HomeHero from "./HomeHero";

const meta = preview.meta({
  component: HomeHero,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { hero: sampleHero, services: sampleServiceNames },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.getByRole("list", { name: "Services" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Contact For Pricing" })).toBeVisible();
  },
});

export const NoServices = meta.story({
  args: { services: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("list", { name: "Services" })).toBeNull();
  },
});

export const NoImage = meta.story({
  // Plain navy behind the text until an image is chosen.
  args: { hero: { ...sampleHero, image: null } },
});

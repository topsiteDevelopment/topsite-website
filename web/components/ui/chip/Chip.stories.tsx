import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { Chip } from "./Chip";

const meta = preview.meta({
  component: Chip,
  tags: ["autodocs"],
  args: { children: "Social Advertising" },
  argTypes: {
    variant: {
      control: "select",
      options: ["outline", "primary", "secondary", "accent", "highlight", "muted"],
    },
  },
});

export const Outline = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Social Advertising")).toBeVisible();
  },
});

export const Primary = meta.story({ args: { variant: "primary" } });

export const Secondary = meta.story({ args: { variant: "secondary" } });

export const Accent = meta.story({ args: { variant: "accent", children: "New" } });

export const Highlight = meta.story({ args: { variant: "highlight", children: "Popular" } });

export const Muted = meta.story({ args: { variant: "muted", children: "Guelph" } });

export const LongLabel = meta.story({
  args: { children: "Search Engine Optimization & Local Listings" },
});

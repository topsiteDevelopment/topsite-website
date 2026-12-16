import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import HeroSkeleton from "./HeroSkeleton";

const meta = preview.meta({
  component: HeroSkeleton,
  // Full width, like the Hero it stands in for.
  parameters: { layout: "fullscreen" },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    // Screen readers hear one "Loading…" status; the grey bars are hidden from them.
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading…");
  },
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { Wave } from "./Wave";

const meta = preview.meta({
  component: Wave,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
});

export default meta;

export const Default = meta.story({
  // Navy below the curve, transparent above.
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");
    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg?.querySelectorAll("path")).toHaveLength(1);
  },
});

export const IntoSteelFromNavy = meta.story({
  name: "Into steel, from navy (CTA banner)",
  args: { fill: "secondary", backdrop: "primary", flip: true },
});

export const WithBand = meta.story({
  name: "With steel band (home hero)",
  args: { fill: "primary", band: "secondary", className: "h-24 sm:h-42 lg:h-48" },
  decorators: [
    (Story) => (
      // Stands in for the hero photo the wave sits on.
      <div className="bg-linear-to-r from-silver to-mist pt-16">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("svg path")).toHaveLength(2);
  },
});

export const WithHighlight = meta.story({
  name: "With band and mist highlight",
  args: { fill: "primary", band: "secondary", highlight: true, className: "h-24 sm:h-42 lg:h-48" },
  decorators: WithBand.input.decorators,
  play: async ({ canvasElement }) => {
    const paths = canvasElement.querySelectorAll("svg path");
    await expect(paths).toHaveLength(3);
    // Drawn first, so it sits behind the band and shows above it.
    await expect(paths[0]).toHaveClass("fill-mist");
  },
});

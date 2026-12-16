import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { paragraph, sampleMediaText } from "./fixtures";
import { PageBuilder } from "./PageBuilder";

const meta = preview.meta({
  component: PageBuilder,
  parameters: { layout: "fullscreen" },
});

export const WavyBandBetweenWhite = meta.story({
  // The design's pattern: white, a navy band with waves top and bottom, white.
  args: {
    sections: [
      {
        ...sampleMediaText,
        _key: "intro",
        heading: "Built for local businesses",
        settings: { background: "background", top: "none", bottom: "none" },
        imagePosition: "right",
      },
      sampleMediaText,
      {
        ...sampleMediaText,
        _key: "how",
        heading: "How it works",
        body: [paragraph("how-p", "We plan, launch and report every month.")],
        settings: { background: "background", top: "none", bottom: "none" },
      },
    ],
  },
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole("heading", { level: 2 });
    await expect(headings.map((h) => h.textContent)).toEqual([
      "Built for local businesses",
      "What is Social Advertising?",
      "How it works",
    ]);
  },
});

export const FlatBands = meta.story({
  args: {
    sections: [
      { ...sampleMediaText, settings: { background: "muted", top: "none", bottom: "none" } },
      {
        ...sampleMediaText,
        _key: "second",
        imagePosition: "right",
        settings: { background: "secondary", top: "none", bottom: "none" },
      },
    ],
  },
});

export const MissingSettings = meta.story({
  // Blocks created before settings existed: white and flat, not broken.
  args: { sections: [{ ...sampleMediaText, settings: null }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
  },
});

export const Empty = meta.story({
  args: { sections: null },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("section")).toBeNull();
  },
});

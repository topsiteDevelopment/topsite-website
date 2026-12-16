import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { MediaTextList } from "./MediaTextList";
import { sampleMediaTextList } from "@/components/sanity/page-builder/fixtures";

const meta = preview.meta({
  component: MediaTextList,
  // Blocks are content only; on the page, PageBuilder wraps each in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { block: sampleMediaTextList },
});

export const ThreeRows = meta.story({
  // Large image left, medium right, small left, as in the design.
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole("heading", { level: 2 });
    await expect(headings.map((h) => h.textContent)).toEqual([
      "How We Run Social Advertising",
      "Setup on Your First Month",
      "Setup Every Month After First Month",
      "What We Need From You:",
    ]);
  },
});

export const OneRow = meta.story({
  args: { block: { ...sampleMediaTextList, rows: sampleMediaTextList.rows!.slice(0, 1) } },
});

export const NoRows = meta.story({
  // Rows are required in Studio, but a draft can be empty: the heading still renders.
  args: { block: { ...sampleMediaTextList, rows: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  },
});

export const OnWhite = meta.story({
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

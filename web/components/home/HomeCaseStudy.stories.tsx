import preview from "../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { sampleCaseStudy } from "./fixtures";
import { HomeCaseStudy } from "./HomeCaseStudy";

const meta = preview.meta({
  component: HomeCaseStudy,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { content: sampleCaseStudy },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider")).toBeVisible();
    await expect(canvas.getByRole("img", { name: "The old site" })).toBeInTheDocument();
    await expect(canvas.getByText(/Content was spread/)).toBeVisible();
  },
});

export const MissingImage = meta.story({
  // The slider needs both images; until then only the text shows.
  args: { content: { ...sampleCaseStudy, after: { image: null, caption: null } } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("slider")).toBeNull();
    await expect(canvas.getByText(/Content was spread/)).toBeVisible();
  },
});

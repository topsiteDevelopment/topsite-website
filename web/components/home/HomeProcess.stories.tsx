import preview from "../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { sampleProcess } from "./fixtures";
import { HomeProcess } from "./HomeProcess";

const meta = preview.meta({
  component: HomeProcess,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section top={false} bottom={false} background="background">
        <Story />
      </Section>
    ),
  ],
  args: { content: sampleProcess },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "How We Work" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
  },
});

export const WithIntro = meta.story({
  args: {
    content: {
      ...sampleProcess,
      body: [
        {
          _type: "block",
          _key: "intro",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "s",
              text: "Five steps from first contact to results.",
              marks: [],
            },
          ],
        },
      ],
    },
  },
});

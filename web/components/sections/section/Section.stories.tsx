import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "./Section";

const meta = preview.meta({
  component: Section,
  tags: ["autodocs"],
  // Sections run edge to edge on the page, so show them without the canvas padding.
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="aspect-5/3 rounded-2xl bg-white/15" />
        <div>
          <h2 className="mb-4 text-3xl font-semibold">What is Social Advertising?</h2>
          <p className="text-sm leading-relaxed opacity-(--body-opacity)">
            Social advertising is paid advertising on Facebook and Instagram. We run it for
            awareness, which means putting your business in front of more people.
          </p>
        </div>
      </div>
    ),
  },
  argTypes: {
    top: { control: "select", options: ["left", "right", false] },
    bottom: { control: "select", options: ["left", "right", false] },
  },
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(2);
  },
});

export const Mirrored = meta.story({
  args: { top: "right", bottom: "right" },
});

export const OpposingCurves = meta.story({
  args: { top: "left", bottom: "right" },
});

export const TopOnly = meta.story({
  args: { bottom: false },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(1);
  },
});

export const NoCurves = meta.story({
  args: { top: false, bottom: false },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(0);
  },
});

export const Secondary = meta.story({
  args: { background: "secondary" },
});

export const MutedWithPrimaryText = meta.story({
  args: { background: "muted", foreground: "primary" },
});

export const WaveOverNavy = meta.story({
  // A steel blue band right after a navy one: its top wave sits on navy, not the page's white.
  render: (args) => (
    <>
      <Section background="primary" top={false} bottom={false}>
        {args.children}
      </Section>
      <Section {...args} background="secondary" top="left" topBackdrop="primary" bottom="left" />
    </>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("svg.bg-primary")).not.toBeNull();
  },
});

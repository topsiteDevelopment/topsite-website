import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import CompareSlider from "./CompareSlider";

const meta = preview.meta({
  component: CompareSlider,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-5xl">
        <Story />
      </div>
    ),
  ],
  args: {
    image1: "/gaga-portrait-1.jpg",
    image2: "/gaga-portrait-2.jpg",
    alt1: "Portrait before the restyle",
    alt2: "Portrait after the restyle",
    image2Style: { objectPosition: "20% 75%" },
    onPositionChange: fn(),
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Before")).toBeVisible();
    await expect(canvas.getByText("After")).toBeVisible();

    const slider = canvas.getByRole("slider");
    await expect(slider).toHaveAttribute("aria-valuenow", "50");

    // Keyboard users move the divider with the arrow keys.
    slider.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(args.onPositionChange).toHaveBeenLastCalledWith(45);
  },
});

export const Contain = meta.story({
  // Whole images, centred, with grey bands at the sides.
  args: { fit: "contain", image2Style: undefined },
});

export const StartPosition = meta.story({
  // The divider starts a quarter of the way in, showing more of the After image.
  args: { defaultPosition: 25 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-valuenow", "25");
  },
});

export const CustomLabels = meta.story({
  args: { label1: "Old site", label2: "New site" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Old site")).toBeVisible();
    await expect(canvas.getByText("New site")).toBeVisible();
  },
});

export const Disabled = meta.story({
  // Dragging is blocked. Note: react-compare-slider still moves the divider with the
  // arrow keys when disabled.
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-disabled", "true");
  },
});

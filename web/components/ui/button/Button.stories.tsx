import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";

const meta = preview.meta({
  component: Button,
  tags: ["autodocs"],
  args: { children: "Contact for Pricing", onPress: fn() },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "accent"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
});

export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Contact for Pricing" });
    await userEvent.click(button);
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({
  args: { variant: "secondary", children: "Social Advertising Packages" },
});

export const Accent = meta.story({
  args: { variant: "accent" },
});

export const Small = meta.story({
  args: { size: "sm" },
});

export const Large = meta.story({
  args: { size: "lg" },
});

export const Disabled = meta.story({
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Contact for Pricing" })).toBeDisabled();
  },
});

// Keyboard focus shows a solid ring; the ring must not be clipped to `outline: none`.
export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Contact for Pricing" });
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("data-focus-visible", "true");
    await expect(getComputedStyle(button).outlineStyle).toBe("solid");
  },
});

export const AllVariants = meta.story({
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Button {...args} variant="accent">
        Contact for Pricing
      </Button>
      <Button {...args} variant="secondary">
        Social Advertising Packages
      </Button>
      <Button {...args} variant="primary">
        Get Started
      </Button>
    </div>
  ),
});

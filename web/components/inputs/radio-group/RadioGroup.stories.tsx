import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { RadioGroup } from "./RadioGroup";

const meta = preview.meta({
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    label: "Have you defined a marketing budget?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    onChange: fn(),
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
  decorators: [
    (Story) => (
      <div className="w-80 rounded-xl bg-[#4A5D79] p-6 text-white">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const no = canvas.getByRole("radio", { name: "No" });
    await userEvent.click(no);
    await expect(no).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith("no");
  },
});

export const Selected = meta.story({
  args: { defaultValue: "yes" },
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
});

export const Invalid = meta.story({
  args: { isRequired: true, errorMessage: "Let us know either way" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radiogroup")).toHaveAccessibleDescription(
      "Let us know either way",
    );
  },
});

export const Disabled = meta.story({
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    for (const radio of canvas.getAllByRole("radio")) await expect(radio).toBeDisabled();
  },
});

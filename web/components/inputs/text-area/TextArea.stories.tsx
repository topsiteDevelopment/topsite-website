import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { TextArea } from "./TextArea";

const meta = preview.meta({
  component: TextArea,
  tags: ["autodocs"],
  args: {
    label: "Message",
    placeholder: "Any other details you would like to include (Optional)",
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-96 rounded-xl bg-[#4A5D79] p-6 text-white">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("textbox", { name: "Message" });
    await userEvent.type(box, "Line one{enter}Line two");
    await expect(args.onChange).toHaveBeenLastCalledWith("Line one\nLine two");
  },
});

export const Tall = meta.story({
  args: { rows: 5 },
});

export const Invalid = meta.story({
  args: { errorMessage: "Keep this under 5000 characters" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  },
});

export const Disabled = meta.story({
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Message" })).toBeDisabled();
  },
});

import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { TextField } from "./TextField";

const meta = preview.meta({
  component: TextField,
  tags: ["autodocs"],
  args: { label: "Company Name", placeholder: "Acme Inc.", onChange: fn() },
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
    const input = canvas.getByRole("textbox", { name: "Company Name" });
    await userEvent.type(input, "Acme");
    await expect(input).toHaveValue("Acme");
    await expect(args.onChange).toHaveBeenLastCalledWith("Acme");
  },
});

export const Required = meta.story({
  args: { isRequired: true },
});

export const WithDescription = meta.story({
  args: { label: "Website", placeholder: "acmeinc.com", description: "Your main domain." },
});

export const Invalid = meta.story({
  args: { isRequired: true, errorMessage: "Enter your company name" },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: /Company Name/ });
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("Enter your company name");
  },
});

export const Filled = meta.story({
  args: { defaultValue: "Acme Inc." },
});

export const Disabled = meta.story({
  args: { isDisabled: true, defaultValue: "Acme Inc." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Company Name" })).toBeDisabled();
  },
});

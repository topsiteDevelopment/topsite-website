import preview from "../../../.storybook/preview";
import { expect, fn, screen, waitFor } from "storybook/test";
import { Select } from "./Select";

const meta = preview.meta({
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "# of Employees",
    options: [
      { id: "1-10", label: "1–10" },
      { id: "11-50", label: "11–50" },
      { id: "51-200", label: "51–200" },
      { id: "201-500", label: "201–500" },
      { id: "500+", label: "500+" },
    ],
    onChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-64 rounded-xl bg-[#4A5D79] p-6 text-white">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Employees/ });
    await expect(trigger).toHaveTextContent("Select one");
    await userEvent.click(trigger);
    // The list renders in a popover outside the story's root.
    await userEvent.click(await screen.findByRole("option", { name: "51–200" }));
    await expect(args.onChange).toHaveBeenCalledWith("51-200");
    await waitFor(() => expect(trigger).toHaveTextContent("51–200"));
  },
});

export const Required = meta.story({
  args: { isRequired: true },
});

export const Selected = meta.story({
  args: { defaultValue: "11-50" },
});

export const Invalid = meta.story({
  args: { isRequired: true, errorMessage: "Select the number of employees" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Select the number of employees")).toBeVisible();
  },
});

export const Disabled = meta.story({
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /Employees/ })).toBeDisabled();
  },
});

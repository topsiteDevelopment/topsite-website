import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { FieldLabel } from "./Field";

/** The label every input uses. The other parts render inside each input's own stories. */
const meta = preview.meta({
  component: FieldLabel,
  tags: ["autodocs"],
  args: { children: "Company Name" },
  decorators: [
    (Story) => (
      <div className="rounded-xl bg-[#4A5D79] p-6 text-white">
        <Story />
      </div>
    ),
  ],
});

export const Optional = meta.story({});

export const Required = meta.story({
  args: { isRequired: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  },
});

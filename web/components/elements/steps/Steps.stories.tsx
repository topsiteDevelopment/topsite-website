import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { Steps, type Step } from "./Steps";

const callDescription =
  "A quick call to confirm we’re the right fit and agree on what’s included, so the scope is settled before any work starts.";

const steps: Step[] = [
  {
    title: "Request",
    description: "Tell us which services you need with a short form fill.",
    iconUrl: "/icon.png",
  },
  { title: "Short Call", description: callDescription, iconUrl: "/icon.png" },
  { title: "Audit", description: callDescription, iconUrl: "/icon.png" },
  { title: "Quarter Plan", description: callDescription, iconUrl: "/icon.png" },
  { title: "Monthly Report", description: callDescription, iconUrl: "/icon.png" },
];

const meta = preview.meta({
  component: Steps,
  tags: ["autodocs"],
  args: { steps },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await expect(canvas.getByText("Step 5")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Monthly Report" })).toBeVisible();
  },
});

export const WithoutIcons = meta.story({
  args: { steps: steps.map(({ title, description }) => ({ title, description })) },
});

export const TitlesOnly = meta.story({
  // The line still runs dot to dot with no descriptions.
  args: { steps: steps.map(({ title, iconUrl }) => ({ title, iconUrl })) },
});

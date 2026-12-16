import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { CardGrid } from "@/components/cards/card-grid/CardGrid";
import { ICON_CARD_ROWS, IconCard } from "./IconCard";

const meta = preview.meta({
  component: IconCard,
  tags: ["autodocs"],
  // It renders an <li> spanning subgrid rows: on the page it sits in a CardGrid.
  decorators: [
    (Story) => (
      <div className="w-80">
        <CardGrid columns={1} rowsPerCard={ICON_CARD_ROWS}>
          <Story />
        </CardGrid>
      </div>
    ),
  ],
  args: {
    title: "Set up for you",
    description: "We build your campaigns, audiences and ads from scratch.",
    iconUrl: "/globe.svg",
  },
});

export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "Set up for you" })).toBeVisible();
    await expect(canvas.getByText(/build your campaigns/)).toBeVisible();
    // Decorative (alt=""), so it has no "img" role to query by.
    await expect(canvasElement.querySelector("img")).toHaveAttribute("alt", "");
  },
});

export const WithoutDescription = meta.story({
  args: { description: null },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/build your campaigns/)).not.toBeInTheDocument();
  },
});

export const WithoutIcon = meta.story({
  args: { iconUrl: null },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelector("img")).toBeNull();
    await expect(canvas.getByRole("heading", { level: 3 })).toBeVisible();
  },
});

export const LongTitle = meta.story({
  args: { title: "Set up for you, from audiences to the first ads" },
});

export const HeadingLevel4 = meta.story({
  // For cards under an <h3>: the title becomes an <h4> but looks the same.
  args: { headingLevel: 4 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 4, name: "Set up for you" })).toBeVisible();
    await expect(canvas.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  },
});

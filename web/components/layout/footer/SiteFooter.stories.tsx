import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { footerFixture, settingsFixture } from "../fixtures";
import { SiteFooter } from "./SiteFooter";

const meta = preview.meta({
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  args: { settings: settingsFixture, menu: footerFixture },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Company" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
    await expect(canvas.getByText("© Topsite")).toBeVisible();
  },
});

// Before the Menus document exists: only the copyright line.
export const NoMenu = meta.story({
  args: { menu: null },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
    await expect(canvas.getByText("© Topsite")).toBeVisible();
  },
});

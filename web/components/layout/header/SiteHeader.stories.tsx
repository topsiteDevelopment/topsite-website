import preview from "../../../.storybook/preview";
import { expect, screen, waitFor } from "storybook/test";
import { headerFixture, settingsFixture } from "../fixtures";
import { SiteHeader } from "./SiteHeader";

const meta = preview.meta({
  component: SiteHeader,
  // Full width, like on the page. appDirectory mocks next/navigation for usePathname.
  parameters: { layout: "fullscreen", nextjs: { appDirectory: true } },
  args: { settings: settingsFixture, menu: headerFixture },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Topsite" })).toHaveAttribute("href", "/");
    await expect(canvas.getByRole("link", { name: "Get a quote" })).toHaveAttribute(
      "href",
      "/contact",
    );
  },
});

// The link for the page you're on is marked as current.
export const CurrentPage = meta.story({
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(canvas.getByRole("link", { name: "Contact" })).not.toHaveAttribute("aria-current");
  },
});

// A group opens as a dropdown with its links. The popover is portalled to
// <body>, outside the canvas, so it's found with `screen`.
export const DropdownOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Services" }));
    const dialog = await screen.findByRole("dialog", { name: "Services" });
    await expect(dialog).toBeVisible();
    await expect(screen.getByRole("link", { name: "Websites" })).toHaveAttribute(
      "href",
      "/services/websites",
    );
  },
});

// Links whose page was deleted (href null) are left out, and a group with none left too.
export const MissingPages = meta.story({
  args: {
    menu: {
      items: [
        { _key: "gone", _type: "navLink", label: "Old page", href: null },
        {
          _key: "empty",
          _type: "navGroup",
          label: "Empty group",
          links: [{ _key: "x", _type: "navLink", label: "Gone too", href: null }],
        },
        { _key: "about", _type: "navLink", label: "About", href: "/about" },
      ],
      cta: null,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Old page")).not.toBeInTheDocument();
    await expect(canvas.queryByText("Empty group")).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "About" })).toBeVisible();
  },
});

// Before the Menus document exists: just the site name.
export const NoMenu = meta.story({
  args: { menu: null },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
  },
});

// Small screens: the "Menu" button shows and hides the items.
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    await expect(canvas.getByRole("button", { name: "Close" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(canvas.getByRole("link", { name: "Social advertising" })).toBeVisible();
  },
});

// Choosing a link in the mobile panel closes it.
export const MobileClosesOnLink = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await userEvent.click(canvas.getByRole("link", { name: "About" }));
    await expect(canvas.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  },
});

// Choosing a link in a dropdown closes it.
export const DropdownClosesOnLink = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Services" }));
    await userEvent.click(await screen.findByRole("link", { name: "Websites" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Services" })).not.toBeInTheDocument(),
    );
  },
});

// On an overlay page at the top: glassy, white text, over the hero photo.
export const OverlayOnPhoto = meta.story({
  args: { overlayPaths: ["/"] },
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/" } } },
  decorators: [
    (Story) => (
      <div className="min-h-48 bg-linear-to-r from-navy to-steel">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).toHaveAttribute("data-overlay");
  },
});

// The same page on another path: solid white, as before.
export const NotAnOverlayPage = meta.story({
  args: { overlayPaths: ["/"] },
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/about" } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).not.toHaveAttribute("data-overlay");
  },
});

import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Link } from "./Link";

const meta = preview.meta({
  component: Link,
  tags: ["autodocs"],
  args: { children: "About us" },
});

export const Internal = meta.story({
  args: { href: "/about" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "About us" });
    await expect(link.tagName).toBe("A");
    await expect(link).toHaveAttribute("href", "/about");
  },
});

// Next.js navigation options are forwarded to next/link and must not leak
// into the DOM as attributes.
export const WithNavigationOptions = meta.story({
  args: { href: "/about", prefetch: false, replace: true, scroll: false },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "About us" });
    await expect(link).toHaveAttribute("href", "/about");
    await expect(link).not.toHaveAttribute("prefetch");
    await expect(link).not.toHaveAttribute("replace");
    await expect(link).not.toHaveAttribute("scroll");
  },
});

export const External = meta.story({
  args: {
    href: "https://react-aria.adobe.com",
    target: "_blank",
    rel: "noopener noreferrer",
    children: "React Aria docs",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "React Aria docs" });
    await expect(link).toHaveAttribute("target", "_blank");
  },
});

export const WithoutHref = meta.story({
  args: { onPress: fn(), children: "Show more" },
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Show more" });
    await expect(link.tagName).toBe("SPAN");
    await userEvent.click(link);
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
});

export const Disabled = meta.story({
  args: { href: "/about", isDisabled: true },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "About us" });
    await expect(link).toHaveAttribute("aria-disabled", "true");
  },
});

// Navigation that should look like a button: still a real <a>, styled as a button.
export const AsButton = meta.story({
  args: { href: "/contact", variant: "accent", children: "Contact for Pricing" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Contact for Pricing" });
    await expect(link.tagName).toBe("A");
    await expect(link).toHaveClass("rounded-full", "bg-accent");
    await expect(link).not.toHaveClass("underline");
  },
});

export const AsSecondaryButton = meta.story({
  args: { href: "/packages", variant: "secondary", children: "Social Advertising Packages" },
});

export const AsLargeButton = meta.story({
  args: { href: "/contact", variant: "primary", size: "lg", children: "Get Started" },
});

// Inline links take the colour of the surrounding text, so they work on dark surfaces.
export const InlineOnDarkSurface = meta.story({
  render: (args) => (
    <p className="bg-primary p-6 text-primary-foreground">
      Read more <Link {...args} /> before you get in touch.
    </p>
  ),
  args: { href: "/about" },
});

export const KeyboardFocus = meta.story({
  args: { href: "/about" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const link = canvas.getByRole("link", { name: "About us" });
    await expect(link).toHaveFocus();
    await expect(getComputedStyle(link).outlineStyle).toBe("solid");
  },
});

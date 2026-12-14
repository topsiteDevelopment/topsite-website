import preview from "../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Link } from "./Link";

const meta = preview.meta({
  component: Link,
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

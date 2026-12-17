import { tv, type VariantProps } from "tailwind-variants";

/**
 * Surfaces: each background paired with the text colour meant to sit on it, so
 * anything painted in a brand colour (a section, a card, a banner) stays readable
 * without extra props. `fill` is for SVG shapes in the same colour, and `ring`
 * sets the focus-ring colour for focusable things inside the surface, so the ring
 * contrasts with the background it sits on.
 */
export const surfaces = {
  primary: {
    bg: "bg-primary",
    fill: "fill-primary",
    text: "text-primary-foreground",
    ring: "[--ring:var(--primary-foreground)]",
  },
  secondary: {
    bg: "bg-secondary",
    fill: "fill-secondary",
    text: "text-secondary-foreground",
    // Full-opacity body text: white at 90% on steel is 4.0:1, below WCAG AA.
    ring: "[--ring:var(--secondary-foreground)] [--body-opacity:1]",
  },
  accent: {
    bg: "bg-accent",
    fill: "fill-accent",
    text: "text-accent-foreground",
    ring: "[--ring:var(--accent-foreground)]",
  },
  muted: { bg: "bg-muted", fill: "fill-muted", text: "text-foreground", ring: "" },
  background: { bg: "bg-background", fill: "fill-background", text: "text-foreground", ring: "" },
} as const;

export type Surface = keyof typeof surfaces;

/** Text colours that can override a surface's default foreground. */
export const textColours = {
  foreground: "text-foreground",
  "primary-foreground": "text-primary-foreground",
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
} as const;

export type TextColour = keyof typeof textColours;

/**
 * Keyboard focus ring shared by every interactive element. React Aria sets
 * `data-focus-visible` only for keyboard focus, so mouse clicks don't show it.
 * The colour comes from `--ring`, which surfaces override (see `surfaces`).
 */
export const focusRing = tv({
  base: "outline-hidden data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-solid data-focus-visible:outline-ring",
});

/** Text link inside running copy. Takes the colour of the text around it. */
export const linkStyles = tv({
  extend: focusRing,
  base: "rounded-xs font-medium underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] data-hovered:decoration-2 data-disabled:cursor-not-allowed data-disabled:no-underline data-disabled:opacity-50",
});

/**
 * Menu item in the header or footer: no underline until hovered, and the link
 * for the current page (`aria-current="page"`) keeps one.
 */
export const navLinkStyles = tv({
  extend: focusRing,
  base: "rounded-xs font-medium decoration-2 underline-offset-8 data-hovered:underline aria-[current=page]:underline",
});

/**
 * Pill button. Used by `Button` (actions) and by `Link` with a button variant
 * (navigation that should look like a button).
 */
export const buttonStyles = tv({
  extend: focusRing,
  // The inset shadow darkens the background on hover/press without touching the
  // text, so one rule works for every variant. The button also grows slightly on
  // hover/press (data-pressed covers touch, where there's no hover), unless the
  // visitor prefers reduced motion. React Aria sets neither on disabled buttons.
  base: "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[box-shadow,scale] data-hovered:shadow-[inset_0_0_0_999px_rgb(0_0_0/0.1)] data-pressed:shadow-[inset_0_0_0_999px_rgb(0_0_0/0.2)] motion-safe:data-hovered:scale-105 motion-safe:data-pressed:scale-105 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  variants: {
    variant: {
      primary: [surfaces.primary.bg, surfaces.primary.text],
      secondary: [surfaces.secondary.bg, surfaces.secondary.text],
      accent: [surfaces.accent.bg, surfaces.accent.text],
    },
    size: {
      sm: "h-9 px-5 text-sm",
      md: "h-11 px-7 text-base",
      lg: "h-13 px-9 text-lg",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

export type ButtonStyleProps = VariantProps<typeof buttonStyles>;
export type ButtonVariant = NonNullable<ButtonStyleProps["variant"]>;
export type ButtonSize = NonNullable<ButtonStyleProps["size"]>;

/**
 * Small pill label: a page or category name, a tag, a status. Not interactive;
 * for something clickable use `Link` or `Button`.
 */
export const chipStyles = tv({
  base: "inline-flex w-fit items-center rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap",
  variants: {
    variant: {
      outline: "border-primary bg-transparent text-primary",
      primary: ["border-transparent", surfaces.primary.bg, surfaces.primary.text],
      secondary: ["border-transparent", surfaces.secondary.bg, surfaces.secondary.text],
      accent: ["border-transparent", surfaces.accent.bg, surfaces.accent.text],
      highlight: "border-transparent bg-highlight text-highlight-foreground",
      muted: ["border-transparent", surfaces.muted.bg, surfaces.muted.text],
    },
  },
  defaultVariants: { variant: "outline" },
});

export type ChipStyleProps = VariantProps<typeof chipStyles>;
export type ChipVariant = NonNullable<ChipStyleProps["variant"]>;

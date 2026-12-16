import preview from "../../../.storybook/preview";
import { expect, waitFor } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { ImageGallery } from "./ImageGallery";
import { paragraph, sampleImageGallery } from "@/components/sanity/page-builder/fixtures";

const images = sampleImageGallery.images!;

const meta = preview.meta({
  component: ImageGallery,
  // Blocks are content only; on the page, PageBuilder wraps each in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { block: sampleImageGallery },
});

export const Default = meta.story({
  // Desktop: a three-column grid, no carousel controls.
  globals: { viewport: { value: "desktop", isRotated: false } },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", {
        level: 2,
        name: "Our Recent Social Advertising Campaign Work",
      }),
    ).toBeVisible();
    await expect(canvas.getAllByRole("img")).toHaveLength(3);
    for (const dot of canvas.getAllByRole("button", { name: /Go to slide/, hidden: true })) {
      await expect(dot).not.toBeVisible();
    }
  },
});

export const OnMobile = meta.story({
  // Phone: the images swipe, with a dot per image.
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("region", { name: sampleImageGallery.heading! })).toBeVisible();
    const second = canvas.getByRole("button", { name: "Go to slide 2" });
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-current", "true");
  },
});

export const GridEverywhere = meta.story({
  // "Grid everywhere": phones stack the images; no carousel.
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: { block: { ...sampleImageGallery, layout: "grid" } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    await expect(canvas.queryAllByRole("button")).toHaveLength(0);
  },
});

export const TwoColumnsLandscape = meta.story({
  globals: { viewport: { value: "desktop", isRotated: false } },
  args: {
    block: {
      ...sampleImageGallery,
      columns: 2,
      imageShape: "landscape",
      images: [...images, { ...images[0], _key: "fourth" }],
    },
  },
});

export const FourColumnsSquare = meta.story({
  globals: { viewport: { value: "desktop", isRotated: false } },
  args: {
    block: {
      ...sampleImageGallery,
      columns: 4,
      imageShape: "square",
      images: [...images, { ...images[0], _key: "fourth" }, { ...images[1], _key: "fifth" }],
    },
  },
});

export const WithBodyLeftAligned = meta.story({
  args: {
    block: {
      ...sampleImageGallery,
      align: "left",
      body: [paragraph("p1", "A few of the ads we've run for local businesses this year.")],
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("A few of the ads we've run for local businesses this year."),
    ).toBeVisible();
  },
});

export const OnNavy = meta.story({
  // Dots use the text colour, so they read on dark backgrounds too.
  globals: { viewport: { value: "mobile1", isRotated: false } },
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

export const IncompleteImages = meta.story({
  // Drafts can hold an empty image slot: it's skipped, not rendered broken.
  args: {
    block: {
      ...sampleImageGallery,
      images: [images[0], { ...images[1], asset: null }, images[2]],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("img")).toHaveLength(2);
  },
});

export const NoImages = meta.story({
  // A new block before any images are added: the heading still renders.
  args: { block: { ...sampleImageGallery, images: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
  },
});

export const CarouselAlways = meta.story({
  // "Carousel always" on desktop: three in view, arrows and dots, one dot per position.
  globals: { viewport: { value: "desktop", isRotated: false } },
  args: {
    block: {
      ...sampleImageGallery,
      layout: "carousel",
      images: [...images, { ...images[0], _key: "fourth" }, { ...images[1], _key: "fifth" }],
    },
  },
  play: async ({ canvas, userEvent }) => {
    const prev = canvas.getByRole("button", { name: "Previous slide" });
    const next = canvas.getByRole("button", { name: "Next slide" });
    await expect(next).toBeVisible();
    await expect(prev).toBeDisabled();
    // Five images, three in view: three positions to scroll to.
    await waitFor(() =>
      expect(canvas.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(3),
    );
    await userEvent.click(next);
    await waitFor(() => expect(prev).toBeEnabled());
  },
});

export const CarouselAlwaysOnMobile = meta.story({
  // Phones swipe with dots; the arrows only show on wider screens.
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: { block: { ...sampleImageGallery, layout: "carousel" } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(3);
    await expect(
      canvas.getByRole("button", { name: "Next slide", hidden: true }),
    ).not.toBeVisible();
  },
});

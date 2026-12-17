import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { sampleImage } from "@/components/sanity/page-builder/fixtures";
import { SanityImage } from "./SanityImage";

// A 1×1 grey GIF, standing in for an LQIP so the blur can be checked.
const lqip = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

const meta = preview.meta({
  component: SanityImage,
  tags: ["autodocs"],
  args: { image: { ...sampleImage, lqip }, width: 300 },
});

export const FixedWidth = meta.story({
  // The height follows the image's shape; the CDN serves each width the browser asks for.
  play: async ({ canvas }) => {
    const img = canvas.getByRole("img", { name: sampleImage.alt! });
    await expect(img.getAttribute("src")).toContain("cdn.sanity.io");
    await expect(img.getAttribute("srcset")).toContain("w=");
  },
});

export const FillBox = meta.story({
  // Inside a sized box: cropped by the browser, around the hotspot when one is set.
  args: { width: undefined, fill: true, sizes: "300px", className: "object-cover" },
  decorators: [
    (Story) => (
      <div className="relative aspect-square w-75 overflow-hidden rounded-xl">
        <Story />
      </div>
    ),
  ],
});

export const WithBlur = meta.story({
  play: async ({ canvas }) => {
    const img = canvas.getByRole("img");
    await expect(img.style.backgroundImage).toContain("data:image/gif");
  },
});

export const WithoutBlur = meta.story({
  args: { blur: false },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img").style.backgroundImage).toBe("");
  },
});

export const AltOverride = meta.story({
  // A decorative image: empty alt, so screen readers skip it.
  args: { alt: "" },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("img")).toHaveAttribute("alt", "");
  },
});

export const NoImageYet = meta.story({
  // Unfinished in Studio: renders nothing rather than a broken image.
  args: { image: { ...sampleImage, asset: null } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("img")).toBeNull();
  },
});

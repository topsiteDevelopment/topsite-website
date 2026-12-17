import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { TextContent } from "@/components/sanity/text-content/TextContent";
import { CtaBanner } from "./CtaBanner";

const meta = preview.meta({
  component: CtaBanner,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <TextContent
        align="center"
        heading="Ready to Get Started?"
        body="Fill out the form with the details we need and we'll book a short call, confirm your package and send a clear quote."
        links={[{ label: "Contact for Pricing", href: "/contact", variant: "accent" }]}
      />
    ),
  },
});

export default meta;

export const BelowNavy = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Contact for Pricing" })).toHaveAttribute(
      "href",
      "/contact",
    );
  },
});

export const BelowWhite = meta.story({
  // On a page where the section above is white.
  args: { backdrop: "background" },
});

import { defineField } from "sanity";
import { SplitHorizontalIcon } from "@sanity/icons/SplitHorizontal";
import { defineSectionBlock } from "./define-section-block";
import { defineTextContentFields } from "../text-content";

/**
 * An image beside a heading, rich text and optional buttons. Shared by the
 * `mediaText` block and each row of `mediaTextList`, so both render with
 * <MediaText /> on the web (projected with `mediaTextFields`).
 */
export function defineMediaTextFields() {
  return [
    defineField({
      name: "image",
      type: "accessibleImage",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagePosition",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "left",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageSize",
      type: "string",
      description:
        "How much of the row the image takes on a wide screen. Large is a wide image, Small a square one.",
      options: {
        list: [
          { title: "Large", value: "large" },
          { title: "Medium", value: "medium" },
          { title: "Small", value: "small" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "medium",
      validation: (rule) => rule.required(),
    }),
    ...defineTextContentFields(),
  ];
}

/** An image beside a heading, rich text and optional buttons (the shared text-content fields). */
export const mediaText = defineSectionBlock({
  name: "mediaText",
  title: "Image + text",
  icon: SplitHorizontalIcon,
  fields: defineMediaTextFields(),
  preview: { title: "heading", media: "image" },
});

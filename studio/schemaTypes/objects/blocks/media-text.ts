import { defineField } from "sanity";
import { SplitHorizontalIcon } from "@sanity/icons/SplitHorizontal";
import { defineSectionBlock } from "./define-section-block";
import { defineTextContentFields } from "../text-content";

/** An image beside a heading, rich text and optional buttons (the shared text-content fields). */
export const mediaText = defineSectionBlock({
  name: "mediaText",
  title: "Image + text",
  icon: SplitHorizontalIcon,
  fields: [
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
    ...defineTextContentFields(),
  ],
  preview: { title: "heading", media: "image" },
});

import { defineArrayMember, defineField } from "sanity";
import { SplitHorizontalIcon } from "@sanity/icons/SplitHorizontal";
import { defineSectionBlock } from "./define-section-block";

/** An image beside a heading, rich text and optional buttons. */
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
    defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", type: "blockContent" }),
    defineField({
      name: "links",
      title: "Buttons",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2),
    }),
  ],
  preview: { title: "heading", media: "image" },
});

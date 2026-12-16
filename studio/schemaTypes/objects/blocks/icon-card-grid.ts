import { defineArrayMember, defineField } from "sanity";
import { defineSectionBlock } from "./define-section-block";
import { defineHeadingBodyFields } from "../text-content";

/** A heading and optional rich text above a grid of cards, each an icon, title and description. */
export const iconCardGrid = defineSectionBlock({
  name: "iconCardGrid",
  title: "Icon card grid",
  fields: [
    ...defineHeadingBodyFields(),
    defineField({
      name: "cards",
      type: "array",
      of: [
        defineArrayMember({
          name: "iconCard",
          title: "Icon card",
          type: "object",
          fields: [
            defineField({
              name: "icon",
              type: "image",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "description", media: "icon" },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "columns",
      type: "number",
      description:
        "The most cards in a row on a wide screen. Narrower screens show fewer, so cards never get too small.",
      options: {
        list: [2, 3, 4],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "footer",
      title: "Text below cards",
      type: "object",
      description: "Optional. A second heading and text after the cards, e.g. who pays for what.",
      // Its own object, so the web passes it to <HeadingBody /> just like the block's top text.
      fields: defineHeadingBodyFields(),
      options: { collapsible: true, collapsed: true },
    }),
  ],
  preview: { title: "heading" },
});

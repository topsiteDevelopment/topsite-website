import { defineArrayMember, defineField } from "sanity";
import { ThListIcon } from "@sanity/icons/ThList";
import { defineSectionBlock } from "./define-section-block";
import { defineMediaTextFields } from "./media-text";
import { defineHeadingBodyFields } from "../text-content";

/**
 * A heading and optional rich text above several image + text rows, in one
 * band, e.g. "How we run social advertising". Each row has the same fields as
 * the `mediaText` block, so it can alternate sides and image sizes.
 */
export const mediaTextList = defineSectionBlock({
  name: "mediaTextList",
  title: "Image + text rows",
  icon: ThListIcon,
  fields: [
    ...defineHeadingBodyFields(),
    defineField({
      name: "rows",
      type: "array",
      of: [
        defineArrayMember({
          name: "mediaTextRow",
          title: "Row",
          type: "object",
          fields: defineMediaTextFields(),
          preview: {
            select: {
              title: "heading",
              media: "image",
              position: "imagePosition",
              size: "imageSize",
            },
            prepare: ({ title, media, position, size }) => ({
              title,
              media,
              subtitle: [size && `${size} image`, position].filter(Boolean).join(", "),
            }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { title: "heading" },
});

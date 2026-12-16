import ImageIcon from "@sanity/icons/Image";
import { defineField, defineType } from "sanity";
import { defineTextContentFields } from "./text-content";

export const hero = defineType({
  name: "hero",
  type: "object",
  icon: ImageIcon,
  options: {
    collapsible: true,
  },
  fields: [
    // Hero only: a short line above the heading.
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    ...defineTextContentFields({ requireBody: true }),
    defineField({
      name: "image",
      title: "Image",
      type: "accessibleImage",
      validation: (Rule) => Rule.required(),
    }),
  ],
});

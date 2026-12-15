import ImageIcon from "@sanity/icons/Image";
import { defineArrayMember, defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  type: "object",
  icon: ImageIcon,
  options:{
    collapsible: true,
  },
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "accessibleImage",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "links",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (r) => r.max(2),
    }),
  ],
});

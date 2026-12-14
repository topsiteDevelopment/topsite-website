import { defineField, defineType } from "sanity";
import { ImageIcon } from "@sanity/icons/Image";

export const accessibleImage = defineType({
  name: "accessibleImage",
  title: "Image",
  type: "image",
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alternative text",
      type: "string",
      description: "Describe the image for screen readers. Leave empty only for decorative images.",
    }),
  ],
});

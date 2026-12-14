import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons/User";

export const author = defineType({
  name: "author",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "image", type: "accessibleImage" }),
    defineField({ name: "bio", type: "text", rows: 4 }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "image" },
  },
});

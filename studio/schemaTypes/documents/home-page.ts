import { defineArrayMember, defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons/Home";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Used in the browser tab and as the default SEO title.",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "hero", type: "hero", group: "content" }),
    defineField({ name: "intro", type: "blockContent", group: "content" }),
    defineField({
      name: "featuredServices",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "featuredPosts",
      description: "Leave empty to show the latest blog posts.",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })],
      validation: (rule) => rule.unique().max(3),
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    prepare: () => ({ title: "Home page" }),
  },
});

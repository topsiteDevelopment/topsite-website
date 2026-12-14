import { defineField, defineType } from "sanity";
import { SearchIcon } from "@sanity/icons/Search";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: SearchIcon,
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Overrides the page title in search results and social shares.",
      validation: (rule) => rule.max(60).warning("Keep it under 60 characters"),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(160).warning("Keep it under 160 characters"),
    }),
    defineField({
      name: "image",
      title: "Social share image",
      type: "image",
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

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
      description:
        "Leave empty to use the page title. Fill in only to show something different in search results and social shares. The site name is added automatically.",
      validation: (rule) => rule.max(60).warning("Keep it under 60 characters"),
    }),
    defineField({
      name: "description",
      type: "text",
      description:
        "Shown in search results and social shares. Write one for each page; there's no fallback, so leave it empty only if you want search engines to pick their own snippet.",
      rows: 3,
      validation: (rule) => rule.max(160).warning("Keep it under 160 characters"),
    }),
    defineField({
      name: "image",
      title: "Social share image",
      type: "image",
      description: "Leave empty to use the hero image. Best at 1200 × 630.",
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

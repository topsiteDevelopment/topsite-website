import { defineArrayMember, defineField, defineType } from "sanity";
import { CaseIcon } from "@sanity/icons/Case";
import { defineSectionsField } from "../objects/blocks";

/** Every service page shares one template on the site. */
export const service = defineType({
  name: "service",
  type: "document",
  icon: CaseIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "hero", type: "hero", group: "content" }),
    defineSectionsField({ group: "content" }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current", media: "hero.image" },
  },
});

/*
 * defineField({
      name: "summary",
      type: "text",
      rows: 3,
      description: "Short description shown on cards and listings.",
      group: "content",
      validation: (rule) => rule.max(200).warning("Keep it under 200 characters"),
    }),
    defineField({ name: "body", type: "blockContent", group: "content" }),
    defineField({
      name: "links",
      description: "Buttons shown at the end of the page.",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2),
    }),
 */

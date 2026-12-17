import { defineField, defineType } from "sanity";
import { CaseIcon } from "@sanity/icons/Case";
import { defineSectionsField } from "../objects/blocks";
import { getDefaultTemplate } from "./template";

/** Every service page shares one template on the site. */
export const service = defineType({
  name: "service",
  type: "document",
  icon: CaseIcon,
  // New service pages start with the hero + sections of the default "service" template.
  // Sanity calls this with (params, context); the client is on the context.
  initialValue: (_params, { getClient }) =>
    getDefaultTemplate(getClient({ apiVersion: "2025-08-15" }), "service"),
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
    defineField({
      name: "summary",
      type: "text",
      rows: 2,
      group: "content",
      description: "One short line, shown on this service's card on the home page.",
      validation: (rule) => rule.max(120),
    }),
    defineField({ name: "hero", type: "hero", group: "content" }),
    defineSectionsField({ group: "content" }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current", media: "hero.image" },
  },
});

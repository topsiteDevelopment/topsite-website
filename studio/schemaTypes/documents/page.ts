import { defineField, defineType } from "sanity";
import { DocumentIcon } from "@sanity/icons/Document";

// Top-level paths the site already uses, so a page slug can't shadow them.
const RESERVED_SLUGS = ["api", "services", "studio"];

/** A standalone page at /[slug], e.g. About or Contact. Content fields come later. */
export const page = defineType({
  name: "page",
  type: "document",
  icon: DocumentIcon,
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
      description: "The page's address, e.g. “about” for /about.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value?.current && RESERVED_SLUGS.includes(value.current)
              ? `“${value.current}” is already used by another part of the site`
              : true,
          ),
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({ title, subtitle: slug ? `/${slug}` : undefined }),
  },
});

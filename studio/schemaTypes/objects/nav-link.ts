import { defineArrayMember, defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";
import { FolderIcon } from "@sanity/icons/Folder";
import { linkTargetFields } from "./link";

/** One menu item: a label and where it goes. Like `link`, without a button style. */
export const navLink = defineType({
  name: "navLink",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    ...linkTargetFields,
  ],
  preview: {
    select: { title: "label", url: "url", page: "internalLink.title" },
    prepare: ({ title, url, page }) => ({ title, subtitle: page ?? url }),
  },
});

/** A labelled group of links: a dropdown in the header, a column in the footer. */
export const navGroup = defineType({
  name: "navGroup",
  title: "Group",
  type: "object",
  icon: FolderIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "links",
      type: "array",
      of: [defineArrayMember({ type: "navLink" })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: "label", links: "links" },
    prepare: ({ title, links }) => {
      const count = Array.isArray(links) ? links.length : 0;
      return { title, subtitle: `${count} link${count === 1 ? "" : "s"}` };
    },
  },
});

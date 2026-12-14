import { defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";

export const callToAction = defineType({
  name: "callToAction",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "linkType",
      type: "string",
      options: {
        list: [
          { title: "Page on this site", value: "internal" },
          { title: "External URL", value: "external" },
        ],
        layout: "radio",
      },
      initialValue: "internal",
    }),
    defineField({
      name: "internalLink",
      title: "Page",
      type: "reference",
      to: [{ type: "homePage" }, { type: "service" }, { type: "post" }],
      hidden: ({ parent }) => parent?.linkType !== "internal",
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      hidden: ({ parent }) => parent?.linkType !== "external",
      validation: (rule) => rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
    }),
  ],
  preview: {
    select: { title: "label", url: "url", page: "internalLink.title" },
    prepare: ({ title, url, page }) => ({ title, subtitle: page ?? url }),
  },
});

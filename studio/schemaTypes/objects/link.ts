import { defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";

type LinkParent = { linkType?: "internal" | "external" } | undefined;

/**
 * Where a link goes: a page on this site (a reference, so it follows slug
 * changes) or an external URL. Shared by the `link` object and rich-text link
 * annotations. The query turns these into a single `href`; see `hrefField` in
 * web/sanity/queries.ts.
 */
export const linkTargetFields = [
  defineField({
    name: "linkType",
    title: "Link to",
    type: "string",
    options: {
      list: [
        { title: "Page on this site", value: "internal" },
        { title: "External URL", value: "external" },
      ],
      layout: "radio",
      direction: "horizontal",
    },
    initialValue: "internal",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "internalLink",
    title: "Page",
    type: "reference",
    to: [{ type: "homePage" }, { type: "contactPage" }, { type: "page" }, { type: "service" }],
    hidden: ({ parent }) => (parent as LinkParent)?.linkType !== "internal",
    validation: (rule) =>
      rule.custom((value, { parent }) =>
        (parent as LinkParent)?.linkType === "internal" && !value ? "Choose a page" : true,
      ),
  }),
  defineField({
    name: "url",
    title: "URL",
    type: "url",
    hidden: ({ parent }) => (parent as LinkParent)?.linkType !== "external",
    validation: (rule) => [
      rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
      rule.custom((value, { parent }) =>
        (parent as LinkParent)?.linkType === "external" && !value ? "Enter a URL" : true,
      ),
    ],
  }),
];

/** A button-style link: label, destination and button style. */
export const link = defineType({
  name: "link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    ...linkTargetFields,
    defineField({
      name: "variant",
      title: "Style",
      type: "string",
      // Values must match `buttonStyles` variants in web/lib/styles.ts.
      options: {
        list: [
          { title: "Primary", value: "primary" },
          { title: "Secondary", value: "secondary" },
          { title: "Accent", value: "accent" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "primary",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "label", url: "url", page: "internalLink.title", variant: "variant" },
    prepare: ({ title, url, page, variant }) => ({
      title,
      subtitle: [variant, page ?? url].filter(Boolean).join(" · "),
    }),
  },
});

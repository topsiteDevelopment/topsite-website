import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

/** Site-wide defaults: name, description and logo. Singleton with the fixed ID `siteSettings`. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "title",
      title: "Site title",
      type: "string",
      description: "Added after every page title in the browser tab, e.g. “Services | Topsite”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Site description",
      type: "text",
      rows: 3,
      description: "Used for search results and sharing when a page has no description of its own.",
      validation: (rule) => rule.max(160).warning("Search engines cut descriptions at about 160 characters."),
    }),
    defineField({
      name: "logo",
      title: "Site logo",
      type: "accessibleImage",
      description: "Shown in the header. Set the alternative text to the site name.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});

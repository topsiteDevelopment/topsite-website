import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

/** An image's size and format, read from its asset ID: "image-<id>-<w>x<h>-<format>". */
function faviconSize(ref: string | undefined) {
  const match = ref?.match(/-(\d+)x(\d+)-(\w+)$/);
  return match ? { width: Number(match[1]), height: Number(match[2]), format: match[3] } : null;
}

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
      validation: (rule) =>
        rule.max(160).warning("Search engines cut descriptions at about 160 characters."),
    }),
    defineField({
      name: "logo",
      title: "Site logo",
      type: "accessibleImage",
      description: "Shown in the header. Set the alternative text to the site name.",
    }),
    defineField({
      name: "lightLogo",
      title: "White logo",
      type: "accessibleImage",
      description:
        "A white version for dark backgrounds: shown in the header while it sits over the home page photo. Leave empty to use the site logo. Set the alternative text to the site name.",
    }),
    defineField({
      name: "secondaryLogo",
      title: "Secondary logo",
      type: "accessibleImage",
      description:
        "Shown in the footer. Leave empty to use the site logo. Set the alternative text to the site name.",
    }),
    defineField({
      name: "favicon",
      title: "Favicon",
      // A plain image: alt text means nothing for a tab icon.
      type: "image",
      description:
        "Shown in the browser tab and as the home-screen icon on phones. Use a square PNG or SVG, at least 512 × 512.",
      options: { accept: "image/png,image/svg+xml" },
      validation: (rule) => [
        // Blocks publishing: a non-square icon is cropped, which can cut it off.
        rule.custom((value) => {
          const size = faviconSize(value?.asset?._ref);
          return size && size.width !== size.height
            ? "Use a square image, or the icon will be cropped."
            : true;
        }),
        // Only a warning: a small icon still works, it's just blurry on phones.
        rule
          .custom((value) => {
            const size = faviconSize(value?.asset?._ref);
            // An SVG's size is its viewBox; it stays sharp at any size.
            return size && size.format !== "svg" && size.width < 512
              ? "Use an image at least 512 × 512, so it stays sharp on phones."
              : true;
          })
          .warning(),
      ],
    }),
    defineField({
      name: "legalName",
      title: "Legal name",
      type: "string",
      description:
        "Used in the footer's copyright line, e.g. “Topsite Development”. Leave empty to use the site title.",
    }),
    defineField({
      name: "contactInfo",
      title: "Contact info",
      type: "object",
      description: "Shown in the footer. Leave a field empty to hide it.",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: "name",
          title: "Business name",
          type: "string",
          description: "Shown in bold above the address. Leave empty to use the site title.",
        }),
        defineField({
          name: "streetAddress",
          title: "Street address",
          type: "string",
          description: "Include the unit, e.g. “111 Farquhar St Unit 204”.",
        }),
        defineField({ name: "city", type: "string" }),
        defineField({
          name: "province",
          type: "string",
          options: {
            list: ["AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT"],
          },
        }),
        defineField({
          name: "postalCode",
          title: "Postal code",
          type: "string",
          validation: (rule) =>
            rule
              .regex(/^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/, { name: "postal code" })
              .warning("Use the format A1A 1A1."),
        }),
        defineField({
          name: "phone",
          type: "string",
          description: "As it should appear on the site, e.g. 519-837-3878.",
        }),
        defineField({
          name: "email",
          type: "string",
          validation: (rule) => rule.email().warning("This doesn't look like an email address."),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});

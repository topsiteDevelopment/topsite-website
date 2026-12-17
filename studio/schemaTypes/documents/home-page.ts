import { defineArrayMember, defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons/Home";
import { defineHeadingBodyFields, defineTextContentFields } from "../objects/text-content";

/**
 * The home page has its own fixed layout (not the page builder): one field per
 * section, in page order, each on its own tab. The web renders it in app/page.tsx.
 */
export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "services", title: "Services" },
    { name: "process", title: "How we work" },
    { name: "caseStudy", title: "Before & after" },
    { name: "cta", title: "Call to action" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Used in the browser tab and as the default SEO title.",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      type: "hero",
      group: "hero",
      description:
        "The image is the full-width backdrop. The featured services (Services tab) show as chips under the heading.",
    }),

    defineField({
      name: "services",
      title: "Services",
      type: "object",
      group: "services",
      fields: [
        ...defineHeadingBodyFields(),
        defineField({
          name: "featured",
          title: "Featured services",
          description:
            "Shown as cards in this order, and as chips in the hero. Each card uses the service's hero image and summary.",
          type: "array",
          of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
          validation: (rule) => rule.unique(),
        }),
      ],
    }),

    defineField({
      name: "process",
      title: "How we work",
      type: "object",
      group: "process",
      fields: [
        ...defineHeadingBodyFields(),
        defineField({
          name: "steps",
          type: "array",
          description: "Numbered in this order.",
          of: [
            defineArrayMember({
              name: "step",
              type: "object",
              fields: [
                defineField({
                  name: "title",
                  type: "string",
                  validation: (rule) => rule.required(),
                }),
                defineField({ name: "description", type: "text", rows: 3 }),
                defineField({ name: "icon", type: "image" }),
              ],
              preview: { select: { title: "title", subtitle: "description", media: "icon" } },
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "caseStudy",
      title: "Before & after",
      type: "object",
      group: "caseStudy",
      description: "A slider comparing two screenshots, with a caption under each.",
      fields: [
        ...defineHeadingBodyFields(),
        defineCompareSide("before", "Before"),
        defineCompareSide("after", "After"),
      ],
    }),

    defineField({
      name: "cta",
      title: "Call to action",
      type: "object",
      group: "cta",
      fields: defineTextContentFields(),
    }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    prepare: () => ({ title: "Home page" }),
  },
});

/** One side of the before/after slider: its image and the caption under the slider. */
function defineCompareSide(name: "before" | "after", title: string) {
  return defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({
        name: "image",
        type: "accessibleImage",
        description:
          "Shown 2:1, cropped around the hotspot. The slider appears once both images are set.",
        // A warning, not an error, so the text can be published before the screenshots exist.
        validation: (rule) => rule.required().warning("Add an image to show the slider"),
      }),
      defineField({
        name: "caption",
        type: "text",
        rows: 3,
        description: `Shown under the slider after a bold "${title}:".`,
      }),
    ],
  });
}

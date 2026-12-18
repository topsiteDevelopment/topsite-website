import { defineField, defineType } from "sanity";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineHeadingBodyFields } from "../objects/text-content";

/**
 * The contact page at /contact. A singleton with a fixed layout, like the home
 * page: the form's fields are tied to its validation and to Pipedrive, so they
 * live in code; editors set the text around it. Rendered by app/contact/page.tsx.
 */
export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  icon: EnvelopeIcon,
  groups: [
    { name: "intro", title: "Intro", default: true },
    { name: "form", title: "Form" },
    { name: "followUp", title: "Below the form" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Used in the browser tab and as the default SEO title.",
      group: "intro",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Intro",
      type: "object",
      group: "intro",
      description: "The page heading and text above the form.",
      fields: defineHeadingBodyFields(),
    }),

    defineField({
      name: "privacyPolicy",
      title: "Privacy policy page",
      type: "reference",
      to: [{ type: "page" }],
      group: "form",
      description:
        "Linked from the note under the Submit button. Leave empty to show the note without a link.",
    }),

    defineField({
      name: "nextSteps",
      title: "Next steps",
      type: "object",
      group: "followUp",
      description: "Left column under the form: what happens after someone submits.",
      fields: defineHeadingBodyFields(),
    }),
    defineField({
      name: "talk",
      title: "Prefer to talk",
      type: "object",
      group: "followUp",
      description:
        "Right column under the form. The phone number from Site settings → Contact info is shown under the text.",
      fields: defineHeadingBodyFields(),
    }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    prepare: () => ({ title: "Contact page" }),
  },
});

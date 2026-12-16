import { defineField, defineType } from "sanity";
import { ControlsIcon } from "@sanity/icons/Controls";

const curveOptions = [
  { title: "None", value: "none" },
  { title: "Wave left", value: "left" },
  { title: "Wave right", value: "right" },
];

/**
 * The coloured band a page-builder block sits in. Every block gets this as its
 * `settings` field through `defineSectionBlock`. Values map onto the web
 * `Section` component: background colours match `surfaces` in web/lib/styles.ts.
 */
export const sectionSettings = defineType({
  name: "sectionSettings",
  title: "Section",
  type: "object",
  icon: ControlsIcon,
  fields: [
    defineField({
      name: "background",
      type: "string",
      options: {
        list: [
          { title: "White", value: "background" },
          { title: "Navy", value: "primary" },
          { title: "Steel blue", value: "secondary" },
          { title: "Cream", value: "muted" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "background",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "top",
      title: "Top edge",
      description:
        "The wave is drawn in this section's colour, over the bottom of the section above.",
      type: "string",
      options: { list: curveOptions, layout: "radio", direction: "horizontal" },
      initialValue: "none",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bottom",
      title: "Bottom edge",
      description: "The wave is drawn in this section's colour, over the top of the section below.",
      type: "string",
      options: { list: curveOptions, layout: "radio", direction: "horizontal" },
      initialValue: "none",
      validation: (rule) => rule.required(),
    }),
  ],
});

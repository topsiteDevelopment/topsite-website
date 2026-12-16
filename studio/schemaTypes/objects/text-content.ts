import { defineArrayMember, defineField } from "sanity";

/*
 * Shared text fields, spread into an object's `fields` (like `linkTargetFields`)
 * so the data stays flat: `hero.heading`, not `hero.content.heading`.
 *
 *   defineHeadingBodyFields()   heading, body, alignment
 *   defineTextContentFields()   the same, plus up to two buttons
 *
 * The query projects them with `headingBodyFields` / `textContentFields`
 * (web/sanity/queries.ts) and the web renders them with `HeadingBody` /
 * `TextContent` (web/components/sanity/text-content).
 */

interface TextFieldOptions {
  /** Make the rich text required (the hero needs some). Defaults to optional. */
  requireBody?: boolean;
}

function textFields({ requireBody }: TextFieldOptions) {
  return {
    heading: defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    body: defineField({
      name: "body",
      type: "blockContent",
      validation: requireBody ? (rule) => rule.required() : undefined,
    }),
    align: defineField({
      name: "align",
      title: "Text alignment",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Centre", value: "center" },
          // Heading centred over left-aligned text: for lists, which read badly centred.
          { title: "Centre heading, left text", value: "centerHeading" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "left",
    }),
  };
}

/** Heading, rich text and alignment: for text with no buttons. */
export function defineHeadingBodyFields(options: TextFieldOptions = {}) {
  const { heading, body, align } = textFields(options);
  return [heading, body, align];
}

/** Heading, rich text, up to two buttons and alignment. */
export function defineTextContentFields(options: TextFieldOptions = {}) {
  const { heading, body, align } = textFields(options);
  return [
    heading,
    body,
    defineField({
      name: "links",
      title: "Buttons",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2),
    }),
    // Last, so the editor fills in the content before choosing how it sits.
    align,
  ];
}

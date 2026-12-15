import { defineArrayMember, defineType } from "sanity";
import { linkTargetFields } from "./link";

/** Rich text shared by service pages, blog posts and the home page. */
export const blockContent = defineType({
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: {
        annotations: [
          {
            name: "link",
            type: "object",
            title: "Link",
            fields: linkTargetFields,
          },
        ],
      },
    }),
    defineArrayMember({ type: "accessibleImage" }),
  ],
});

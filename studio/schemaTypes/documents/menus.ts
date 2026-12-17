import { defineArrayMember, defineField, defineType } from "sanity";
import { MenuIcon } from "@sanity/icons/Menu";

/** Header and footer navigation. Singleton with the fixed ID `menus`. */
export const menus = defineType({
  name: "menus",
  title: "Menus",
  type: "document",
  icon: MenuIcon,
  groups: [
    { name: "header", title: "Header", default: true },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "header",
      type: "object",
      group: "header",
      options: { collapsible: false },
      fields: [
        defineField({
          name: "items",
          title: "Menu items",
          description: "A group becomes a dropdown.",
          type: "array",
          of: [defineArrayMember({ type: "navLink" }), defineArrayMember({ type: "navGroup" })],
          validation: (rule) =>
            rule.max(7).warning("More than 7 items gets crowded on smaller screens."),
        }),
        defineField({
          name: "cta",
          title: "Button",
          description: "Optional button at the end of the menu, e.g. “Get a quote”.",
          type: "link",
        }),
      ],
    }),
    defineField({
      name: "footer",
      type: "object",
      group: "footer",
      options: { collapsible: false },
      fields: [
        defineField({
          name: "menu",
          title: "Footer menu",
          description:
            "A heading and its links, beside the contact info, e.g. “Marketing Services”.",
          type: "navGroup",
        }),
        defineField({
          name: "subMenu",
          title: "Footer sub menu",
          description: "Small links above the copyright line, e.g. Privacy Policy and Support.",
          type: "array",
          of: [defineArrayMember({ type: "navLink" })],
          validation: (rule) => rule.max(4),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Menus" }),
  },
});

import { defineField, defineType, type SanityClient } from "sanity";
import { CopyIcon } from "@sanity/icons/Copy";
import { defineSectionsField } from "../objects/blocks";

/** Document types a template can be the starting point for. Add "page" once pages get hero/sections. */
const TEMPLATE_TARGETS = [{ title: "Service", value: "service" }];

/**
 * Starting content for new documents. Never rendered on the site: it's its own _type, so
 * frontend queries on "service"/"page" don't see it. New documents copy hero + sections
 * from the template for their type that's marked default (see getDefaultTemplate).
 */
export const template = defineType({
  name: "template",
  title: "Template",
  type: "document",
  icon: CopyIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Internal name, e.g. “Service – standard”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "appliesTo",
      title: "Applies to",
      type: "string",
      options: { list: TEMPLATE_TARGETS, layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isDefault",
      title: "Default for new documents",
      type: "boolean",
      description: "New documents of this type start with this template's hero and sections.",
      initialValue: false,
      validation: (rule) =>
        rule.custom(async (isDefault, { document, getClient }) => {
          if (!isDefault || !document?.appliesTo) return true;
          const id = document._id.replace(/^drafts\./, "");
          const other = await getClient({ apiVersion: "2025-08-15" }).fetch<string | null>(
            `*[_type == "template" && appliesTo == $appliesTo && isDefault
               && !(_id in [$id, "drafts." + $id])][0].title`,
            { appliesTo: document.appliesTo, id },
          );
          return other
            ? { message: `“${other}” is already the default for this type`, level: "warning" }
            : true;
        }),
    }),
    defineField({ name: "hero", type: "hero" }),
    defineSectionsField(),
  ],
  preview: {
    select: { title: "title", appliesTo: "appliesTo", isDefault: "isDefault" },
    prepare: ({ title, appliesTo, isDefault }) => ({
      title,
      subtitle: [appliesTo, isDefault && "default"].filter(Boolean).join(" · "),
    }),
  },
});

/** For a document type's initialValue: hero + sections from its default template. */
export async function getDefaultTemplate(client: SanityClient, appliesTo: string) {
  const template = await client.fetch<{
    hero?: unknown;
    sections?: unknown[];
  } | null>(
    `*[_type == "template" && appliesTo == $appliesTo && isDefault
       && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0]{ hero, sections }`,
    { appliesTo },
  );
  return {
    ...(template?.hero ? { hero: template.hero } : {}),
    sections: template?.sections ?? [],
  };
}

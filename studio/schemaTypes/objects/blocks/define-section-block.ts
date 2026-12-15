import type { ComponentType } from "react";
import { defineField, defineType, type FieldDefinition } from "sanity";

/**
 * Defines a page-builder block: the block's own fields plus a shared, collapsed
 * `settings` field (background and waves, see `sectionSettings`). Use it for
 * every block so the section settings are written once.
 *
 * After adding a block: register it in schemaTypes/index.ts, add it to
 * `pageSections` in ./index.ts, and give it a projection in web/sanity/queries.ts.
 */
export function defineSectionBlock(config: {
  name: string;
  title: string;
  icon?: ComponentType;
  fields: FieldDefinition[];
  /** Fields the list preview shows; `settings.*` values are added automatically. */
  preview: { title: string; media?: string };
}) {
  return defineType({
    name: config.name,
    title: config.title,
    type: "object",
    icon: config.icon,
    fields: [
      ...config.fields,
      defineField({
        name: "settings",
        title: "Section",
        type: "sectionSettings",
        options: { collapsible: true, collapsed: true },
      }),
    ],
    preview: {
      select: {
        title: config.preview.title,
        ...(config.preview.media ? { media: config.preview.media } : {}),
        background: "settings.background",
        top: "settings.top",
        bottom: "settings.bottom",
      },
      // e.g. "Image + text · primary · ↑left ↓left": check the wave pattern
      // down the page without opening each block.
      prepare: ({ title, media, background, top, bottom }) => ({
        title: title || config.title,
        media,
        subtitle: [
          config.title,
          background,
          top && top !== "none" ? `↑${top}` : null,
          bottom && bottom !== "none" ? `↓${bottom}` : null,
        ]
          .filter(Boolean)
          .join(" · "),
      }),
    },
  });
}

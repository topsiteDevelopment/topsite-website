import { defineArrayMember, defineField } from "sanity";
import { mediaText } from "./media-text";

/** Every page-builder block type. Spread into schemaTypes in schemaTypes/index.ts. */
export const sectionBlocks = [mediaText];

/**
 * The `sections` field: an ordered list of blocks, each its own band on the
 * page. Add it to any document that uses the page builder.
 */
export function defineSectionsField(options: { group?: string } = {}) {
  return defineField({
    name: "sections",
    type: "array",
    group: options.group,
    of: sectionBlocks.map((block) => defineArrayMember({ type: block.name })),
  });
}

import { defineArrayMember, defineField } from "sanity";
import { iconCardGrid } from "./icon-card-grid";
import { imageGallery } from "./image-gallery";
import { mediaText } from "./media-text";
import { mediaTextList } from "./media-text-list";
import { textBlock } from "./text-block";

/** Every page-builder block type. Spread into schemaTypes in schemaTypes/index.ts. */
export const sectionBlocks = [mediaText, mediaTextList, textBlock, iconCardGrid, imageGallery];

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

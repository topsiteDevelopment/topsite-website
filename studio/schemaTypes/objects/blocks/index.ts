import { defineArrayMember, defineField } from "sanity";
import { iconCardGrid } from "./icon-card-grid";
import { imageGallery } from "./image-gallery";
import { mediaText } from "./media-text";
import { mediaTextList } from "./media-text-list";
import { textBlock } from "./text-block";

/** Every page-builder block type. Spread into schemaTypes in schemaTypes/index.ts. */
export const sectionBlocks = [mediaText, mediaTextList, textBlock, iconCardGrid, imageGallery];

export function defineSectionsField(options: { group?: string } = {}) {
  return defineField({
    name: "sections",
    type: "array",
    group: options.group,
    of: sectionBlocks.map((block) => defineArrayMember({ type: block.name })),
  });
}

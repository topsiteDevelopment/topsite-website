import type { ComponentType } from "react";
import { stegaClean } from "@sanity/client/stega";
import { IconCardGrid } from "@/components/blocks/icon-card-grid/IconCardGrid";
import { ImageGallery } from "@/components/blocks/image-gallery/ImageGallery";
import { MediaText } from "@/components/blocks/media-text/MediaText";
import { MediaTextList } from "@/components/blocks/media-text-list/MediaTextList";
import { TextBlock } from "@/components/blocks/text-block/TextBlock";
import Section, { type CurveDirection } from "@/components/sections/section/Section";
import type { BlockOf, SectionBlock, SectionBlockType } from "./types";

/**
 * Which component renders each block type. Typed against the generated query
 * types: add a block to the schema + query and TypeScript asks for its entry.
 */
const blockComponents: { [T in SectionBlockType]: ComponentType<{ block: BlockOf<T> }> } = {
  mediaText: MediaText,
  mediaTextList: MediaTextList,
  textBlock: TextBlock,
  iconCardGrid: IconCardGrid,
  imageGallery: ImageGallery,
};

/** Studio stores "none" | "left" | "right"; Section takes `false` for a flat edge. */
function toCurve(value: string | null | undefined): CurveDirection | false {
  return value === "left" || value === "right" ? value : false;
}

export interface PageBuilderProps {
  sections: readonly SectionBlock[] | null | undefined;
}

/** Renders a `sections` array: each block in its own Section band, in order. */
export function PageBuilder({ sections }: PageBuilderProps) {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((block, i) => {
        // Narrowing a union in a map doesn't carry into the lookup, so widen once here;
        // the map's type above already guarantees each component matches its block.
        const Block = blockComponents[block._type] as ComponentType<{ block: SectionBlock }>;
        // Layout values: clean stega characters before handing them to Section.
        const settings = stegaClean(block.settings);
        // A wave sits on its neighbour: paint the neighbour's colour behind it,
        // so e.g. a steel blue top wave runs over the navy band above, not white.
        const above = stegaClean(sections[i - 1]?.settings?.background) ?? undefined;
        const below = stegaClean(sections[i + 1]?.settings?.background) ?? undefined;

        return (
          <Section
            key={block._key}
            background={settings?.background ?? "background"}
            top={toCurve(settings?.top)}
            bottom={toCurve(settings?.bottom)}
            topBackdrop={above}
            bottomBackdrop={below}
          >
            <Block block={block} />
          </Section>
        );
      })}
    </>
  );
}

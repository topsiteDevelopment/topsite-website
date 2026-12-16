import type { ComponentType } from "react";
import { stegaClean } from "@sanity/client/stega";
import { IconCardGrid } from "@/components/blocks/icon-card-grid/IconCardGrid";
import { MediaText } from "@/components/blocks/media-text/MediaText";
import Section, { type CurveDirection } from "@/components/sections/section/Section";
import type { BlockOf, SectionBlock, SectionBlockType } from "./types";

/**
 * Which component renders each block type. Typed against the generated query
 * types: add a block to the schema + query and TypeScript asks for its entry.
 */
const blockComponents: { [T in SectionBlockType]: ComponentType<{ block: BlockOf<T> }> } = {
  mediaText: MediaText,
  iconCardGrid: IconCardGrid,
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
      {sections.map((block) => {
        // Narrowing a union in a map doesn't carry into the lookup, so widen once here;
        // the map's type above already guarantees each component matches its block.
        const Block = blockComponents[block._type] as ComponentType<{ block: SectionBlock }>;
        // Layout values: clean stega characters before handing them to Section.
        const settings = stegaClean(block.settings);

        return (
          <Section
            key={block._key}
            background={settings?.background ?? "background"}
            top={toCurve(settings?.top)}
            bottom={toCurve(settings?.bottom)}
          >
            <Block block={block} />
          </Section>
        );
      })}
    </>
  );
}

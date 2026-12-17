import { MediaText } from "@/components/blocks/media-text/MediaText";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import type { BlockOf } from "@/components/sanity/page-builder/types";

export interface MediaTextListProps {
  block: BlockOf<"mediaTextList">;
}

/**
 * A heading and optional rich text above several `MediaText` rows, all in one
 * band. Content only: the page builder wraps it in a `Section`.
 */
export function MediaTextList({ block }: MediaTextListProps) {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      <SanityHeadingBody content={block} />
      {block.rows?.length ? (
        // Narrower than the page, like the design: rows read as one set under the heading.
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 md:gap-16">
          {block.rows.map((row) => (
            <MediaText key={row._key} block={row} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

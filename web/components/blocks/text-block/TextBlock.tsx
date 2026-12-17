import { SanityTextContent } from "@/components/sanity/text-content/SanityTextContent";
import type { BlockOf } from "@/components/sanity/page-builder/types";

export interface TextBlockProps {
  block: BlockOf<"textBlock">;
}

/**
 * A heading, rich text and optional buttons on their own, e.g. a call to action.
 * Content only: the page builder wraps it in a `Section` for the background and waves.
 */
export function TextBlock({ block }: TextBlockProps) {
  return (
    // Narrower than the page, so lines stay readable without an image beside them.
    <div className="mx-auto w-full max-w-4xl">
      <SanityTextContent content={block} />
    </div>
  );
}

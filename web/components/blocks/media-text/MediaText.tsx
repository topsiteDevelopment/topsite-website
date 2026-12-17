import { stegaClean } from "@sanity/client/stega";
import { SanityImage } from "@/components/sanity/image/SanityImage";
import { SanityTextContent } from "@/components/sanity/text-content/SanityTextContent";
import type { BlockOf } from "@/components/sanity/page-builder/types";

/** One row of the `mediaTextList` block: the same fields as `mediaText`. */
export type MediaTextRow = NonNullable<BlockOf<"mediaTextList">["rows"]>[number];

export interface MediaTextProps {
  block: BlockOf<"mediaText"> | MediaTextRow;
}

type ImageSize = "large" | "medium" | "small";

const imageSizes = {
  large: {
    cols: { left: "md:grid-cols-[3fr_2fr]", right: "md:grid-cols-[2fr_3fr]" },
    aspect: "aspect-2/1",
    sizes: "(min-width: 768px) 60vw, 100vw",
  },
  medium: {
    cols: { left: "md:grid-cols-2", right: "md:grid-cols-2" },
    aspect: "aspect-5/3",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  small: {
    cols: { left: "md:grid-cols-[1fr_2fr]", right: "md:grid-cols-[2fr_1fr]" },
    aspect: "aspect-square",
    sizes: "(min-width: 768px) 34vw, 100vw",
  },
} as const;

function toImageSize(value: string | null | undefined): ImageSize {
  return value === "large" || value === "small" ? value : "medium";
}

export function MediaText({ block }: MediaTextProps) {
  const { image } = block;
  const side = stegaClean(block.imagePosition) === "right" ? "right" : "left";
  const size = imageSizes[toImageSize(stegaClean(block.imageSize))];

  return (
    <div className={`grid items-center gap-10 md:gap-16 ${size.cols[side]}`}>
      {image?.asset && (
        <div
          className={`relative w-full overflow-hidden rounded-2xl ${size.aspect} ${
            side === "right" ? "md:order-last" : ""
          }`}
        >
          <SanityImage image={image} fill sizes={size.sizes} className="object-cover" />
        </div>
      )}
      <SanityTextContent content={block} />
    </div>
  );
}

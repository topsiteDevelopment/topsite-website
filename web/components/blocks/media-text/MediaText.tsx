import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";
import { TextContent } from "@/components/sanity/text-content/TextContent";
import { urlFor } from "@/sanity/image";
import { BlockOf } from "@/components/sanity/page-builder/types";

export interface MediaTextProps {
  block: BlockOf<"mediaText">;
}

/**
 * An image beside a heading, rich text and optional buttons. Content only: the
 * page builder wraps it in a `Section` for the background and waves.
 */
export function MediaText({ block }: MediaTextProps) {
  const { image } = block;
  // A layout decision, so clean it: in draft mode it may carry stega characters.
  const imageRight = stegaClean(block.imagePosition) === "right";

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
      {image?.asset && (
        <div
          className={`relative aspect-5/3 w-full overflow-hidden rounded-2xl ${
            imageRight ? "md:order-last" : ""
          }`}
        >
          <Image
            className="object-cover"
            src={urlFor(image).width(1000).height(600).url()}
            alt={image.alt ?? ""}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      )}
      <TextContent content={block} />
    </div>
  );
}

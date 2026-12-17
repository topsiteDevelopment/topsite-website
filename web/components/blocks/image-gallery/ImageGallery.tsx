import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";
import { Carousel } from "@/components/sections/carousel/Carousel";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import type { BlockOf } from "@/components/sanity/page-builder/types";
import { urlFor } from "@/sanity/image";

export interface ImageGalleryProps {
  block: BlockOf<"imageGallery">;
}

type GalleryImage = NonNullable<BlockOf<"imageGallery">["images"]>[number];
type ImageShape = keyof typeof shapes;
type Columns = keyof typeof columnWidths;

const shapes = {
  portrait: { aspect: "aspect-2/3", crop: [800, 1200] },
  square: { aspect: "aspect-square", crop: [1000, 1000] },
  landscape: { aspect: "aspect-3/2", crop: [1200, 800] },
} as const;

/** Each image's width from `md` up, and the matching `sizes` hint. Phones show 80% (carousel) or 100% (grid). */
const columnWidths = {
  2: { className: "md:basis-1/2", sizes: "(min-width: 768px) 50vw" },
  3: { className: "md:basis-1/3", sizes: "(min-width: 768px) 33vw" },
  4: {
    className: "md:basis-1/3 lg:basis-1/4",
    sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw",
  },
} as const;

function toShape(value: string | null | undefined): ImageShape {
  return value === "square" || value === "landscape" ? value : "portrait";
}

function toColumns(value: number | null | undefined): Columns {
  return value === 2 || value === 4 ? value : 3;
}

/**
 * The `imageGallery` block: a heading and optional rich text above images
 * cropped to one shape. Layouts:
 *  - "carouselOnMobile": swipe on phones, a centred grid on wider screens.
 *  - "grid": a grid everywhere (one column on phones).
 *  - "carousel": a carousel on every screen, `columns` images in view on wide screens.
 */
export function ImageGallery({ block }: ImageGalleryProps) {
  const shape = shapes[toShape(stegaClean(block.imageShape))];
  const columns = columnWidths[toColumns(Number(stegaClean(block.columns)))];
  const layout = stegaClean(block.layout);
  const images = block.images?.filter((image) => image.asset) ?? [];
  const [width, height] = shape.crop;

  const renderImage = (image: GalleryImage, mobileSize: string) => (
    <div className={`relative overflow-hidden rounded-xl shadow-md ${shape.aspect}`}>
      <Image
        className="object-cover"
        src={urlFor(image).width(width).height(height).url()}
        alt={image.alt ?? ""}
        fill
        sizes={`${columns.sizes}, ${mobileSize}`}
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      {block.heading && <SanityHeadingBody content={block} />}
      {images.length ? (
        layout !== "grid" ? (
          <Carousel
            mobileOnly={layout !== "carousel"}
            showArrows={layout === "carousel" ? "desktop" : false}
            showDots
            label={block.heading ?? "Image gallery"}
            slideClassName={`basis-[80%] ${columns.className}`}
          >
            {images.map((image) => (
              <div key={image._key}>{renderImage(image, "80vw")}</div>
            ))}
          </Carousel>
        ) : (
          <ul className="-ml-8 flex flex-wrap justify-center gap-y-8">
            {images.map((image) => (
              <li key={image._key} className={`basis-full pl-8 ${columns.className}`}>
                {renderImage(image, "100vw")}
              </li>
            ))}
          </ul>
        )
      ) : null}
    </div>
  );
}

import type { ComponentProps } from "react";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";

/** Portable Text from a query (the `blockContent` type), plain or stega-branded. */
export type RichTextValue = ComponentProps<typeof PortableText>["value"];

export interface RichTextProps {
  value: RichTextValue;
  /**
   * Centred text: list markers move inside the lines so they stay next to the
   * text. Set it when the text is centred (`text-center` on it or a parent).
   */
  centered?: boolean;
  /** Type size, colour or alignment from the caller, e.g. `text-sm`. */
  className?: string;
}

/** An `accessibleImage` block, as `blockContentFields` in sanity/queries.ts returns it. */
interface RichTextImage {
  asset?: { _ref?: string } | null;
  alt?: string | null;
}

/**
 * An image's size, read from its asset ID: Sanity writes it there, as in
 * "image-<id>-1200x1600-png". Null for a missing or unexpected ID.
 */
function imageSize(ref: string | undefined) {
  const match = ref?.match(/-(\d+)x(\d+)-\w+$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
}

/** Widest an image is drawn at, in CSS pixels: about a text column. */
const IMAGE_MAX_WIDTH = 768;

/**
 * How rich text looks everywhere on the site. Sets no colours: text, headings,
 * quote rules and link underlines take the colour of the Section around them.
 *
 * Tailwind's base styles reset headings to body size and remove list markers
 * from every `ul` and `ol` (so navigation lists need no reset); both come back
 * here, for rich text only.
 */
const components: PortableTextComponents = {
  block: {
    // Extra space above a heading (on top of the column's gap) groups it with
    // the text it introduces. Not on the first block, so the column starts flush.
    h2: ({ children }) => (
      <h2 className="text-xl font-semibold not-first:mt-4 md:text-2xl">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg font-semibold not-first:mt-2 md:text-xl">{children}</h3>
    ),
    h4: ({ children }) => <h4 className="font-semibold not-first:mt-2">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-current/30 pl-4 italic">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="flex list-disc flex-col gap-1 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="flex list-decimal flex-col gap-1 pl-6">{children}</ol>,
  },
  marks: {
    // The query resolves every link annotation to one `href` (see hrefField).
    link: ({ value, children }) => {
      const href: string | null | undefined = value?.href;
      // A link with no destination yet (unfinished in Studio): plain text.
      return href ? <Link href={href}>{children}</Link> : <>{children}</>;
    },
  },
  types: {
    accessibleImage: ({ value }: { value: RichTextImage }) => {
      const size = imageSize(value.asset?._ref);
      if (!value.asset || !size) return null;
      const width = Math.min(size.width, IMAGE_MAX_WIDTH);
      const height = Math.round((size.height / size.width) * width);

      return (
        <Image
          className="h-auto w-full max-w-(--image-max) rounded-2xl not-first:mt-2"
          style={{ ["--image-max" as string]: `${width}px` }}
          // 2x the drawn width, for sharp images on high-density screens.
          src={urlFor(value).width(width * 2).url()}
          alt={value.alt ?? ""}
          width={width}
          height={height}
          sizes={`(min-width: ${IMAGE_MAX_WIDTH}px) ${width}px, 100vw`}
        />
      );
    },
  },
};

/**
 * Renders Portable Text: paragraphs, h2 to h4 headings, quotes, lists, bold,
 * italic, links and images, with space between blocks.
 */
export function RichText({ value, centered = false, className }: RichTextProps) {
  return (
    <div
      className={[
        "flex flex-col gap-4",
        centered && "[&_:is(ul,ol)]:list-inside [&_:is(ul,ol)]:pl-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PortableText value={value} components={components} />
    </div>
  );
}

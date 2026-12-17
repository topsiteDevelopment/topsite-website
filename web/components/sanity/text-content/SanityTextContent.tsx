import { stegaClean, type StegaBranded } from "@sanity/client/stega";
import { RichText } from "@/components/sanity/rich-text/RichText";
import type { TEXT_CONTENT_FRAGMENT_RESULT } from "@/sanity.types";
import type { SanityHeadingBodyProps } from "./SanityHeadingBody";
import { textAlign } from "./SanityHeadingBody";
import { TextContent, type TextContentLink } from "./TextContent";

// What `textContentFields` in sanity/queries.ts returns: heading-body plus buttons.
type TextContentFields = NonNullable<TEXT_CONTENT_FRAGMENT_RESULT>;

/** Plain (stories) or stega-branded (fetched in draft mode). */
export type TextContentData = TextContentFields | StegaBranded<TextContentFields>;

export interface SanityTextContentProps extends Omit<
  SanityHeadingBodyProps,
  "content" | "children"
> {
  content: TextContentData;
}

/** `TextContent` fed from a query. Shared by `Hero` and blocks such as `MediaText`. */
export function SanityTextContent({ content, ...props }: SanityTextContentProps) {
  const { heading, body } = content;
  const align = textAlign(content.align);
  const links: TextContentLink[] = (content.links ?? []).flatMap((link) =>
    // A button with no destination yet (unfinished in Studio) is skipped.
    link.href
      ? [
          {
            label: link.label ?? "",
            href: link.href,
            variant: stegaClean(link.variant) ?? undefined,
          },
        ]
      : [],
  );

  return (
    <TextContent
      heading={heading}
      body={body?.length ? <RichText value={body} centered={align === "center"} /> : null}
      align={align}
      links={links}
      {...props}
    />
  );
}

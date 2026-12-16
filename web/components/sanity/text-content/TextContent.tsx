import { stegaClean, type StegaBranded } from "@sanity/client/stega";
import { Link } from "@/components/ui/link/Link";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";
import { HeadingBody, textAlign, type HeadingBodyProps } from "./HeadingBody";

// What `textContentFields` in sanity/queries.ts returns: heading-body plus buttons.
type HeroQueryResult = NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["hero"]>;
type TextContentFields = Pick<HeroQueryResult, "heading" | "body" | "align" | "links">;

/** Plain (stories) or stega-branded (fetched in draft mode). */
export type TextContentData = TextContentFields | StegaBranded<TextContentFields>;

export interface TextContentProps extends Omit<HeadingBodyProps, "content" | "children"> {
  /** The heading, rich text, buttons and alignment, straight from the query. */
  content: TextContentData;
}

/**
 * `HeadingBody` plus up to two buttons, aligned with the text. Shared by `Hero`
 * and page-builder blocks such as `MediaText`.
 */
export function TextContent({ content, ...props }: TextContentProps) {
  const { links } = content;
  // Buttons centre under a centred heading, also when the text stays left.
  const centered = textAlign(content.align) !== "left";

  return (
    <HeadingBody content={content} {...props}>
      {links?.length ? (
        <div className={`flex flex-wrap gap-x-8 gap-y-3 ${centered ? "justify-center" : ""}`}>
          {links.map((link) =>
            // A button with no destination yet (unfinished in Studio) is skipped.
            link.href ? (
              <Link
                key={link._key}
                href={link.href}
                variant={stegaClean(link.variant) ?? "primary"}
              >
                {link.label}
              </Link>
            ) : null,
          )}
        </div>
      ) : null}
    </HeadingBody>
  );
}

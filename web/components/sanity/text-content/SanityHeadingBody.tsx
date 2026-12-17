import { stegaClean, type StegaBranded } from "@sanity/client/stega";
import { RichText } from "@/components/sanity/rich-text/RichText";
import type { HEADING_BODY_FRAGMENT_RESULT } from "@/sanity.types";
import { HeadingBody, type HeadingBodyProps, type TextAlign } from "./HeadingBody";

// What `headingBodyFields` in sanity/queries.ts returns. Any block with the
// shared fields (hero, mediaText, ...) has these, so it can be passed whole.
type HeadingBodyFields = NonNullable<HEADING_BODY_FRAGMENT_RESULT>;

/** Plain (stories) or stega-branded (fetched in draft mode). */
export type HeadingBodyData = HeadingBodyFields | StegaBranded<HeadingBodyFields>;

export interface SanityHeadingBodyProps extends Omit<
  HeadingBodyProps,
  "heading" | "body" | "align"
> {
  content: HeadingBodyData;
}

/** The editor's alignment, stega markers removed; unset or unknown is "left". */
export function textAlign(align: string | null | undefined): TextAlign {
  const value = stegaClean(align);
  return value === "center" || value === "centerHeading" ? value : "left";
}

/** `HeadingBody` fed from a query: maps the Sanity fields onto its plain props. */
export function SanityHeadingBody({ content, ...props }: SanityHeadingBodyProps) {
  const { heading, body } = content;
  const align = textAlign(content.align);

  return (
    <HeadingBody
      heading={heading}
      body={body?.length ? <RichText value={body} centered={align === "center"} /> : null}
      align={align}
      {...props}
    />
  );
}

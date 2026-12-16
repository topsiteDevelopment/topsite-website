import type { ReactNode } from "react";
import { stegaClean, type StegaBranded } from "@sanity/client/stega";
import { RichText } from "@/components/sanity/rich-text/RichText";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";

// What `headingBodyFields` in sanity/queries.ts returns. Any block with the
// shared fields (hero, mediaText, ...) has these, so it can be passed whole.
type HeroQueryResult = NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["hero"]>;
type HeadingBodyFields = Pick<HeroQueryResult, "heading" | "body" | "align">;

/** Plain (stories) or stega-branded (fetched in draft mode). */
export type HeadingBodyData = HeadingBodyFields | StegaBranded<HeadingBodyFields>;

export interface HeadingBodyProps {
  /** The heading, rich text and alignment, straight from the query. */
  content: HeadingBodyData;
  /** 1 for the page's hero (one per page), 2 for sections. Also sets the type scale. */
  headingLevel?: 1 | 2;
  /** Short line above the heading. Only the hero has one in Studio. */
  eyebrow?: string | null;
  /** Rendered first, aligned with the text, e.g. the hero's chip. */
  before?: ReactNode;
  /** Rendered after the body, aligned with the text, e.g. buttons (see `TextContent`). */
  children?: ReactNode;
}

const levels = {
  1: {
    stack: "gap-8",
    heading: "text-4xl font-bold",
    body: "",
  },
  2: {
    stack: "gap-6",
    heading: "text-2xl font-semibold md:text-3xl",
    body: "text-sm leading-relaxed opacity-(--body-opacity) md:text-base",
  },
} as const;


export type TextAlign = "left" | "center" | "centerHeading";


export function textAlign(align: string | null | undefined): TextAlign {
  const value = stegaClean(align);
  return value === "center" || value === "centerHeading" ? value : "left";
}

/**
 * A text column: optional eyebrow, a heading and rich text, left-aligned,
 * centred, or with the heading centred over left-aligned text (for lists),
 * as the editor chose. Sets no colour, so it reads on any Section
 * background. For buttons too, use `TextContent`.
 */
export function HeadingBody({
  content,
  headingLevel = 2,
  eyebrow,
  before,
  children,
}: HeadingBodyProps) {
  const { heading, body } = content;
  const align = textAlign(content.align);
  const level = levels[headingLevel];
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <div
      className={`flex flex-col ${level.stack} ${align === "left" ? "items-start" : "items-center text-center"}`}
    >
      {before}
      {(eyebrow || heading) && (
        <div className="flex flex-col gap-4">
          {eyebrow && <p className="text-sm font-semibold text-secondary">{eyebrow}</p>}
          {heading && <Heading className={level.heading}>{heading}</Heading>}
        </div>
      )}
      {body?.length ? (
        <RichText
          value={body}
          centered={align === "center"}
          // Centre heading, left text: the parent's items-center centres this
          // block as a whole (it shrinks to fit); text-left starts its lines on the left.
          className={`${level.body} ${align === "centerHeading" ? "text-left" : ""}`}
        />
      ) : null}
      {children}
    </div>
  );
}

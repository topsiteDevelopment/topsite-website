import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type TextAlign = "left" | "center" | "centerHeading";

export interface HeadingBodyProps {
  heading?: ReactNode;
  /** Added to the heading, overriding its default size and weight where they clash. */
  headingClassName?: string;
  /** A string becomes one paragraph; pass JSX (e.g. several <p>, or <RichText>) for more. */
  body?: ReactNode;
  align?: TextAlign;
  headingLevel?: 1 | 2;
  eyebrow?: ReactNode;
  /** Added to the eyebrow, overriding its default size, weight and colour where they clash. */
  eyebrowClassName?: string;
  /** Rendered first, aligned with the text, e.g. the hero's chip. */
  before?: ReactNode;
  /** Rendered between the heading and the body. */
  afterHeading?: ReactNode;
  /** Rendered after the body, aligned with the text, e.g. buttons. */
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

/**
 * A text column: optional eyebrow, a heading and body text, left-aligned,
 * centred, or with the heading centred over left-aligned text (for lists).
 * Takes plain props; for Sanity content use `SanityHeadingBody`. Sets no
 * colour, so it reads on any Section background. For buttons too, use `TextContent`.
 */
export function HeadingBody({
  heading,
  headingClassName,
  body,
  align = "left",
  headingLevel = 2,
  eyebrow,
  eyebrowClassName,
  before,
  afterHeading,
  children,
}: HeadingBodyProps) {
  const level = levels[headingLevel];
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <div
      className={`flex flex-col ${level.stack} ${align === "left" ? "items-start" : "items-center text-center"}`}
    >
      {before}
      {(eyebrow || heading) && (
        <div className="flex flex-col gap-4">
          {eyebrow && (
            <p className={twMerge("text-sm font-semibold text-secondary", eyebrowClassName)}>
              {eyebrow}
            </p>
          )}
          {heading && (
            <Heading className={twMerge(level.heading, headingClassName)}>{heading}</Heading>
          )}
        </div>
      )}
      {afterHeading}
      {body ? (
        // Centre heading, left text: the parent's items-center centres this
        // block as a whole (it shrinks to fit); text-left starts its lines on the left.
        <div
          className={`flex flex-col gap-4 ${level.body} ${align === "centerHeading" ? "text-left" : ""}`}
        >
          {typeof body === "string" ? <p>{body}</p> : body}
        </div>
      ) : null}
      {children}
    </div>
  );
}

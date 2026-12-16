import type { ReactNode } from "react";
import { surfaces, textColours, type Surface, type TextColour } from "@/lib/styles";

export type SectionColour = Surface;
export type SectionForeground = TextColour;

/**
 * Which way a curve runs: "left" puts the wave's crest towards the left edge,
 * "right" mirrors it. `false` turns the curve off.
 */
export type CurveDirection = "left" | "right";

export interface SectionProps {
  /** Curve along the top edge. Defaults to "left"; pass `false` for a straight edge. */
  top?: CurveDirection | false;
  /** Curve along the bottom edge. Defaults to "left"; pass `false` for a straight edge. */
  bottom?: CurveDirection | false;
  /** Background colour. Defaults to "primary". */
  background?: SectionColour;
  /**
   * The colour of the section above, painted behind the top curve so the wave
   * sits on it (e.g. a steel blue wave over navy). Defaults to transparent: the page shows.
   */
  topBackdrop?: SectionColour;
  /** The colour of the section below, painted behind the bottom curve. Defaults to transparent. */
  bottomBackdrop?: SectionColour;
  /** Text colour. Defaults to the foreground that matches `background`. */
  foreground?: SectionForeground;
  /** Extra classes for the content area (padding, layout). */
  className?: string;
  children: ReactNode;
}

// One wave in a 1440×120 box: starts mid-height, crests near the left,
// dips past the middle and lifts again at the right edge. Top and bottom
// curves share it, so the two edges run parallel like a ribbon.
const WAVE = "M0,55 C240,-5 480,5 760,65 S1240,95 1440,25";
const TOP_PATH = `${WAVE} V120 H0 Z`; // fill below the wave
const BOTTOM_PATH = `${WAVE} V0 H0 Z`; // fill above the wave

function Curve({
  path,
  direction,
  fill,
  className,
}: {
  path: string;
  direction: CurveDirection;
  fill: string;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-12 w-full sm:h-16 lg:h-24 ${fill} ${
        direction === "right" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path d={path} />
    </svg>
  );
}

export default function Section({
  top = "left",
  bottom = "left",
  background = "primary",
  topBackdrop,
  bottomBackdrop,
  foreground,
  className = "",
  children,
}: SectionProps) {
  const colour = surfaces[background];
  const text = foreground ? textColours[foreground] : colour.text;

  return (
    <section className={`relative ${text} ${colour.ring}`}>
      {/* -mb-px / -mt-px overlap the content by a pixel to hide sub-pixel seams. */}
      {top && (
        <Curve
          path={TOP_PATH}
          direction={top}
          fill={colour.fill}
          className={`-mb-px ${topBackdrop ? surfaces[topBackdrop].bg : ""}`}
        />
      )}

      <div className={colour.bg}>
        <div className={`mx-auto max-w-7xl px-6 py-12 lg:py-16 ${className}`}>{children}</div>
      </div>

      {bottom && (
        <Curve
          path={BOTTOM_PATH}
          direction={bottom}
          fill={colour.fill}
          className={`-mt-px ${bottomBackdrop ? surfaces[bottomBackdrop].bg : ""}`}
        />
      )}
    </section>
  );
}

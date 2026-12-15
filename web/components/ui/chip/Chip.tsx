import type { HTMLAttributes } from "react";
import { chipStyles, type ChipVariant } from "@/lib/styles";

export type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  /** Colour treatment. Defaults to "outline". */
  variant?: ChipVariant;
};

/** Small pill label for a page name, category or tag. Not interactive. */
export function Chip({ variant, className, ...props }: ChipProps) {
  return <span {...props} className={chipStyles({ variant, className })} />;
}

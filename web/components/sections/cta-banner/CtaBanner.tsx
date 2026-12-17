import type { ReactNode } from "react";
import { surfaces, type Surface } from "@/lib/styles";
import { Wave } from "@/components/sections/wave/Wave";

export interface CtaBannerProps {
  /** The colour of the section above, behind the wave. Defaults to "primary" (navy). */
  backdrop?: Surface;
  /** The banner's text and buttons, e.g. a centred `TextContent` or `SanityTextContent`. */
  children: ReactNode;
}

/**
 * A closing call to action: a steel band opening with a wave out of the section
 * above. Layout only: pass the text and buttons as children.
 */
export function CtaBanner({ backdrop = "primary", children }: CtaBannerProps) {
  const steel = surfaces.secondary;

  return (
    <section className={`${steel.text} ${steel.ring}`}>
      {/* Flipped so it's high on the left, like the design. -mb-px hides any seam with the band. */}
      <Wave fill="secondary" backdrop={backdrop} flip className="-mb-px h-16 sm:h-24 lg:h-32" />
      <div className={steel.bg}>
        <div className="mx-auto max-w-3xl px-6 pt-24 pb-20 lg:pb-28">{children}</div>
      </div>
    </section>
  );
}

import { TextContent, type TextContentProps } from "@/components/sanity/text-content/TextContent";
import { surfaces, type Surface } from "@/lib/styles";
import { Wave } from "@/components/sections/wave/Wave";

export interface CtaBannerProps extends TextContentProps {
  /** The colour of the section above, behind the wave. Defaults to "primary" (navy). */
  backdrop?: Surface;
}

/**
 * A closing call to action: a steel band with centred heading, text and
 * buttons, opening with a wave out of the section above. Takes the same plain
 * props as `TextContent`, plus `backdrop`.
 */
export function CtaBanner({ align = "center", backdrop = "primary", ...props }: CtaBannerProps) {
  const steel = surfaces.secondary;

  return (
    <section className={`${steel.text} ${steel.ring}`}>
      {/* Flipped so it's high on the left, like the design. -mb-px hides any seam with the band. */}
      <Wave fill="secondary" backdrop={backdrop} flip className="-mb-px h-16 sm:h-24 lg:h-32" />
      <div className={steel.bg}>
        <div className="mx-auto max-w-3xl px-6 pt-24 pb-20 lg:pb-28">
          <TextContent align={align} {...props} />
        </div>
      </div>
    </section>
  );
}

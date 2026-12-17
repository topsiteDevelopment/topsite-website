import Image from "next/image";

/** Rows of a `CardGrid` each icon card spans: pass it as `rowsPerCard`. */
export const ICON_CARD_ROWS = 2;

const ICON_SIZE = 36;

export interface IconCardProps {
  title: string;
  /** Shown below the title. */
  description?: string | null;
  /** URL of a square icon, shown at 36px. Decorative: the title says what the card is about. */
  iconUrl?: string | null;
  /**
   * The title's heading level: one below the heading the cards sit under.
   * Defaults to 3, for cards under a section's `<h2>`. Changes only the
   * element, not the look, so the outline stays right wherever the cards go.
   */
  headingLevel?: 2 | 3 | 4;
}

/**
 * An icon and title, with an optional description below. Renders an `<li>`
 * spanning ICON_CARD_ROWS rows of a subgrid: place it in a `CardGrid`, so
 * titles and descriptions line up across the cards of a row.
 */
export function IconCard({ title, description, iconUrl, headingLevel = 3 }: IconCardProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <li className="row-span-2 grid grid-rows-subgrid gap-y-3 border-2 border-primary p-6 rounded-lg  justify-center">
      <div className="flex items-center justify-center gap-3">
        {iconUrl && (
          <Image className="shrink-0" src={iconUrl} alt="" width={ICON_SIZE} height={ICON_SIZE} />
        )}
        <Heading className="text-lg font-semibold text-balance">{title}</Heading>
      </div>
      {description && (
        <p className="text-sm leading-relaxed opacity-(--body-opacity) text-center text-balance">
          {description}
        </p>
      )}
    </li>
  );
}

import Image from "next/image";

/** Rows of a `CardGrid` each icon card spans: pass it as `rowsPerCard`. */
export const ICON_CARD_ROWS = 2;

const ICON_SIZE = 36;

export interface IconCardProps {
  title: string;
  description?: string | null;
  iconUrl?: string | null;
  headingLevel?: 2 | 3 | 4;
  className?: string | null;
}

export function IconCard({
  title,
  description,
  iconUrl,
  headingLevel = 3,
  className,
}: IconCardProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <li
      className={`row-span-2 grid grid-rows-subgrid gap-y-3 border-2 border-primary p-6 rounded-lg  justify-center ${className ?? ""}`}
    >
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

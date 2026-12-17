import { stegaClean } from "@sanity/client/stega";
import { CardGrid } from "@/components/cards/card-grid/CardGrid";
import { ICON_CARD_ROWS, IconCard } from "@/components/cards/icon-card/IconCard";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import type { BlockOf } from "@/components/sanity/page-builder/types";
import { urlFor } from "@/sanity/image";

export interface IconCardGridProps {
  block: BlockOf<"iconCardGrid">;
}

/**
 * The `iconCardGrid` block: a heading and optional rich text above a
 * `CardGrid` of `IconCard`s, then optional text below the cards. Only maps Sanity data to their props; the layout
 * lives in those components. The page builder wraps it in a `Section`.
 */
export function IconCardGrid({ block }: IconCardGridProps) {
  const columns = Number(stegaClean(block.columns)) || undefined;

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <SanityHeadingBody content={block} />
      {block.cards?.length ? (
        <CardGrid columns={columns} rowsPerCard={ICON_CARD_ROWS}>
          {block.cards.map((card) => (
            <IconCard
              key={card._key}
              title={card.title ?? ""}
              description={card.description}
              iconUrl={card.icon?.asset ? urlFor(card.icon).width(72).height(72).url() : null}
            />
          ))}
        </CardGrid>
      ) : null}
      {block.footer?.heading && <SanityHeadingBody content={block.footer} />}
    </div>
  );
}

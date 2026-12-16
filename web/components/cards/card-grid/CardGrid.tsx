import type { CSSProperties, ReactNode } from "react";

export interface CardGridProps {
  columns?: number;
  minCardWidth?: string;
  rowsPerCard?: number;
  children: ReactNode;
  className?: string;
}

/** Space between columns. Also used to work out each column's width. */
const COLUMN_GAP = "2rem";


function gridColumns(columns: number, minCardWidth: string) {
  const columnWidth = `calc((100% - ${columns - 1} * ${COLUMN_GAP}) / ${columns})`;
  return `repeat(auto-fill, minmax(max(${minCardWidth}, ${columnWidth}), 1fr))`;
}


export function CardGrid({
  columns = 3,
  minCardWidth = "16rem",
  rowsPerCard = 1,
  children,
  className,
}: CardGridProps) {
  const style: CSSProperties = {
    gridTemplateColumns: gridColumns(columns, minCardWidth),
    gridAutoRows: [...Array<string>(rowsPerCard - 1).fill("auto"), "1fr"].join(" "),
    columnGap: COLUMN_GAP,
  };

  return (
    <ul className={["grid gap-y-10", className].filter(Boolean).join(" ")} style={style}>
      {children}
    </ul>
  );
}

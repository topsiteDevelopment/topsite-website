import type { StegaBranded } from "@sanity/client/stega";
import type { SECTIONS_FRAGMENT_RESULT } from "@/sanity.types";

/** One item of a `sections` array, as `sectionsFields` in sanity/queries.ts returns it. */
export type QueryBlock = NonNullable<NonNullable<SECTIONS_FRAGMENT_RESULT>["sections"]>[number];

/**
 * A page-builder block, plain (stories) or stega-branded (fetched in draft
 * mode). `_type` and `_key` stay plain either way, so switching on `_type` works.
 */
export type SectionBlock = QueryBlock | StegaBranded<QueryBlock>;

/** Every block type name, e.g. "mediaText". */
export type SectionBlockType = QueryBlock["_type"];

/** The block of one type, e.g. `BlockOf<"mediaText">`: what that block's component receives. */
export type BlockOf<T extends SectionBlockType> = Extract<SectionBlock, { _type: T }>;

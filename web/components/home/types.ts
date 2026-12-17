import type { StegaBranded } from "@sanity/client/stega";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity.types";

/** The home page document, as `HOME_PAGE_QUERY` returns it. */
export type HomePageData = NonNullable<HOME_PAGE_QUERY_RESULT>;

/**
 * One section of the home page, e.g. `HomeSection<"process">`: plain (stories)
 * or stega-branded (fetched in draft mode).
 */
export type HomeSection<K extends keyof HomePageData> =
  NonNullable<HomePageData[K]> | StegaBranded<NonNullable<HomePageData[K]>>;

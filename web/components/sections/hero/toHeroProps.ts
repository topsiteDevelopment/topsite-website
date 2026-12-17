import type { HeroData, HeroQueryResult } from "./Hero";

/**
 * A page's hero, ready for `<Hero>`: the heading falls back to the page's title
 * until an editor writes one, and a page with no hero yet gets an empty one
 * (just that title).
 *
 * The query projects every hero field, null when unset, so only the heading
 * needs filling in. Generic so a stega-branded hero (draft mode) stays branded
 * and a plain one stays plain; pass the title from the same fetch.
 */
export function toHeroProps<T extends HeroData>(
  hero: T | null | undefined,
  fallbackTitle: T["heading"],
): T | HeroQueryResult {
  if (!hero) {
    return {
      eyebrow: null,
      heading: fallbackTitle,
      body: null,
      align: null,
      image: null,
      links: null,
    };
  }
  return { ...hero, heading: hero.heading ?? fallbackTitle };
}

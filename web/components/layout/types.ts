import type { StegaBranded } from "@sanity/client/stega";
import type { MENUS_QUERY_RESULT, SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";

/**
 * Shapes of `MENUS_QUERY` and `SITE_SETTINGS_QUERY`, plain (stories) or
 * stega-branded (draft mode). `href` and `_type` are never stega-encoded.
 */
type Menus = NonNullable<MENUS_QUERY_RESULT>;
type HeaderQuery = NonNullable<Menus["header"]>;
type FooterQuery = NonNullable<Menus["footer"]>;
/** Plain (no stega): what fixtures use, so stories can spread and override them. */
export type SettingsQuery = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

export type HeaderMenu = HeaderQuery | StegaBranded<HeaderQuery>;
export type FooterMenu = FooterQuery | StegaBranded<FooterQuery>;
export type SiteSettings = SettingsQuery | StegaBranded<SettingsQuery>;

/** One header item: a link, or a group shown as a dropdown. */
export type HeaderItem = NonNullable<HeaderMenu["items"]>[number];

/** A link as every menu query returns it. `href` is null when the target page is gone. */
export type NavLinkData = { _key: string; label: string | null; href: string | null };

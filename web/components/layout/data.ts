import { cachedSanity, type DynamicFetchOptions } from "@/sanity/live";
import { MENUS_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/queries";

/** Site settings and menus for the header and footer. Cached, so both can call it. */
export async function getLayoutData(options: DynamicFetchOptions) {
  const [{ data: settings }, { data: menus }] = await Promise.all([
    cachedSanity({ query: SITE_SETTINGS_QUERY, ...options }),
    cachedSanity({ query: MENUS_QUERY, ...options }),
  ]);
  return { settings, menus };
}

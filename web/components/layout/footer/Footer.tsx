import { cacheLife } from "next/cache";
import { renderWithDraftMode } from "@/sanity/draft";
import { getLayoutData } from "../data";
import { SiteFooter } from "./SiteFooter";

/**
 * The year for the copyright line. Cache Components can't read the clock while
 * prerendering, except inside a cache; cached for a day, so the footer stays in
 * the static shell and the year rolls over within a day of New Year.
 */
async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** The site footer, with settings and menus from Sanity. Used once, in the root layout. */
export default function Footer() {
  return renderWithDraftMode(async (options) => {
    const [{ settings, menus }, year] = await Promise.all([
      getLayoutData(options),
      getCopyrightYear(),
    ]);
    return <SiteFooter settings={settings} menu={menus?.footer ?? null} year={year} />;
  });
}

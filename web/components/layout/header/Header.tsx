import { renderWithDraftMode } from "@/sanity/draft";
import { getLayoutData } from "../data";
import { SiteHeader } from "./SiteHeader";

/**
 * Pages whose hero runs up under the header (with `-mt-20`), so the header
 * starts glassy over the photo there. Add a path here when another page gets one.
 */
const OVERLAY_PATHS = ["/"] as const;

/** The site header, with settings and menus from Sanity. Used once, in the root layout. */
export default function Header() {
  return renderWithDraftMode(async (options) => {
    const { settings, menus } = await getLayoutData(options);
    return (
      <SiteHeader settings={settings} menu={menus?.header ?? null} overlayPaths={OVERLAY_PATHS} />
    );
  });
}

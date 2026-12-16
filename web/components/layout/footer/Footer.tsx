import { renderWithDraftMode } from "@/sanity/draft";
import { getLayoutData } from "../data";
import { SiteFooter } from "./SiteFooter";

/** The site footer, with settings and menus from Sanity. Used once, in the root layout. */
export default function Footer() {
  return renderWithDraftMode(async (options) => {
    const { settings, menus } = await getLayoutData(options);
    return <SiteFooter settings={settings} menu={menus?.footer ?? null} />;
  });
}

import { renderWithDraftMode } from "@/sanity/draft";
import { getLayoutData } from "../data";
import { SiteHeader } from "./SiteHeader";

/** The site header, with settings and menus from Sanity. Used once, in the root layout. */
export default function Header() {
  return renderWithDraftMode(async (options) => {
    const { settings, menus } = await getLayoutData(options);
    return <SiteHeader settings={settings} menu={menus?.header ?? null} />;
  });
}

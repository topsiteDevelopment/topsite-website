import type { StructureResolver } from "sanity/structure";
import { HomeIcon } from "@sanity/icons/Home";
import { CogIcon } from "@sanity/icons/Cog";
import { MenuIcon } from "@sanity/icons/Menu";
import { CopyIcon } from "@sanity/icons/Copy";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().title("Home page").icon(HomeIcon).singleton("homePage"),
      S.documentTypeListItem("page").title("Pages"),
      S.divider(),
      S.documentTypeListItem("service").title("Services"),
      S.divider(),
      S.documentTypeListItem("template").title("Templates").icon(CopyIcon),
      S.divider(),
      S.listItem().title("Site settings").icon(CogIcon).singleton("siteSettings"),
      S.listItem().title("Menus").icon(MenuIcon).singleton("menus"),
    ]);

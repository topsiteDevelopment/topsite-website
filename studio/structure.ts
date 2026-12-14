import type { StructureResolver } from "sanity/structure";
import { HomeIcon } from "@sanity/icons/Home";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().title("Home page").icon(HomeIcon).singleton("homePage"),
      S.divider(),
      S.documentTypeListItem("service").title("Services"),
      S.divider(),
      S.documentTypeListItem("post").title("Blog posts"),
      S.documentTypeListItem("author").title("Authors"),
    ]);

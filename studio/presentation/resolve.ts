import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";
import { pathFor, ROUTES, ROUTED_TYPES } from "@topsite/routes";

// Tells Presentation where each document shows up on the site, so you can jump
// from a document to its page (and the page iframe follows the document).
// Routes come from @topsite/routes, the same map the website uses for links.

// Documents that appear on every page: point at the home page as a representative one.
const everyPage = (message: string) =>
  defineLocations({ message, locations: [{ title: "Home", href: ROUTES.homePage }] });

export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    homePage: defineLocations({
      message: "This document is the home page",
      locations: [{ title: "Home", href: ROUTES.homePage }],
    }),
    contactPage: defineLocations({
      message: "This document is the contact page",
      locations: [{ title: "Contact", href: ROUTES.contactPage }],
    }),
    siteSettings: everyPage("Used on every page"),
    menus: everyPage("The header and footer on every page"),
    page: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => {
        const href = pathFor("page", doc?.slug);
        return { locations: href ? [{ title: doc?.title || "Untitled", href }] : [] };
      },
    }),
    service: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => {
        const href = pathFor("service", doc?.slug);
        return { locations: href ? [{ title: doc?.title || "Untitled", href }] : [] };
      },
    }),
  },
  // Clicking a link inside the preview opens the matching document. Route
  // patterns use the same `:slug` syntax as ROUTES. A route without a slug is a
  // singleton, whose ID is its type name (see sanity.config.ts).
  mainDocuments: ROUTED_TYPES.map((type) => ({
    route: ROUTES[type],
    filter: ROUTES[type].includes(":slug")
      ? `_type == "${type}" && slug.current == $slug`
      : `_id == "${type}"`,
  })),
};

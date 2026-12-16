import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";

// Tells Presentation where each document shows up on the site, so you can jump
// from a document to its page (and the page iframe follows the document).
export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    homePage: defineLocations({
      message: "This document is the home page",
      locations: [{ title: "Home", href: "/" }],
    }),
    // Shown on every page, so point at the home page as a representative one.
    siteSettings: defineLocations({
      message: "Used on every page",
      locations: [{ title: "Home", href: "/" }],
    }),
    menus: defineLocations({
      message: "The header and footer on every page",
      locations: [{ title: "Home", href: "/" }],
    }),
    page: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: doc?.slug ? [{ title: doc.title || "Untitled", href: `/${doc.slug}` }] : [],
      }),
    }),
    service: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: doc?.slug
          ? [
              { title: doc.title || "Untitled", href: `/services/${doc.slug}` },
              { title: "Services", href: "/services" },
            ]
          : [],
      }),
    }),
    post: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: doc?.slug
          ? [
              { title: doc.title || "Untitled", href: `/blog/${doc.slug}` },
              { title: "Blog", href: "/blog" },
            ]
          : [],
      }),
    }),
  },
  // Clicking a link inside the preview opens the matching document.
  mainDocuments: [
    { route: "/", filter: `_id == "homePage"` },
    { route: "/:slug", filter: `_type == "page" && slug.current == $slug` },
    { route: "/services/:slug", filter: `_type == "service" && slug.current == $slug` },
    { route: "/blog/:slug", filter: `_type == "post" && slug.current == $slug` },
  ],
};

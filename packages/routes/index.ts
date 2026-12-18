/**
 * Every document type that has its own page on the site, and that page's URL.
 * The single source of truth for routes, shared by:
 * - the web app: resolving links (`INTERNAL_LINK_HREF_CASES` in GROQ, `pathFor` in TS)
 * - the Studio: Presentation's document locations and main documents
 *
 * Adding a routed type: add it here AND to `INTERNAL_LINK_HREF_CASES` below,
 * then add its page under web/app/. web/__tests__/routes.test.ts fails until
 * all three agree.
 */
export const ROUTES = {
  homePage: "/",
  contactPage: "/contact",
  page: "/:slug",
  service: "/services/:slug",
} as const;

export type RoutedType = keyof typeof ROUTES;

export const ROUTED_TYPES = Object.keys(ROUTES) as RoutedType[];

/**
 * The URL of a document, or null when its route needs a slug and it has none.
 * Pass the type as `_type` returns it; unknown types also give null.
 */
export function pathFor(type: string, slug?: string | null): string | null {
  if (!(type in ROUTES)) return null;
  const pattern = ROUTES[type as RoutedType];
  if (!pattern.includes(":slug")) return pattern;
  return slug ? pattern.replace(":slug", slug) : null;
}

/**
 * The cases of a GROQ `select()` that turn an `internalLink` reference into a
 * path: the same routes as `ROUTES`, in GROQ.
 *
 * A literal on purpose: Sanity TypeGen reads queries statically and can't
 * evaluate code that builds them (a `.map()` over `ROUTES`), so this can't be
 * generated. The routes test checks it against `ROUTES` instead.
 */
export const INTERNAL_LINK_HREF_CASES = `
  internalLink->_type == "homePage" => "/",
  internalLink->_type == "contactPage" => "/contact",
  internalLink->_type == "page" => "/" + internalLink->slug.current,
  internalLink->_type == "service" => "/services/" + internalLink->slug.current
`;

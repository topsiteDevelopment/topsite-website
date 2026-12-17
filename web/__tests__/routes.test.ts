import { existsSync } from "node:fs";
import path from "node:path";
import { INTERNAL_LINK_HREF_CASES, pathFor, ROUTED_TYPES, ROUTES } from "@topsite/routes";

/**
 * Routes are defined once in @topsite/routes, but two things can't be derived
 * from that map: the GROQ that resolves links (TypeGen needs a literal) and
 * the page files under app/ (Next routes by folder). These tests fail when
 * either drifts from ROUTES.
 */

/** "/services/:slug" → "app/services/[slug]/page.tsx" */
function pageFileFor(pattern: string) {
  const segments = pattern
    .split("/")
    .filter(Boolean)
    .map((s) => s.replace(/^:(.+)$/, "[$1]"));
  return path.join(__dirname, "..", "app", ...segments, "page.tsx");
}

/** The GROQ `select()` cases, one per line, whitespace collapsed. */
const groqCases = INTERNAL_LINK_HREF_CASES.split(",")
  .map((line) => line.replace(/\s+/g, " ").trim())
  .filter(Boolean);

describe("ROUTES", () => {
  it.each(ROUTED_TYPES)("%s has a page under app/", (type) => {
    expect(existsSync(pageFileFor(ROUTES[type]))).toBe(true);
  });

  it.each(ROUTED_TYPES)("%s resolves the same way in GROQ", (type) => {
    const [prefix] = ROUTES[type].split(":slug");
    const expected = ROUTES[type].includes(":slug")
      ? `internalLink->_type == "${type}" => "${prefix}" + internalLink->slug.current`
      : `internalLink->_type == "${type}" => "${prefix}"`;
    expect(groqCases).toContain(expected);
  });

  it("has no GROQ case for a type that isn't routed", () => {
    expect(groqCases).toHaveLength(ROUTED_TYPES.length);
  });
});

describe("pathFor", () => {
  it("fills in the slug", () => {
    expect(pathFor("service", "seo")).toBe("/services/seo");
    expect(pathFor("page", "about")).toBe("/about");
  });

  it("ignores the slug for routes without one", () => {
    expect(pathFor("homePage", "anything")).toBe("/");
  });

  it("returns null without a slug, or for an unknown type", () => {
    expect(pathFor("service", null)).toBeNull();
    expect(pathFor("post", "hello")).toBeNull();
  });
});

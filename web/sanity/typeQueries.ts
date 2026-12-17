/**
 * TYPES ONLY: never import this file. ESLint blocks it (see eslint.config.mjs).
 *
 * Queries that are never fetched. Each exists only so TypeGen emits the shape
 * of a shared projection (HERO_FRAGMENT → HERO_FRAGMENT_RESULT in
 * sanity.types.ts), for components that render it on any page. Typing a
 * component from one page's query result would break if that page changed.
 * Import the generated `*_RESULT` types from "@/sanity.types" instead.
 *
 * The filters (`*[defined(hero)][0]` ...) only give TypeGen a document to
 * project from; any document type with that field works.
 */
import { defineQuery } from "next-sanity";
import { headingBodyFields, heroFields, sectionsFields, textContentFields } from "./queries";

/** HERO_FRAGMENT_RESULT: a hero, as `heroFields` projects it. Rendered by <Hero>. */
export const HERO_FRAGMENT = defineQuery(`*[defined(hero)][0].hero {
    ${heroFields}
  }`);

/** HEADING_BODY_FRAGMENT_RESULT: heading, rich text and alignment. Rendered by <SanityHeadingBody>. */
export const HEADING_BODY_FRAGMENT = defineQuery(`*[defined(hero)][0].hero {
    ${headingBodyFields}
  }`);

/** TEXT_CONTENT_FRAGMENT_RESULT: the same plus buttons. Rendered by <SanityTextContent>. */
export const TEXT_CONTENT_FRAGMENT = defineQuery(`*[defined(hero)][0].hero {
    ${textContentFields}
  }`);

/** SECTIONS_FRAGMENT_RESULT: a page-builder `sections` array. Rendered by <PageBuilder>. */
export const SECTIONS_FRAGMENT = defineQuery(`*[defined(sections)][0]{
    ${sectionsFields}
  }`);

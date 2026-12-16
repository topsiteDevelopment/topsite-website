import { defineQuery } from "next-sanity";

// Shared projections. TypeGen resolves these constants inside the queries below.
const imageFields = `
  _type,
  asset,
  hotspot,
  crop,
  alt
`;

// Turns a link's destination (see linkTargetFields in the Studio) into one URL.
// Keep the routes in sync with studio/presentation/resolve.ts and web/app/.
const hrefField = `
  "href": select(
    linkType == "external" => url,
    internalLink->_type == "homePage" => "/",
    internalLink->_type == "page" => "/" + internalLink->slug.current,
    internalLink->_type == "service" => "/services/" + internalLink->slug.current,
    internalLink->_type == "post" => "/blog/" + internalLink->slug.current
  )
`;

// Button links (the `link` object).
const linkFields = `
  _key,
  label,
  variant,
  ${hrefField}
`;

// Rich text: images get their fields; link annotations get a resolved href so
// <PortableText /> can render them as normal <a href> links.
const blockContentFields = `
  ...,
  _type == "accessibleImage" => { ${imageFields} },
  _type == "block" => {
    markDefs[]{
      ...,
      _type == "link" => { _key, _type, ${hrefField} }
    }
  }
`;

// Shared by every page type. Each SEO value is an optional override: when it's
// empty, fall back to the page's own content. A type without one of these
// fields (e.g. a post has no "summary") just skips to the next fallback.
const seoFields = `
  "seo": {
    "title": coalesce(seo.title, title),
    "description": coalesce(seo.description, summary, excerpt, pt::text(hero.body)),
    "image": coalesce(seo.image, hero.image, mainImage){ ${imageFields} },
    "noIndex": seo.noIndex == true
  }
`;

const serviceCardFields = `
  _id,
  title,
  "slug": slug.current,
  summary,
  "image": hero.image { ${imageFields} }
`;

const postCardFields = `
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage { ${imageFields} },
  author->{ name, role, image { ${imageFields} } }
`;

// Shared text fields (see studio/schemaTypes/objects/text-content.ts).
// Heading, rich text and alignment: rendered by <HeadingBody />.
const headingBodyFields = `
  heading,
  body[] { ${blockContentFields} },
  align
`;

// The same plus buttons: rendered by <TextContent />.
const textContentFields = `
  ${headingBodyFields},
  links[] { ${linkFields} }
`;

const heroFields = `
  eyebrow,
  ${textContentFields},
  image { ${imageFields} }
`;

/* ------------------------------------------------------------------ */
/* Page builder                                                       */
/* ------------------------------------------------------------------ */

// One projection per block type (see studio/schemaTypes/objects/blocks).
// Also each row of mediaTextList: both render with <MediaText />.
const mediaTextFields = `
  image { ${imageFields} },
  imagePosition,
  imageSize,
  ${textContentFields}
`;

const mediaTextListFields = `
  ${headingBodyFields},
  rows[] { _key, ${mediaTextFields} }
`;

const textBlockFields = `
  ${textContentFields}
`;

const iconCardGridFields = `
  ${headingBodyFields},
  cards[] {
    _key,
    icon { ${imageFields} },
    title,
    description
  },
  columns,
  footer { ${headingBodyFields} }
`;

const imageGalleryFields = `
  ${headingBodyFields},
  images[] { _key, ${imageFields} },
  layout,
  columns,
  imageShape
`;

// The `sections` array. Settings are projected once for every block; each
// block type adds its own fields. New block: add one `_type == ...` line here.
const sectionsFields = `
  sections[]{
    _key,
    _type,
    settings { background, top, bottom },
    _type == "mediaText" => { ${mediaTextFields} },
    _type == "mediaTextList" => { ${mediaTextListFields} },
    _type == "textBlock" => { ${textBlockFields} },
    _type == "iconCardGrid" => { ${iconCardGridFields} },
    _type == "imageGallery" => { ${imageGalleryFields} }
  }
`;

/* ------------------------------------------------------------------ */
/* Static params (any type with a slug)                               */
/* ------------------------------------------------------------------ */

// For generateStaticParams: pass $type ("service", "post", ...).
export const SLUGS_BY_TYPE_QUERY = defineQuery(`
  *[_type == $type && defined(slug.current)]{ "slug": slug.current }
`);

/* ------------------------------------------------------------------ */
/* Site Settings                                                      */
/* ------------------------------------------------------------------ */

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  title,
  description,
  logo { ${imageFields} }
}`);

/* ------------------------------------------------------------------ */
/* Menus                                                              */
/* ------------------------------------------------------------------ */

// A menu item (navLink in the Studio): label and resolved href.
const navLinkFields = `
  _key,
  _type,
  label,
  ${hrefField}
`;

// Header items are links or groups (dropdowns); footer columns are groups.
export const MENUS_QUERY = defineQuery(`*[_id == "menus"][0]{
  header {
    items[] {
      _key,
      _type,
      label,
      _type == "navLink" => { ${hrefField} },
      _type == "navGroup" => { links[] { ${navLinkFields} } }
    },
    cta { ${linkFields} }
  },
  footer {
    columns[] { _key, label, links[] { ${navLinkFields} } },
    legal[] { ${navLinkFields} }
  }
}`);

/* ------------------------------------------------------------------ */
/* Home page                                                          */
/* ------------------------------------------------------------------ */

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "homePage"][0]{
    title,
    hero {
      ${heroFields}
    },
    intro[] { ${blockContentFields} },
    "featuredServices": featuredServices[]->{ ${serviceCardFields} },
    "featuredPosts": coalesce(
      featuredPosts[]->{ ${postCardFields} },
      *[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...3]{ ${postCardFields} }
    ),
    ${seoFields}
  }
`);

/* ------------------------------------------------------------------ */
/* Pages (About, Contact, ...)                                        */
/* ------------------------------------------------------------------ */

export const PAGE_QUERY = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    ${seoFields}
  }`);

/* ------------------------------------------------------------------ */
/* Services (one shared template)                                     */
/* ------------------------------------------------------------------ */

export const SERVICES_QUERY = defineQuery(
  `*[_type == "service" && defined(slug.current)] | order(title asc){ ${serviceCardFields} }`,
);

export const SERVICE_QUERY = defineQuery(`*[_type == "service" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    summary,
    hero {
      ${heroFields}
    },
    ${sectionsFields},
    ${seoFields}
  }`);

/* ------------------------------------------------------------------ */
/* Blog                                                               */
/* ------------------------------------------------------------------ */

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc){ ${postCardFields} }
`);

export const POST_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    mainImage { ${imageFields} },
    author->{ name, role, bio, image { ${imageFields} } },
    "relatedServices": relatedServices[]->{ ${serviceCardFields} },
    body[] { ${blockContentFields} },
    ${seoFields}
  }
`);

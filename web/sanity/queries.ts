import { INTERNAL_LINK_HREF_CASES } from "@topsite/routes";
import { defineQuery } from "next-sanity";

// Shared projections. TypeGen resolves these constants inside the queries below.
// `lqip`: a tiny blurred copy Sanity makes on upload, shown while photos load
// (see `blurPlaceholder` in sanity/image.ts).
const imageFields = `
  _type,
  asset,
  hotspot,
  crop,
  alt,
  "lqip": asset->metadata.lqip
`;

// Turns a link's destination (see linkTargetFields in the Studio) into one URL.
// Internal routes come from the shared @topsite/routes package.
const hrefField = `
  "href": select(
    linkType == "external" => url,
    ${INTERNAL_LINK_HREF_CASES}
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

// Shared by every page type. Title and image fall back to the page's own title
// and hero image; the description to the site-wide one in Site settings. The
// fallback is here, not left to Next: a page's metadata doesn't reliably inherit
// the layout's description, and its openGraph/twitter objects replace the
// layout's whole, so social previews would lose it either way.
const seoFields = `
  "seo": {
    "title": coalesce(seo.title, title),
    "description": coalesce(seo.description, *[_id == "siteSettings"][0].description),
    "image": coalesce(seo.image, hero.image){ ${imageFields} },
    "noIndex": seo.noIndex == true
  }
`;

// A service as a card: title, link, one-line summary and its hero image.
const serviceCardFields = `
  _id,
  title,
  "slug": slug.current,
  summary,
  "image": hero.image { ${imageFields} }
`;

// Shared text fields (see studio/schemaTypes/objects/text-content.ts).
// Heading, rich text and alignment: rendered by <SanityHeadingBody />.
export const headingBodyFields = `
  heading,
  body[] { ${blockContentFields} },
  align
`;

// The same plus buttons: rendered by <SanityTextContent />.
export const textContentFields = `
  ${headingBodyFields},
  links[] { ${linkFields} }
`;

export const heroFields = `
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
export const sectionsFields = `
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

// For generateStaticParams: pass $type ("page", "service", ...).
export const SLUGS_BY_TYPE_QUERY = defineQuery(`
  *[_type == $type && defined(slug.current)]{ "slug": slug.current }
`);

/* ------------------------------------------------------------------ */
/* Site Settings                                                      */
/* ------------------------------------------------------------------ */

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  title,
  description,
  logo { ${imageFields} },
  lightLogo { ${imageFields} },
  secondaryLogo { ${imageFields} },
  legalName,
  contactInfo { name, streetAddress, city, province, postalCode, phone, email },
  favicon { asset }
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

// Header items are links or groups (dropdowns). The footer has one group
// (heading + links) and a row of small sub-menu links.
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
    menu { label, links[] { ${navLinkFields} } },
    subMenu[] { ${navLinkFields} }
  }
}`);

/* ------------------------------------------------------------------ */
/* Home page                                                          */
/* ------------------------------------------------------------------ */

// One section per field, in page order (see studio/schemaTypes/documents/home-page.ts).
export const HOME_PAGE_QUERY = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
    title,
    hero { ${heroFields} },
    services {
      ${headingBodyFields},
      "featured": featured[]->{ ${serviceCardFields} }
    },
    process {
      ${headingBodyFields},
      steps[] { _key, title, description, icon { ${imageFields} } }
    },
    caseStudy {
      ${headingBodyFields},
      before { image { ${imageFields} }, caption },
      after { image { ${imageFields} }, caption }
    },
    cta { ${textContentFields} },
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
    hero {
      ${heroFields}
    },
    ${sectionsFields},
    ${seoFields}
  }`);

// The contact page singleton. The phone number comes from Site settings, so
// it's edited in one place for the footer and this page.
export const CONTACT_PAGE_QUERY = defineQuery(`*[_type == "contactPage" && _id == "contactPage"][0]{
    title,
    intro { ${headingBodyFields} },
    "privacyPolicyHref": "/" + privacyPolicy->slug.current,
    nextSteps { ${headingBodyFields} },
    talk { ${headingBodyFields} },
    "phone": *[_id == "siteSettings"][0].contactInfo.phone,
    ${seoFields}
  }
`);

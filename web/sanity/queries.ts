import { defineQuery } from "next-sanity";

// Shared projections. TypeGen resolves these constants inside the queries below.
const imageFields = `
  _type,
  asset,
  hotspot,
  crop,
  alt
`;

const linkFields = `
  _key,
  label,
  "href": select(
    linkType == "external" => url,
    internalLink->_type == "homePage" => "/",
    internalLink->_type == "service" => "/services/" + internalLink->slug.current,
    internalLink->_type == "post" => "/blog/" + internalLink->slug.current
  )
`;

const blockContentFields = `
  ...,
  _type == "accessibleImage" => { ${imageFields} }
`;

const seoFields = `
  seo { title, description, image, noIndex }
`;

const serviceCardFields = `
  _id,
  title,
  "slug": slug.current,
  summary,
  heroImage { ${imageFields} }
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

/* ------------------------------------------------------------------ */
/* Home page                                                          */
/* ------------------------------------------------------------------ */

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "homePage"][0]{
    title,
    hero {
      heading,
      subheading,
      image { ${imageFields} },
      callsToAction[] { ${linkFields} }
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
/* Services (one shared template)                                     */
/* ------------------------------------------------------------------ */

export const SERVICES_QUERY = defineQuery(
  `*[_type == "service" && defined(slug.current)] | order(title asc){ ${serviceCardFields} }`,
);

export const SERVICE_SLUGS_QUERY = defineQuery(`
  *[_type == "service" && defined(slug.current)]{ "slug": slug.current }
`);

export const SERVICE_QUERY = defineQuery(`*[_type == "service" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    summary,
    heroImage { ${imageFields} },
    body[] { ${blockContentFields} },
    callToAction { ${linkFields} },
    ${seoFields}
  }`);

/* ------------------------------------------------------------------ */
/* Blog                                                               */
/* ------------------------------------------------------------------ */

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc){ ${postCardFields} }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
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

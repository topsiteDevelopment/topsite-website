import type { FooterMenu, HeaderMenu, SettingsQuery } from "./types";

// Shapes match what SITE_SETTINGS_QUERY and MENUS_QUERY return (see ./types).

export const settingsFixture: SettingsQuery = {
  title: "Topsite",
  description: "Social advertising for local businesses.",
  logo: null,
  lightLogo: null,
  secondaryLogo: null,
  legalName: "Topsite Development",
  contactInfo: {
    name: "Topsite",
    streetAddress: "111 Farquhar St Unit 204",
    city: "Guelph",
    province: "ON",
    postalCode: "N1H 3N4",
    phone: "519-837-3878",
    email: null,
  },
  favicon: null,
};

export const headerFixture: HeaderMenu = {
  items: [
    {
      _key: "services",
      _type: "navGroup",
      label: "Services",
      links: [
        {
          _key: "social",
          _type: "navLink",
          label: "Social advertising",
          href: "/services/social-advertising",
        },
        { _key: "web", _type: "navLink", label: "Websites", href: "/services/websites" },
      ],
    },
    { _key: "about", _type: "navLink", label: "About", href: "/about" },
    { _key: "contact", _type: "navLink", label: "Contact", href: "/contact" },
  ],
  cta: { _key: null, label: "Get a quote", variant: "accent", href: "/contact" },
};

const serviceLink = (slug: string, label: string) => ({
  _key: slug,
  _type: "navLink" as const,
  label,
  href: `/services/${slug}`,
});

export const footerFixture: FooterMenu = {
  menu: {
    label: "Marketing Services",
    links: [
      serviceLink("email-marketing", "Email Marketing"),
      serviceLink("google-ads", "Google Ads"),
      serviceLink("seo", "SEO"),
      serviceLink("social-advertising", "Social Advertising"),
      serviceLink("websites", "Websites"),
    ],
  },
  subMenu: [
    { _key: "privacy", _type: "navLink", label: "Privacy Policy", href: "/privacy-policy" },
    { _key: "support", _type: "navLink", label: "Support", href: "/support" },
  ],
};

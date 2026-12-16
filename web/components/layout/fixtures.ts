import type { FooterMenu, HeaderMenu, SiteSettings } from "./types";

// Shapes match what SITE_SETTINGS_QUERY and MENUS_QUERY return (see ./types).

export const settingsFixture: SiteSettings = {
  title: "Topsite",
  description: "Social advertising for local businesses.",
  logo: null,
};

export const headerFixture: HeaderMenu = {
  items: [
    {
      _key: "services",
      _type: "navGroup",
      label: "Services",
      links: [
        { _key: "social", _type: "navLink", label: "Social advertising", href: "/services/social-advertising" },
        { _key: "web", _type: "navLink", label: "Websites", href: "/services/websites" },
      ],
    },
    { _key: "about", _type: "navLink", label: "About", href: "/about" },
    { _key: "contact", _type: "navLink", label: "Contact", href: "/contact" },
  ],
  cta: { _key: null, label: "Get a quote", variant: "accent", href: "/contact" },
};

export const footerFixture: FooterMenu = {
  columns: [
    {
      _key: "services",
      label: "Services",
      links: [
        { _key: "social", _type: "navLink", label: "Social advertising", href: "/services/social-advertising" },
        { _key: "web", _type: "navLink", label: "Websites", href: "/services/websites" },
      ],
    },
    {
      _key: "company",
      label: "Company",
      links: [
        { _key: "about", _type: "navLink", label: "About", href: "/about" },
        { _key: "contact", _type: "navLink", label: "Contact", href: "/contact" },
      ],
    },
  ],
  legal: [{ _key: "privacy", _type: "navLink", label: "Privacy policy", href: "/privacy" }],
};

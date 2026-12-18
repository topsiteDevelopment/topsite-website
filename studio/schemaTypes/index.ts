import { contactPage } from "./documents/contact-page";
import { homePage } from "./documents/home-page";
import { menus } from "./documents/menus";
import { page } from "./documents/page";
import { service } from "./documents/service";
import { siteSettings } from "./documents/site-settings";
import { template } from "./documents/template";
import { accessibleImage } from "./objects/accessible-image";
import { blockContent } from "./objects/block-content";
import { hero } from "./objects/hero";
import { sectionBlocks } from "./objects/blocks";
import { link } from "./objects/link";
import { navGroup, navLink } from "./objects/nav-link";
import { sectionSettings } from "./objects/section-settings";
import { seo } from "./objects/seo";

export const schemaTypes = [
  // Documents
  homePage,
  contactPage,
  page,
  service,
  siteSettings,
  menus,
  template,
  // Objects
  accessibleImage,
  blockContent,
  hero,
  link,
  navLink,
  navGroup,
  sectionSettings,
  seo,
  // Page-builder blocks
  ...sectionBlocks,
];

import { author } from "./documents/author";
import { homePage } from "./documents/home-page";
import { post } from "./documents/post";
import { service } from "./documents/service";
import { accessibleImage } from "./objects/accessible-image";
import { blockContent } from "./objects/block-content";
import { hero } from "./objects/hero";
import { sectionBlocks } from "./objects/blocks";
import { link } from "./objects/link";
import { sectionSettings } from "./objects/section-settings";
import { seo } from "./objects/seo";

export const schemaTypes = [
  // Documents
  homePage,
  service,
  post,
  author,
  // Objects
  accessibleImage,
  blockContent,
  hero,
  link,
  sectionSettings,
  seo,
  // Page-builder blocks
  ...sectionBlocks,
];

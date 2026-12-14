import { author } from "./documents/author";
import { homePage } from "./documents/home-page";
import { post } from "./documents/post";
import { service } from "./documents/service";
import { accessibleImage } from "./objects/accessible-image";
import { blockContent } from "./objects/block-content";
import { callToAction } from "./objects/call-to-action";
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
  callToAction,
  seo,
];

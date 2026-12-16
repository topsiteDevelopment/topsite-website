import { TextIcon } from "@sanity/icons/Text";
import { defineSectionBlock } from "./define-section-block";
import { defineTextContentFields } from "../text-content";

/**
 * A heading, rich text and optional buttons on their own (the shared text-content
 * fields), e.g. a "Ready to get started?" call to action. Pick the background
 * and waves in its Section settings.
 */
export const textBlock = defineSectionBlock({
  name: "textBlock",
  title: "Text + buttons",
  icon: TextIcon,
  fields: defineTextContentFields(),
  preview: { title: "heading" },
});

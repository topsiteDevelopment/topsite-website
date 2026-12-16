import { defineArrayMember, defineField } from "sanity";
import { ImagesIcon } from "@sanity/icons/Images";
import { defineSectionBlock } from "./define-section-block";
import { defineHeadingBodyFields } from "../text-content";

/** A heading and optional rich text above a set of images: a grid, or a swipeable row on phones. */
export const imageGallery = defineSectionBlock({
  name: "imageGallery",
  title: "Image gallery",
  icon: ImagesIcon,
  fields: [
    ...defineHeadingBodyFields(),
    defineField({
      name: "images",
      type: "array",
      of: [defineArrayMember({ type: "accessibleImage" })],
      options: { layout: "grid" },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "layout",
      type: "string",
      description:
        "Swipe on mobile: a grid on wider screens. Carousel always: one row with arrows on every screen.",
      options: {
        list: [
          { title: "Swipe on mobile", value: "carouselOnMobile" },
          { title: "Grid everywhere", value: "grid" },
          { title: "Carousel always", value: "carousel" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "carouselOnMobile",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "columns",
      type: "number",
      description:
        'Images in a row on a wide screen. For "Carousel always", the images in view at once.',
      options: { list: [2, 3, 4], layout: "radio", direction: "horizontal" },
      initialValue: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageShape",
      type: "string",
      description:
        "Every image is cropped to this shape. Set each image's hotspot to choose what stays in view.",
      options: {
        list: [
          { title: "Portrait (2:3)", value: "portrait" },
          { title: "Square", value: "square" },
          { title: "Landscape (3:2)", value: "landscape" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "portrait",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { title: "heading", media: "images.0" },
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { bulletItem, paragraph } from "@/components/sanity/page-builder/fixtures";
import { SanityHeadingBody, type HeadingBodyData } from "./SanityHeadingBody";

// Shape matches what `headingBodyFields` returns from Sanity.
const content: HeadingBodyData = {
  heading: "What is Social Advertising?",
  body: [
    paragraph(
      "p1",
      "Social advertising is paid advertising on Facebook and Instagram. We set up your ads, manage them every month and report on what we did and measured.",
    ),
  ],
  align: "left",
};

const meta = preview.meta({
  component: SanityHeadingBody,
  tags: ["autodocs"],
  // It sets no colour or width of its own: on the page it sits in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { content },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "What is Social Advertising?" }),
    ).toBeVisible();
    await expect(canvas.getByText(/paid advertising on Facebook/)).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
});

export const Centered = meta.story({
  args: { content: { ...content, align: "center" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 }).closest(".text-center")).not.toBeNull();
  },
});

export const SeveralParagraphs = meta.story({
  args: {
    content: {
      ...content,
      body: [
        ...content.body!,
        paragraph("p2", "Ad spend is paid directly to Meta, so you always see what's spent."),
      ],
    },
  },
});

export const HeadingOnly = meta.story({
  // Body is optional on content blocks.
  args: { content: { ...content, body: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
  },
});

export const NoAlignmentSet = meta.story({
  // Content made before the alignment field existed has no value: it sits left.
  args: { content: { ...content, align: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 }).closest(".text-center")).toBeNull();
  },
});

export const PageHeading = meta.story({
  name: "Page heading (level 1, with eyebrow)",
  // The hero's settings: an <h1> in the larger type scale, with an eyebrow above.
  args: { headingLevel: 1, eyebrow: "Social advertising" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.getByText("Social advertising")).toBeVisible();
  },
});

export const OnNavy = meta.story({
  // Text colour comes from the Section, so it reads on dark backgrounds too.
  decorators: [
    (Story) => (
      <Section background="primary" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
});

const whoPays: HeadingBodyData = {
  heading: "Who Pays for What?",
  body: [
    bulletItem("fee", " covers the work on the checklist above.", "Our fee"),
    bulletItem("spend", " is paid by you directly to Meta, separate from our fee.", "Ad spend"),
    bulletItem(
      "account",
      " is yours. You own it, and you can see what's being spent at all times.",
      "The ad account",
    ),
  ],
  align: "centerHeading",
};

export const CenteredHeadingLeftText = meta.story({
  name: "Centre heading, left text",
  // The heading is centred; the list is centred as a block but its lines start on the left.
  args: { content: whoPays },
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole("listitem");
    await expect(items).toHaveLength(3);
    await expect(getComputedStyle(items[0]).textAlign).toBe("left");
    await expect(getComputedStyle(canvas.getByRole("heading", { level: 2 })).textAlign).toBe(
      "center",
    );
  },
});

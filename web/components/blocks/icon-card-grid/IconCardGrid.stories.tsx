import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { IconCardGrid } from "./IconCardGrid";
import { paragraph, sampleIconCardGrid } from "@/components/sanity/page-builder/fixtures";

const cards = sampleIconCardGrid.cards!;

const meta = preview.meta({
  component: IconCardGrid,
  // Blocks are content only; on the page, PageBuilder wraps each in a Section.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: { block: sampleIconCardGrid },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Why work with us?" }),
    ).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByRole("heading", { level: 3, name: "Set up for you" })).toBeVisible();
  },
});

export const Centered = meta.story({
  args: { block: { ...sampleIconCardGrid, align: "center" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 }).closest(".text-center")).not.toBeNull();
  },
});

export const HeadingOnly = meta.story({
  // Body is optional on this block.
  args: { block: { ...sampleIconCardGrid, body: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
});

export const IncompleteCards = meta.story({
  // Icon and title are required in Studio, but drafts can be incomplete.
  args: {
    block: {
      ...sampleIconCardGrid,
      cards: [{ ...cards[0], icon: null }, { ...cards[1], description: null }, cards[2]],
    },
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    // The card without an icon has no image; the other two still do. Icons have
    // alt="" (decorative), so they have no "img" role to query by.
    await expect(canvasElement.querySelectorAll("img")).toHaveLength(2);
    await expect(canvas.queryByText(cards[1].description!)).not.toBeInTheDocument();
  },
});

export const NoCards = meta.story({
  // A new block before any cards are added: the heading still renders, no empty list.
  args: { block: { ...sampleIconCardGrid, cards: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.queryByRole("list")).not.toBeInTheDocument();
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

export const FourColumns = meta.story({
  // The editor's Columns choice reaches the grid. CardGrid's own stories cover the layout.
  args: {
    block: {
      ...sampleIconCardGrid,
      columns: 4,
      cards: [...cards, { ...cards[0], _key: "targeting", title: "Local targeting" }],
    },
  },
});

export const WithTextBelowCards = meta.story({
  // "Text below cards" filled in: a second heading and text after the grid.
  args: {
    block: {
      ...sampleIconCardGrid,
      align: "center",
      footer: {
        heading: "Who pays for what?",
        body: [
          paragraph(
            "p1",
            "Our fee covers the work above. Ad spend is paid by you directly to Meta.",
          ),
        ],
        align: "center",
      },
    },
  },
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole("heading", { level: 2 });
    await expect(headings.map((h) => h.textContent)).toEqual([
      "Why work with us?",
      "Who pays for what?",
    ]);
    // It comes after the cards.
    const list = canvas.getByRole("list");
    await expect(
      list.compareDocumentPosition(headings[1]) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  },
});

export const TextBelowCardsWithoutHeading = meta.story({
  // Body filled in but no heading (a draft): nothing renders below the cards.
  args: {
    block: {
      ...sampleIconCardGrid,
      footer: { heading: null, body: [paragraph("p1", "Unfinished draft text.")], align: null },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    await expect(canvas.queryByText("Unfinished draft text.")).not.toBeInTheDocument();
  },
});

import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import {
  ICON_CARD_ROWS,
  IconCard,
  type IconCardProps,
} from "@/components/cards/icon-card/IconCard";
import { CardGrid } from "./CardGrid";

const sampleCards: IconCardProps[] = [
  {
    title: "Set up for you",
    description: "We build your campaigns, audiences and ads from scratch.",
    iconUrl: "/globe.svg",
  },
  {
    title: "Managed monthly",
    description: "We adjust budgets and creative as results come in.",
    iconUrl: "/window.svg",
  },
  {
    title: "Clear reports",
    description: "Every month you see what we did and what it achieved.",
    iconUrl: "/file.svg",
  },
  {
    title: "Local targeting",
    description: "Ads reach people near your business, not the whole country.",
    iconUrl: "/globe.svg",
  },
];

function iconCards(cards: IconCardProps[]) {
  return cards.map((card, i) => <IconCard key={i} {...card} />);
}

const meta = preview.meta({
  component: CardGrid,
  tags: ["autodocs"],
  // Full width, as on the page, so the columns have room to show.
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: {
    rowsPerCard: ICON_CARD_ROWS,
    children: iconCards(sampleCards.slice(0, 3)),
  },
});

export const ThreeColumns = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
});

export const TwoColumns = meta.story({
  // Four cards sit in two rows of two.
  args: { columns: 2, children: iconCards(sampleCards) },
});

export const FourColumns = meta.story({
  // Resize the canvas: the grid drops columns so cards stay at least 16rem wide.
  args: { columns: 4, children: iconCards(sampleCards) },
});

export const WrapsOntoSecondRow = meta.story({
  args: { children: iconCards(sampleCards) },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
  },
});

export const UnevenText = meta.story({
  // Cards in a row share subgrid rows: descriptions line up even when one title
  // wraps, and every card is as tall as the tallest in the grid.
  args: {
    children: iconCards([
      { ...sampleCards[0], title: "Set up for you, from audiences to the first ads" },
      sampleCards[1],
      {
        ...sampleCards[2],
        description:
          "Every month you see what we did and what it achieved, with the numbers that matter and what we'll change next.",
      },
    ]),
  },
  play: async ({ canvas }) => {
    const [first, second, third] = canvas.getAllByRole("listitem");
    // Same height across the row, set by the longest description.
    await expect(first.getBoundingClientRect().height).toBe(third.getBoundingClientRect().height);
    await expect(second.getBoundingClientRect().height).toBe(third.getBoundingClientRect().height);
  },
});

export const NarrowCards = meta.story({
  // A smaller minimum lets more cards fit on a narrow screen.
  args: { columns: 4, minCardWidth: "12rem", children: iconCards(sampleCards) },
});

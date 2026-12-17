import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Section from "@/components/sections/section/Section";
import { HeadingBody } from "./HeadingBody";

// Plain props, no Sanity. The alignment cases are covered in SanityHeadingBody's stories.
const meta = preview.meta({
  component: HeadingBody,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <Section background="background" top={false} bottom={false}>
        <Story />
      </Section>
    ),
  ],
  args: {
    heading: "What is Social Advertising?",
    body: "Social advertising is paid advertising on Facebook and Instagram.",
  },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.getByText(/paid advertising on Facebook/)).toBeVisible();
  },
});

export const SeveralParagraphs = meta.story({
  args: {
    body: (
      <>
        <p>Social advertising is paid advertising on Facebook and Instagram.</p>
        <p>Ad spend is paid directly to Meta, so you always see what&apos;s spent.</p>
      </>
    ),
  },
});

export const AfterHeading = meta.story({
  name: "Content between heading and body",
  args: {
    afterHeading: <hr data-testid="after-heading" className="w-16 border-current/30" />,
  },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { level: 2 });
    const between = canvas.getByTestId("after-heading");
    const body = canvas.getByText(/paid advertising on Facebook/);
    await expect(heading.compareDocumentPosition(between)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    await expect(between.compareDocumentPosition(body)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  },
});

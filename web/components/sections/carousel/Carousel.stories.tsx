import preview from "../../../.storybook/preview";
import { expect, waitFor } from "storybook/test";
import { Carousel } from "./Carousel";

const slideColours = ["bg-sky-700", "bg-emerald-700", "bg-amber-600", "bg-rose-700"];

const slides = slideColours.map((colour, index) => (
  <div
    key={colour}
    className={`flex aspect-5/2 items-center justify-center rounded-2xl text-3xl font-semibold text-white ${colour}`}
  >
    Slide {index + 1}
  </div>
));

const meta = preview.meta({
  component: Carousel,
  tags: ["autodocs"],
  args: {
    label: "Example slides",
    children: slides,
  },
  argTypes: {
    children: { control: false },
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Example slides" })).toBeInTheDocument();
    await expect(canvas.queryAllByRole("button")).toHaveLength(0);
  },
});

export const WithArrows = meta.story({
  args: { showArrows: true },
  play: async ({ canvas, userEvent }) => {
    const prev = canvas.getByRole("button", { name: "Previous slide" });
    const next = canvas.getByRole("button", { name: "Next slide" });

    await expect(prev).toBeDisabled();
    await userEvent.click(next);
    await waitFor(() => expect(prev).toBeEnabled());
  },
});

export const WithDots = meta.story({
  args: { showDots: true },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(4);
    await expect(canvas.getByRole("button", { name: "Go to slide 1" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    const third = canvas.getByRole("button", { name: "Go to slide 3" });
    await userEvent.click(third);
    await waitFor(() => expect(third).toHaveAttribute("aria-current", "true"));
  },
});

export const ArrowsAndDots = meta.story({
  args: { showArrows: true, showDots: true },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next slide" });
    for (let i = 0; i < 3; i++) await userEvent.click(next);

    await waitFor(() => expect(next).toBeDisabled());
    await expect(canvas.getByRole("button", { name: "Go to slide 4" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  },
});

export const Looping = meta.story({
  args: { showArrows: true, showDots: true, options: { loop: true } },
  play: async ({ canvas, userEvent }) => {
    const prev = canvas.getByRole("button", { name: "Previous slide" });
    await waitFor(() => expect(prev).toBeEnabled());

    await userEvent.click(prev);
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Go to slide 4" })).toHaveAttribute(
        "aria-current",
        "true",
      ),
    );
  },
});

export const Autoplay = meta.story({
  args: { showDots: true, autoplay: { delay: 3000 }, options: { loop: true } },
});

export const TwoPerView = meta.story({
  args: {
    showArrows: true,
    showDots: true,
    slideClassName: "md:basis-1/2",
  },
});

export const SingleSlide = meta.story({
  args: { showArrows: true, showDots: true, children: slides[0] },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole("button")).toHaveLength(0);
  },
});

export const MobileOnly = meta.story({
  // Phone width: swipe with dots. Widen the canvas past 768px to see the grid.
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: { mobileOnly: true, showDots: true, slideClassName: "basis-[80%] md:basis-1/3" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(4);
  },
});

export const MobileOnlyOnDesktop = meta.story({
  // Wide screen: the carousel is off, slides wrap into a grid and the dots are hidden.
  globals: { viewport: { value: "desktop", isRotated: false } },
  args: { mobileOnly: true, showDots: true, slideClassName: "basis-[80%] md:basis-1/3" },
  play: async ({ canvas }) => {
    // Not shown (or not rendered) once the carousel switches off.
    await expect(canvas.queryAllByRole("button", { name: /Go to slide/ })).toHaveLength(0);
  },
});

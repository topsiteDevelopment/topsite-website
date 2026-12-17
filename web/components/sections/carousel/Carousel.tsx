"use client";
import Autoplay, { type AutoplayOptionsType } from "embla-carousel-autoplay";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { Children, useCallback, useSyncExternalStore, type ReactNode } from "react";

// `embla-carousel` itself isn't a direct dependency, so derive its types from the React hook.
type EmblaCarouselType = NonNullable<UseEmblaCarouselType[1]>;
type EmblaOptionsType = NonNullable<Parameters<typeof useEmblaCarousel>[0]>;

export interface CarouselProps {
  children: ReactNode;
  options?: EmblaOptionsType;
  autoplay?: boolean | AutoplayOptionsType;
  /** `"desktop"` hides the arrows on phones, where people swipe. */
  showArrows?: boolean | "desktop";
  showDots?: boolean;
  /** A carousel below `breakpoint`; from there up the carousel switches off and the slides wrap into a centred grid. */
  mobileOnly?: boolean;
  /** Where a `mobileOnly` carousel becomes a grid. Defaults to "md". */
  breakpoint?: GridBreakpoint;
  /** Space between slides in the grid: "wide" (32px, the default) or "normal" (16px, the same as the carousel). */
  gridGap?: "normal" | "wide";
  label?: string;
  className?: string;
  slideClassName?: string;
}

export type GridBreakpoint = "md" | "lg";

/**
 * Per breakpoint: the media query Embla switches off at, and the grid's classes.
 * Whole class names, written out, so Tailwind finds them.
 */
const GRID = {
  md: {
    query: "(min-width: 768px)",
    track: "md:flex-wrap md:justify-center",
    gap: { normal: "md:gap-y-4", wide: "md:-ml-8 md:gap-y-8" },
    slideGap: { normal: "", wide: "md:pl-8" },
    hideControls: "md:hidden",
  },
  lg: {
    query: "(min-width: 1024px)",
    track: "lg:flex-wrap lg:justify-center",
    gap: { normal: "lg:gap-y-4", wide: "lg:-ml-8 lg:gap-y-8" },
    slideGap: { normal: "", wide: "lg:pl-8" },
    hideControls: "lg:hidden",
  },
} as const;

/** Whether a media query matches. False on the server and before hydration (phones first). */
function useMediaQuery(query: string, enabled: boolean) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!enabled) return () => {};
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query, enabled],
  );
  return useSyncExternalStore(
    subscribe,
    () => enabled && window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * One value read from Embla, kept up to date as it scrolls or re-initialises.
 * `fallback` is used on the server and before Embla starts.
 */
function useEmblaValue<T>(
  emblaApi: EmblaCarouselType | undefined,
  read: (api: EmblaCarouselType) => T,
  fallback: T,
) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", onChange).on("reInit", onChange);
      return () => {
        emblaApi.off("select", onChange).off("reInit", onChange);
      };
    },
    [emblaApi],
  );
  return useSyncExternalStore(
    subscribe,
    () => (emblaApi ? read(emblaApi) : fallback),
    () => fallback,
  );
}

/** Which snap is selected and whether prev / next can move. Assumes the first slide until Embla starts. */
function useCarouselState(emblaApi: EmblaCarouselType | undefined, initialSnaps: number) {
  return {
    snapCount: useEmblaValue(emblaApi, (api) => api.scrollSnapList().length, initialSnaps),
    selectedIndex: useEmblaValue(emblaApi, (api) => api.selectedScrollSnap(), 0),
    canPrev: useEmblaValue(emblaApi, (api) => api.canScrollPrev(), false),
    canNext: useEmblaValue(emblaApi, (api) => api.canScrollNext(), initialSnaps > 1),
  };
}

export function Carousel({
  children,
  options,
  autoplay = false,
  showArrows = false,
  showDots = false,
  mobileOnly = false,
  breakpoint = "md",
  gridGap = "wide",
  label = "Carousel",
  className = "",
  slideClassName = "",
}: CarouselProps) {
  const slides = Children.toArray(children);
  const plugins = autoplay ? [Autoplay(autoplay === true ? {} : autoplay)] : [];
  const grid = GRID[breakpoint];
  const emblaOptions: EmblaOptionsType | undefined = mobileOnly
    ? { ...options, breakpoints: { ...options?.breakpoints, [grid.query]: { active: false } } }
    : options;
  // As a grid it's just a list of items: no carousel roles or "1 of 5" labels.
  const isGrid = useMediaQuery(grid.query, mobileOnly);
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, plugins);
  const { snapCount, selectedIndex, canPrev, canNext } = useCarouselState(emblaApi, slides.length);

  // A manual move restarts the autoplay timer so it doesn't jump straight after a click.
  const withAutoplayReset = useCallback(
    (move: (api: EmblaCarouselType) => void) => {
      if (!emblaApi) return;
      emblaApi.plugins().autoplay?.reset();
      move(emblaApi);
    },
    [emblaApi],
  );

  const goToPrev = () => withAutoplayReset((api) => api.scrollPrev());
  const goToNext = () => withAutoplayReset((api) => api.scrollNext());
  const goTo = (index: number) => withAutoplayReset((api) => api.scrollTo(index));

  return (
    <div
      role={isGrid ? undefined : "region"}
      aria-roledescription={isGrid ? undefined : "carousel"}
      aria-label={isGrid ? undefined : label}
      className={`relative ${className}`}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Gaps are padding on each slide, offset by the container's negative margin (Embla's recommended way). */}
        <div
          className={`-ml-4 flex touch-pan-y touch-pinch-zoom ${
            mobileOnly ? `${grid.track} ${grid.gap[gridGap]}` : ""
          }`}
        >
          {slides.map((child, index) => (
            <div
              key={index}
              role={isGrid ? undefined : "group"}
              aria-roledescription={isGrid ? undefined : "slide"}
              aria-label={isGrid ? undefined : `${index + 1} of ${slides.length}`}
              className={`min-w-0 shrink-0 grow-0 basis-full pl-4 ${mobileOnly ? grid.slideGap[gridGap] : ""} ${slideClassName}`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {(showArrows || showDots) && snapCount > 1 && (
        <div
          className={`mt-6 flex items-center justify-center gap-4 ${mobileOnly ? grid.hideControls : ""}`}
        >
          {showArrows && (
            <ArrowButton
              direction="prev"
              onClick={goToPrev}
              disabled={!canPrev}
              desktopOnly={showArrows === "desktop"}
            />
          )}

          {showDots && (
            <div className="flex items-center">
              {Array.from({ length: snapCount }, (_, index) => (
                // The button is the 24×24px tap target WCAG asks for; the
                // visible dot inside stays small. Buttons sit edge to edge, so
                // dots keep roughly their old spacing.
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === selectedIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className="group flex h-6 min-w-6 cursor-pointer items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 rounded-full bg-current transition-all ${
                      index === selectedIndex
                        ? "w-6 opacity-100"
                        : "w-2.5 opacity-40 group-hover:opacity-70"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {showArrows && (
            <ArrowButton
              direction="next"
              onClick={goToNext}
              disabled={!canNext}
              desktopOnly={showArrows === "desktop"}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
  disabled,
  desktopOnly,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
  desktopOnly: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      onClick={onClick}
      disabled={disabled}
      className={`${desktopOnly ? "hidden md:flex" : "flex"} size-10 items-center justify-center rounded-full border border-current transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`size-5 ${direction === "prev" ? "-scale-x-100" : ""}`}
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export interface Step {
  title: string;
  description?: string | null;
  iconUrl?: string | null;
}

export interface StepsProps {
  steps: Step[];
  headingLevel?: 3 | 4;
  className?: string;
}

const ICON_SIZE = 24;

/** How far down the viewport the fill reaches: 0 is the top, 1 the bottom. */
const FILL_LINE = 0.6;

/**
 * A numbered process: each step has a dot on a vertical line, a "Step N" label,
 * an icon and title, and a description.
 *
 * The line runs dot to dot. Each step draws the segment from its dot down to the
 * next one, so it needs the dot's distance from the top of a step (`--dot-y`: the
 * label's 1.5rem plus half the 2.5rem title row) and the gap between steps.
 *
 * As the page scrolls, the line fills in the accent colour down to a point 60% of the
 * way down the viewport, and each dot fills once the line reaches it.
 */
export function Steps({ steps, headingLevel = 3, className = "" }: StepsProps) {
  const Heading = `h${headingLevel}` as const;
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const segments = useRef<(HTMLSpanElement | null)[]>([]);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;

    // Writes straight to the DOM: no re-render on every scroll event.
    function update() {
      frame = 0;
      const fillY = window.innerHeight * FILL_LINE;

      dots.current.forEach((dot) => {
        if (!dot) return;
        const rect = dot.getBoundingClientRect();
        dot.toggleAttribute("data-filled", rect.top + rect.height / 2 <= fillY);
      });

      segments.current.forEach((segment, i) => {
        const fill = fills.current[i];
        if (!segment || !fill) return;
        const rect = segment.getBoundingClientRect();
        const progress = Math.min(Math.max((fillY - rect.top) / rect.height, 0), 1);
        fill.style.transform = `scaleY(${progress})`;
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps.length]);

  return (
    <ol
      className={`flex flex-col gap-(--step-gap) [--dot-y:2.75rem] [--step-gap:2rem] ${className}`}
    >
      {steps.map((step, index) => (
        <li key={index} className="relative pl-14">
          {index < steps.length - 1 && (
            <span
              ref={(el) => {
                segments.current[index] = el;
              }}
              aria-hidden="true"
              className="absolute top-(--dot-y) -bottom-[calc(var(--step-gap)+var(--dot-y))] left-2 w-1 bg-silver/60"
            >
              <span
                ref={(el) => {
                  fills.current[index] = el;
                }}
                className="absolute inset-0 origin-top bg-accent"
                style={{ transform: "scaleY(0)" }}
              />
            </span>
          )}
          <span
            ref={(el) => {
              dots.current[index] = el;
            }}
            aria-hidden="true"
            className="absolute top-[calc(var(--dot-y)-0.625rem)] left-0 z-10 size-5 rounded-full bg-silver transition-colors duration-300 data-filled:bg-accent motion-reduce:transition-none"
          />
          <span className="block h-6 text-xs leading-6 font-bold tracking-wide uppercase">
            Step {index + 1}
          </span>
          <div className="flex min-h-10 items-center gap-3">
            {step.iconUrl && (
              <Image
                className="shrink-0"
                src={step.iconUrl}
                alt=""
                width={ICON_SIZE}
                height={ICON_SIZE}
              />
            )}
            <Heading className="text-xl font-semibold">{step.title}</Heading>
          </div>
          {step.description && (
            <p className="mt-2 max-w-md text-sm leading-relaxed opacity-(--body-opacity)">
              {step.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

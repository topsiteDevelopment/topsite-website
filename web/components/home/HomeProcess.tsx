import { Steps, type Step } from "@/components/elements/steps/Steps";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import { urlFor } from "@/sanity/image";
import type { HomeSection } from "./types";

/** "How we work": heading and text above the numbered steps. */
export function HomeProcess({ content }: { content: HomeSection<"process"> }) {
  const steps: Step[] = (content.steps ?? []).map((step) => ({
    title: step.title ?? "",
    description: step.description,
    // Twice the 24px it's shown at, for sharp icons on high-density screens.
    iconUrl: step.icon?.asset ? urlFor(step.icon).width(48).height(48).url() : null,
  }));

  return (
    <div className="flex flex-col gap-12">
      <SanityHeadingBody content={content} />
      {steps.length > 0 && <Steps steps={steps} className="mx-auto w-fit" />}
    </div>
  );
}

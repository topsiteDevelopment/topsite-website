import CompareSlider from "@/components/elements/compareSlider/CompareSlider";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import { urlFor } from "@/sanity/image";
import type { HomeSection } from "./types";

// 2:1 like the slider, so Sanity does the crop (around each image's hotspot).
function sliderImageUrl(image: Parameters<typeof urlFor>[0]) {
  return urlFor(image).width(1600).height(800).auto("format").url();
}

/** Before & after: heading and text, a comparison slider, and a caption for each side. */
export function HomeCaseStudy({ content }: { content: HomeSection<"caseStudy"> }) {
  const { before, after } = content;

  return (
    <div className="flex flex-col gap-12">
      <SanityHeadingBody content={content} />
      {before?.image?.asset && after?.image?.asset && (
        <CompareSlider
          image1={sliderImageUrl(before.image)}
          image2={sliderImageUrl(after.image)}
          alt1={before.image.alt ?? "Before"}
          alt2={after.image.alt ?? "After"}
        />
      )}
      <div className="flex flex-col gap-8 px-4 sm:flex-row sm:gap-4">
        {before?.caption && (
          <p className="sm:w-1/2">
            <strong>Before:</strong> {before.caption}
          </p>
        )}
        {after?.caption && (
          <p className="sm:w-1/2">
            <strong>After:</strong> {after.caption}
          </p>
        )}
      </div>
    </div>
  );
}

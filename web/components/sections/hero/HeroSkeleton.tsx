import Section from "@/components/sections/section/Section";

/** A light blue bar standing in for text or a button while it loads. */
function Bar({ className }: { className: string }) {
  return <div className={`rounded-full bg-powder/40 motion-safe:animate-pulse ${className}`} />;
}

/**
 * Placeholder with the same layout as `Hero`, shown while a page that reads its
 * URL (e.g. /services/[slug]) loads, so nothing jumps when the real hero arrives.
 * Rarely seen: linked pages are prefetched (see `prefetch` on menu links).
 */
export default function HeroSkeleton() {
  return (
    <Section top={false} bottom={false} background="background">
      <div role="status" className="grid items-center gap-16 md:grid-cols-2 md:gap-16">
        <span className="sr-only">Loading…</span>
        <div aria-hidden="true" className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Bar className="h-4 w-32" />
            <Bar className="h-10 w-full max-w-md" />
            <Bar className="h-10 w-3/4 max-w-sm" />
          </div>
          <div className="flex flex-col gap-2">
            <Bar className="h-4 w-full max-w-lg" />
            <Bar className="h-4 w-5/6 max-w-md" />
          </div>
          <div className="flex gap-8">
            <Bar className="h-11 w-40" />
            <Bar className="h-11 w-32" />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="aspect-square w-full max-w-120 rounded-xl bg-powder/40 motion-safe:animate-pulse md:justify-self-end"
        />
      </div>
    </Section>
  );
}

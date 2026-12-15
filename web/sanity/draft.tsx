import { draftMode } from "next/headers";
import { Suspense, type ReactNode } from "react";
import { getDynamicFetchOptions, type DynamicFetchOptions } from "./live";

type Render = (options: DynamicFetchOptions) => ReactNode | Promise<ReactNode>;

/**
 * Renders a page the right way for each audience:
 * - Visitors: `render` gets published, stega-free options, so the page is
 *   prerendered and cached.
 * - Draft mode (Presentation): `render` runs per request inside <Suspense>, with
 *   the editor's chosen perspective and stega on, so text is click-to-edit.
 *
 * Await `params` inside `render`, not before calling this, so in draft mode it
 * stays inside the Suspense boundary.
 */
export async function renderWithDraftMode(render: Render, fallback?: ReactNode) {
  if ((await draftMode()).isEnabled) {
    return (
      <Suspense fallback={fallback}>
        <Draft render={render} />
      </Suspense>
    );
  }
  return render({ perspective: "published", stega: false });
}

async function Draft({ render }: { render: Render }) {
  return render(await getDynamicFetchOptions());
}

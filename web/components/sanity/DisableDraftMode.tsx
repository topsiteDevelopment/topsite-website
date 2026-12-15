"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

// Shown only when draft mode is on outside the Studio's Presentation tool
// (e.g. a shared preview link), so you can get back to published content.
export function DisableDraftMode() {
  // null while still detecting, true inside the Studio iframe.
  if (useIsPresentationTool() !== false) return null;

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed right-4 bottom-4 z-50 rounded-md bg-black px-4 py-2 text-sm text-white"
    >
      Exit preview
    </a>
  );
}

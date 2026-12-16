"use client";

import dynamic from "next/dynamic";

/**
 * `DisableDraftMode`, loaded only when it renders (draft mode). It imports
 * `next-sanity/hooks`, which pulls in all of `@sanity/visual-editing` (~160 KiB
 * gzipped). Imported directly from the root layout, that code would ship to
 * every visitor; behind `next/dynamic` it's a separate chunk only editors load.
 * Same pattern next-sanity uses for `VisualEditing`.
 */
export const LazyDisableDraftMode = dynamic(
  () => import("./DisableDraftMode").then((mod) => mod.DisableDraftMode),
  { ssr: false },
);

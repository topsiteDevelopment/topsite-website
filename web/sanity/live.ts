import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";
import { client } from "./client";

// The production dataset is public, so published content needs no token.
// Add a server-only SANITY_API_READ_TOKEN here when draft mode / Visual Editing
// is set up. Never expose it through a NEXT_PUBLIC_* variable.
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: false,
  browserToken: false,
  strict: true,
});

// The app's single shared 'use cache' boundary for Sanity fetches.
// sanityFetch tags the cache entry so <SanityLive /> can invalidate it when
// content changes.
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};

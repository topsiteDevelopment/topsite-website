import {
  defineLive,
  type LivePerspective,
  type StrictDefinedFetchType,
  resolvePerspectiveFromCookies,
} from "next-sanity/live";
import { client } from "./client";
import { token } from "./token";
import { cookies, draftMode } from "next/headers";
import type { QueryParams } from "next-sanity";

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
  strict: true,
});

// The app's single shared 'use cache' boundary for Sanity fetches. Pages pass
// perspective/stega from getDynamicFetchOptions() in, so drafts and published
// content get separate cache entries.
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};

export interface DynamicFetchOptions {
  perspective: LivePerspective;
  stega: boolean;
}

export async function getDynamicFetchOptions(): Promise<DynamicFetchOptions> {
  const { isEnabled: isDraftMode } = await draftMode();
  if (!isDraftMode) {
    return {
      perspective: "published",
      stega: false,
    };
  }
  const jar = await cookies();
  const perspective = await resolvePerspectiveFromCookies({ cookies: jar });

  return {
    perspective: perspective ?? "drafts",
    stega: true,
  };
}

export async function sanityFetchStaticParams<const QueryString extends string>({
  query,
  params = {},
}: {
  query: QueryString;
  params?: QueryParams;
}) {
  "use cache";
  const { data } = await sanityFetch({ query, params, perspective: "published", stega: false });
  return { data };
}

export async function sanityFetchMetadata<const QueryString extends string>({
  query,
  params = {},
  perspective,
}: {
  query: QueryString;
  params?: QueryParams;
  perspective: LivePerspective;
}) {
  "use cache";
  const { data } = await sanityFetch({ query, params, perspective, stega: false });
  return { data };
}

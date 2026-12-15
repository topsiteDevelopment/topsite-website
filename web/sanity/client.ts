import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  // Stega stays off here; sanityFetch turns it on per request in draft mode.
  stega: { studioUrl },
});

import type { NextConfig } from "next";
import optimizeLocales from "@react-aria/optimize-locales-plugin";
import { sanity } from "next-sanity/live/cache-life";

// The site is English-only: strip React Aria's other 30+ locale string bundles.
const localeOptimization = optimizeLocales.turbopack({
  locales: ["en-US"],
});

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Sanity Live invalidates cached fetches by tag, so cache entries can live long.
  cacheLife: {
    default: sanity,
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      ...localeOptimization.rules,
    },
  },
};

export default nextConfig;

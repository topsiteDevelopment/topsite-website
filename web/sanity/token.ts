// Server-only: import this only from server code (live.ts, route handlers).
// Never re-export it from env.ts — image.ts and other browser code import env.ts.
export const token = process.env.SANITY_API_READ_TOKEN;

if (!token) {
  throw new Error("Missing environment variable: SANITY_API_READ_TOKEN");
}

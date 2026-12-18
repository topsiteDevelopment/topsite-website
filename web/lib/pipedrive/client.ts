import "server-only";
import { z } from "zod";

/**
 * Minimal Pipedrive API client. Server only: it reads the API token, so it
 * must never be bundled for the browser, and it isn't a server action (those
 * are public endpoints).
 *
 * Auth goes in the `x-api-token` header rather than the query string, so the
 * token doesn't end up in logged URLs.
 */

/** A failed Pipedrive call. The message is for logs, not for visitors. */
export class PipedriveError extends Error {
  readonly status?: number;
  readonly path: string;

  constructor(message: string, path: string, status?: number) {
    super(message);
    this.name = "PipedriveError";
    this.path = path;
    this.status = status;
  }
}

function config() {
  const apiToken = process.env.PIPEDRIVE_API_TOKEN;
  const companyDomain = process.env.PIPEDRIVE_COMPANY_DOMAIN;
  if (!apiToken || !companyDomain) {
    throw new PipedriveError(
      "PIPEDRIVE_API_TOKEN or PIPEDRIVE_COMPANY_DOMAIN is not set",
      "(config)",
    );
  }
  return { apiToken, baseUrl: `https://${companyDomain}.pipedrive.com/api/` };
}

type RequestOptions = {
  method?: "GET" | "POST";
  query?: Record<string, string | number | boolean>;
  body?: unknown;
};

/** Every Pipedrive response is `{ success, data, ... }`; failures add `error`. */
const envelope = z.object({
  success: z.boolean(),
  error: z.string().optional(),
  data: z.unknown().optional(),
});

/**
 * Calls Pipedrive and validates `data` against `schema`. Throws `PipedriveError`
 * for network failures, non-2xx responses, `success: false`, and responses that
 * don't match the schema.
 *
 * @param path Relative to `/api/`, including the version: `"v2/organizations"`.
 */
export async function pipedrive<T extends z.ZodType>(
  path: string,
  schema: T,
  { method = "GET", query, body }: RequestOptions = {},
): Promise<z.output<T>> {
  const { apiToken, baseUrl } = config();
  const url = new URL(path, baseUrl);
  for (const [key, value] of Object.entries(query ?? {})) {
    url.searchParams.set(key, String(value));
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        "x-api-token": apiToken,
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch (error) {
    throw new PipedriveError(`Network error: ${(error as Error).message}`, path);
  }

  const json: unknown = await response.json().catch(() => null);
  const parsed = envelope.safeParse(json);
  if (!response.ok || !parsed.success || !parsed.data.success) {
    const reason = parsed.success ? parsed.data.error : undefined;
    throw new PipedriveError(
      `${method} ${path} failed (${response.status})${reason ? `: ${reason}` : ""}`,
      path,
      response.status,
    );
  }

  const data = schema.safeParse(parsed.data.data);
  if (!data.success) {
    throw new PipedriveError(
      `${method} ${path} returned an unexpected shape: ${data.error.message}`,
      path,
      response.status,
    );
  }
  return data.data;
}

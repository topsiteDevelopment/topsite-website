import type { z } from "zod";

/**
 * Shared result shape for form server actions, so every form handles success
 * and failure the same way on the client (see `useActionForm`).
 *
 * Not a "use server" file: it's imported by the action files that are, and by
 * the client.
 */

/** Errors per field, keyed by field name (dot paths for nested fields). */
export type FieldErrors = Record<string, string[] | undefined>;

export type FormActionSuccess<TData = undefined> = {
  ok: true;
  data: TData;
  message?: string;
};

export type FormActionFailure = {
  ok: false;
  /** Shown above the submit button. Safe to display: never a raw exception message. */
  message: string;
  fieldErrors?: FieldErrors;
};

export type FormActionResult<TData = undefined> = FormActionSuccess<TData> | FormActionFailure;

export const FORM_MESSAGES = {
  invalid: "Please fix the highlighted fields and try again.",
  unexpected: "Something went wrong on our end. Please try again in a moment.",
  network: "We couldn't reach the server. Check your connection and try again.",
} as const;

/** Flattens Zod issues into `{ "field.path": ["message", ...] }`. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fieldErrors;
}

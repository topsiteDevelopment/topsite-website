"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  useForm,
  type FieldPath,
  type FieldValues,
  type UseFormProps,
  type UseFormSetError,
} from "react-hook-form";
import type { z } from "zod";
import {
  FORM_MESSAGES,
  type FormActionFailure,
  type FormActionResult,
} from "@/lib/actions/formAction";

/** react-hook-form key for errors that belong to the whole form, not one field. */
export const SERVER_ERROR_KEY = "root.server" as const;

export type UseActionFormOptions<TSchema extends z.ZodType<FieldValues, FieldValues>, TData> = Omit<
  UseFormProps<z.input<TSchema>, unknown, z.output<TSchema>>,
  "resolver"
> & {
  schema: TSchema;
  /** A server action that takes the validated values and returns a `FormActionResult`. */
  action: (input: z.output<TSchema>) => Promise<FormActionResult<TData>>;
  onSuccess?: (data: TData) => void;
  /** Clear the fields after a successful submit. Defaults to true. */
  resetOnSuccess?: boolean;
};

/**
 * react-hook-form with a Zod schema, submitting to a server action.
 *
 * The schema validates on the client first, then the parsed values are sent to
 * the action, which validates again; its
 * errors come back onto the form: field errors via `setError(field)`, anything
 * else under `errors.root.server`. A thrown action (network down, server
 * crash) becomes a form error too, so `onSubmit` never rejects.
 */
export function useActionForm<TSchema extends z.ZodType<FieldValues, FieldValues>, TData>({
  schema,
  action,
  onSuccess,
  resetOnSuccess = true,
  ...formOptions
}: UseActionFormOptions<TSchema, TData>) {
  const form = useForm<z.input<TSchema>, unknown, z.output<TSchema>>({
    ...formOptions,
    resolver: zodResolver(schema),
  });
  const [result, setResult] = useState<FormActionResult<TData> | null>(null);

  const onSubmit = form.handleSubmit(async (values) => {
    setResult(null);
    form.clearErrors(SERVER_ERROR_KEY);

    let response: FormActionResult<TData>;
    try {
      response = await action(values);
    } catch {
      response = { ok: false, message: FORM_MESSAGES.network };
    }

    setResult(response);
    if (response.ok) {
      if (resetOnSuccess) form.reset();
      onSuccess?.(response.data);
    } else {
      applyServerErrors(form.setError, response);
    }
  });

  return {
    form,
    onSubmit,
    /** The last server response, or null before the first submit. */
    result,
    isSubmitting: form.formState.isSubmitting,
  };
}

/** Puts a failed action's errors onto the form and focuses the first bad field. */
export function applyServerErrors<TValues extends FieldValues>(
  setError: UseFormSetError<TValues>,
  failure: FormActionFailure,
) {
  let focused = false;
  for (const [name, messages] of Object.entries(failure.fieldErrors ?? {})) {
    if (!messages?.length || name === "_form") continue;
    setError(
      name as FieldPath<TValues>,
      { type: "server", message: messages[0] },
      { shouldFocus: !focused },
    );
    focused = true;
  }
  setError(SERVER_ERROR_KEY, { type: "server", message: failure.message });
}

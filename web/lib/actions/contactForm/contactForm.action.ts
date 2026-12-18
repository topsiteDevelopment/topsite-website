"use server";

import { createLead } from "@/lib/pipedrive/createLead";
import { FORM_MESSAGES, toFieldErrors, type FormActionResult } from "../formAction";
import { contactFormSchema, type ContactFormInput } from "./contactForm.schema";

/**
 * Handles a contact form submission.
 *
 * `input` is typed for the caller's benefit only: a server action is a public
 * endpoint and anything can be posted to it, so `safeParse` is the real check.
 */
export async function submitContactForm(input: ContactFormInput): Promise<FormActionResult> {
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: FORM_MESSAGES.invalid, fieldErrors: toFieldErrors(parsed.error) };
  }

  try {
    await createLead(parsed.data);
    return {
      ok: true,
      data: undefined,
      message: "Thanks for reaching out! We'll be in touch within one business day.",
    };
  } catch (error) {
    console.error("[contactForm] failed to handle submission", error);
    return { ok: false, message: FORM_MESSAGES.unexpected };
  }
}

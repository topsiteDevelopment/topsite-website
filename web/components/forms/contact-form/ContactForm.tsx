"use client";

import { Controller, type DefaultValues } from "react-hook-form";
import { RadioGroup } from "@/components/inputs/radio-group/RadioGroup";
import { Select } from "@/components/inputs/select/Select";
import { TextArea } from "@/components/inputs/text-area/TextArea";
import { TextField } from "@/components/inputs/text-field/TextField";
import { Button } from "@/components/ui/button/Button";
import { Link } from "@/components/ui/link/Link";
import type { FormActionResult } from "@/lib/actions/formAction";
import { submitContactForm } from "@/lib/actions/contactForm/contactForm.action";
import {
  BUDGET_OPTIONS,
  contactFormSchema,
  EMPLOYEE_OPTIONS,
  REVENUE_OPTIONS,
  type ContactFormData,
  type ContactFormInput,
} from "@/lib/actions/contactForm/contactForm.schema";
import { useActionForm } from "@/lib/forms/useActionForm";

// The selects and radios start unset; the schema rejects the required ones until picked.
const DEFAULT_VALUES: DefaultValues<ContactFormInput> = {
  companyName: "",
  website: "",
  role: "",
  goals: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

export type ContactFormProps = {
  /** The server action to submit to. Swappable for stories and tests. */
  action?: (input: ContactFormData) => Promise<FormActionResult>;
  /** Where the privacy note links to. Without it the note shows without a link. */
  privacyPolicyHref?: string;
};

export default function ContactForm({
  action = submitContactForm,
  privacyPolicyHref,
}: ContactFormProps) {
  const { form, onSubmit, result, isSubmitting } = useActionForm({
    schema: contactFormSchema,
    action,
    defaultValues: DEFAULT_VALUES,
  });
  const { control } = form;
  const serverError = form.formState.errors.root?.server?.message;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Contact form"
      className="relative z-50 -my-32 flex w-full flex-col gap-10 rounded-2xl border-2 border-background bg-[#4A5D79] p-6 text-white shadow-lg sm:p-12"
    >
      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold">Organization Details</h2>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <Controller
            control={control}
            name="companyName"
            render={({ field, fieldState }) => (
              <TextField
                label="Company Name"
                placeholder="Acme Inc."
                autoComplete="organization"
                isRequired
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="website"
            render={({ field, fieldState }) => (
              <TextField
                label="Website"
                placeholder="acmeinc.com"
                type="url"
                autoComplete="url"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="role"
            render={({ field, fieldState }) => (
              <TextField
                label="Your role at the company"
                placeholder="Job title"
                autoComplete="organization-title"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            <Controller
              control={control}
              name="employees"
              render={({ field, fieldState }) => (
                <Select
                  label="# of Employees"
                  options={EMPLOYEE_OPTIONS}
                  isRequired
                  name={field.name}
                  value={field.value ?? null}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  triggerRef={field.ref}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="revenue"
              render={({ field, fieldState }) => (
                <Select
                  label="Annual Revenue"
                  options={REVENUE_OPTIONS}
                  isRequired
                  name={field.name}
                  value={field.value ?? null}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  triggerRef={field.ref}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
          </div>
          <Controller
            control={control}
            name="hasBudget"
            render={({ field, fieldState }) => (
              <RadioGroup
                label="Have you defined a marketing budget?"
                options={BUDGET_OPTIONS}
                name={field.name}
                value={field.value ?? null}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="goals"
            render={({ field, fieldState }) => (
              <TextArea
                label="Tell us a bit about your marketing goals"
                placeholder="Grow leads, launch a new product, improve our search ranking…"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold">Contact Info</h2>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <TextField
                label="Your Name"
                placeholder="John Smith"
                autoComplete="name"
                isRequired
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <TextField
                label="E-mail"
                placeholder="johnsmith@acmeinc.com"
                type="email"
                autoComplete="email"
                isRequired
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <TextField
                label="Phone Number"
                placeholder="(123) 456-7890"
                type="tel"
                autoComplete="tel"
                isRequired
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="message"
            render={({ field, fieldState }) => (
              <TextArea
                label="Message"
                placeholder="Any other details you would like to include (Optional)"
                name={field.name}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>

      <div className="flex flex-col items-start gap-3">
        {serverError && (
          <p
            role="alert"
            className="rounded-lg bg-accent/15 px-4 py-3 text-sm font-medium text-red-100 ring-1 ring-accent"
          >
            {serverError}
          </p>
        )}
        {result?.ok && (
          <p role="status" className="rounded-lg bg-white/10 px-4 py-3 text-sm font-medium">
            {result.message}
          </p>
        )}
        <Button
          variant="accent"
          type="submit"
          isPending={isSubmitting}
          className="w-fit rounded-tl-none rounded-tr-md rounded-br-none rounded-bl-md"
        >
          {isSubmitting ? "Sending…" : "Submit"}
        </Button>
        <p className="text-xs">
          We&apos;ll only use your details to respond to your request.
          {privacyPolicyHref && (
            <>
              {" "}
              See our <Link href={privacyPolicyHref}>Privacy Policy</Link>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}

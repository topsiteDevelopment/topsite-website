import { z } from "zod";

export const EMPLOYEE_OPTIONS = [
  { id: "1-10", label: "1–10" },
  { id: "11-50", label: "11–50" },
  { id: "51-200", label: "51–200" },
  { id: "201-500", label: "201–500" },
  { id: "500+", label: "500+" },
] as const;

export const REVENUE_OPTIONS = [
  { id: "under-1m", label: "Under $1M" },
  { id: "1m-5m", label: "$1M–$5M" },
  { id: "5m-20m", label: "$5M–$20M" },
  { id: "20m-50m", label: "$20M–$50M" },
  { id: "50m+", label: "$50M+" },
] as const;

export const BUDGET_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

const ids = <T extends readonly { id: string }[]>(options: T) =>
  options.map((o) => o.id) as [T[number]["id"], ...T[number]["id"][]];

/** Optional free text: trims, and an empty box is fine. */
const optionalText = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters`).optional();

// `abort` stops later checks (format, length) from piling on when the field is empty.
const requiredText = (message: string, max = 120) =>
  z
    .string({ error: message })
    .trim()
    .min(1, { error: message, abort: true })
    .max(max, { error: `Keep this under ${max} characters`, abort: true });

// A domain, with or without a protocol and path: "acmeinc.com", "https://acme.co/about".
const WEBSITE_PATTERN = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

export const contactFormSchema = z.object({
  // Organization details
  companyName: requiredText("Enter your company name"),
  website: optionalText(200).refine((v) => !v || WEBSITE_PATTERN.test(v), {
    error: "Enter a valid website, like acmeinc.com",
  }),
  role: optionalText(120),
  employees: z.enum(ids(EMPLOYEE_OPTIONS), { error: "Select the number of employees" }),
  revenue: z.enum(ids(REVENUE_OPTIONS), { error: "Select your annual revenue" }),
  hasBudget: z.enum(["yes", "no"]).optional(),
  goals: optionalText(2000),

  // Contact info
  name: requiredText("Enter your name"),
  email: requiredText("Enter your email", 254).pipe(z.email("Enter a valid email address")),
  phone: requiredText("Enter your phone number", 30).refine(
    (v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    },
    { error: "Enter a valid phone number, like (123) 456-7890" },
  ),
  message: optionalText(5000),
});

/** What the form fields hold. */
export type ContactFormInput = z.input<typeof contactFormSchema>;
/** What the action receives after validation. */
export type ContactFormData = z.output<typeof contactFormSchema>;

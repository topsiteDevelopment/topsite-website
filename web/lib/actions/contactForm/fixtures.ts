import type { ContactFormInput } from "./contactForm.schema";

/** A complete, valid submission, for tests and stories. */
export const validContactInput = {
  companyName: "Acme Inc.",
  website: "acmeinc.com",
  role: "Marketing Director",
  employees: "11-50",
  revenue: "1m-5m",
  hasBudget: "yes",
  goals: "More qualified leads",
  name: "John Smith",
  email: "johnsmith@acmeinc.com",
  phone: "(123) 456-7890",
  message: "",
} satisfies ContactFormInput;

import "server-only";
import { z } from "zod";
import {
  BUDGET_OPTIONS,
  EMPLOYEE_OPTIONS,
  REVENUE_OPTIONS,
  type ContactFormData,
} from "@/lib/actions/contactForm/contactForm.schema";
import { pipedrive } from "./client";

const searchResult = z.object({
  items: z.array(z.object({ item: z.object({ id: z.number() }) })),
});
const created = z.object({ id: z.number() });
const createdLead = z.object({ id: z.string() });

export async function findOrganizationId(name: string): Promise<number | null> {
  const { items } = await pipedrive("v2/organizations/search", searchResult, {
    query: { term: name, fields: "name", exact_match: true, limit: 1 },
  });
  return items[0]?.item.id ?? null;
}

export async function findOrCreateOrganization(
  input: Pick<ContactFormData, "companyName" | "website">,
): Promise<number> {
  const existing = await findOrganizationId(input.companyName);
  if (existing !== null) return existing;

  const organization = await pipedrive("v2/organizations", created, {
    method: "POST",
    body: { name: input.companyName, ...(input.website && { website: input.website }) },
  });
  return organization.id;
}

export async function findPersonId(email: string): Promise<number | null> {
  const { items } = await pipedrive("v2/persons/search", searchResult, {
    query: { term: email, fields: "email", exact_match: true, limit: 1 },
  });
  return items[0]?.item.id ?? null;
}

export async function findOrCreatePerson(
  input: Pick<ContactFormData, "name" | "email" | "phone">,
  orgId: number,
): Promise<number> {
  const existing = await findPersonId(input.email);
  if (existing !== null) return existing;

  const person = await pipedrive("v2/persons", created, {
    method: "POST",
    body: {
      name: input.name,
      org_id: orgId,
      emails: [{ value: input.email, primary: true, label: "work" }],
      phones: [{ value: input.phone, primary: true, label: "work" }],
    },
  });
  return person.id;
}

const labelFor = (
  options: readonly { id?: string; value?: string; label: string }[],
  key?: string,
) => options.find((o) => (o.id ?? o.value) === key)?.label;

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function leadNoteHtml(input: ContactFormData): string {
  const rows: [string, string | undefined][] = [
    ["Role", input.role],
    ["Website", input.website],
    ["# of employees", labelFor(EMPLOYEE_OPTIONS, input.employees)],
    ["Annual revenue", labelFor(REVENUE_OPTIONS, input.revenue)],
    ["Marketing budget defined", labelFor(BUDGET_OPTIONS, input.hasBudget)],
    ["Marketing goals", input.goals],
    ["Message", input.message],
  ];
  const lines = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `<b>${label}:</b> ${escapeHtml(value!).replace(/\n/g, "<br>")}`);
  return [
    `<p>Submitted via the website contact form.</p>`,
    ...lines.map((l) => `<p>${l}</p>`),
  ].join("");
}

/** Creates the lead and its note. Returns the lead's id (a UUID). */
export async function createLead(input: ContactFormData): Promise<string> {
  const organizationId = await findOrCreateOrganization(input);
  const personId = await findOrCreatePerson(input, organizationId);

  const lead = await pipedrive("v1/leads", createdLead, {
    method: "POST",
    body: {
      title: `${input.companyName} – website enquiry`,
      person_id: personId,
      organization_id: organizationId,
    },
  });

  // The lead already exists, so a failed note mustn't fail the submission: a
  // retry would create a second lead. Log it and carry on.
  try {
    await pipedrive("v1/notes", created, {
      method: "POST",
      body: { content: leadNoteHtml(input), lead_id: lead.id, pinned_to_lead_flag: 1 },
    });
  } catch (error) {
    console.error(`[pipedrive] lead ${lead.id} created, but adding its note failed`, error);
  }

  return lead.id;
}

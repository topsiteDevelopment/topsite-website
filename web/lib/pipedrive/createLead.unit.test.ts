/** @jest-environment node */
import { contactFormSchema } from "@/lib/actions/contactForm/contactForm.schema";
import { validContactInput } from "@/lib/actions/contactForm/fixtures";
import { createLead, leadNoteHtml } from "./createLead";

const input = contactFormSchema.parse(validContactInput);
const LEAD_ID = "adf21080-0e10-11eb-879b-05d71fb426ec";

const fetchMock = jest.fn();
const ok = (data: unknown) =>
  new Response(JSON.stringify({ success: true, data }), {
    headers: { "Content-Type": "application/json" },
  });
const found = (id: number) => ok({ items: [{ result_score: 1, item: { id } }] });
const none = () => ok({ items: [] });

/** Routes each call by method and path, and records them in order. */
function pipedriveReturns(routes: Record<string, () => Response>) {
  fetchMock.mockImplementation(async (url: URL, init: RequestInit) => {
    const key = `${init.method} ${url.pathname.replace("/api/", "")}`;
    const route = routes[key];
    if (!route) throw new Error(`Unexpected call: ${key}`);
    return route();
  });
}

const calls = () =>
  fetchMock.mock.calls.map(([url, init]: [URL, RequestInit]) => ({
    call: `${init.method} ${url.pathname.replace("/api/", "")}`,
    query: Object.fromEntries(url.searchParams),
    body: init.body ? JSON.parse(String(init.body)) : undefined,
  }));

beforeEach(() => {
  global.fetch = fetchMock;
  process.env.PIPEDRIVE_API_TOKEN = "token";
  process.env.PIPEDRIVE_COMPANY_DOMAIN = "acme";
});

describe("createLead", () => {
  it("creates the organization, person, lead and note when none exist", async () => {
    pipedriveReturns({
      "GET v2/organizations/search": none,
      "POST v2/organizations": () => ok({ id: 10 }),
      "GET v2/persons/search": none,
      "POST v2/persons": () => ok({ id: 20 }),
      "POST v1/leads": () => ok({ id: LEAD_ID }),
      "POST v1/notes": () => ok({ id: 30 }),
    });

    await expect(createLead(input)).resolves.toBe(LEAD_ID);

    expect(calls()).toEqual([
      {
        call: "GET v2/organizations/search",
        query: { term: "Acme Inc.", fields: "name", exact_match: "true", limit: "1" },
        body: undefined,
      },
      {
        call: "POST v2/organizations",
        query: {},
        body: { name: "Acme Inc.", website: "acmeinc.com" },
      },
      {
        call: "GET v2/persons/search",
        query: { term: "johnsmith@acmeinc.com", fields: "email", exact_match: "true", limit: "1" },
        body: undefined,
      },
      {
        call: "POST v2/persons",
        query: {},
        body: {
          name: "John Smith",
          org_id: 10,
          emails: [{ value: "johnsmith@acmeinc.com", primary: true, label: "work" }],
          phones: [{ value: "(123) 456-7890", primary: true, label: "work" }],
        },
      },
      {
        call: "POST v1/leads",
        query: {},
        body: { title: "Acme Inc. – website enquiry", person_id: 20, organization_id: 10 },
      },
      {
        call: "POST v1/notes",
        query: {},
        body: { content: leadNoteHtml(input), lead_id: LEAD_ID, pinned_to_lead_flag: 1 },
      },
    ]);
  });

  it("reuses an existing organization and person", async () => {
    pipedriveReturns({
      "GET v2/organizations/search": () => found(11),
      "GET v2/persons/search": () => found(21),
      "POST v1/leads": () => ok({ id: LEAD_ID }),
      "POST v1/notes": () => ok({ id: 30 }),
    });

    await createLead(input);

    const lead = calls().find((c) => c.call === "POST v1/leads");
    expect(lead?.body).toMatchObject({ person_id: 21, organization_id: 11 });
    expect(calls().map((c) => c.call)).not.toContain("POST v2/organizations");
    expect(calls().map((c) => c.call)).not.toContain("POST v2/persons");
  });

  it("leaves website out of the organization when it's empty", async () => {
    pipedriveReturns({
      "GET v2/organizations/search": none,
      "POST v2/organizations": () => ok({ id: 10 }),
      "GET v2/persons/search": () => found(21),
      "POST v1/leads": () => ok({ id: LEAD_ID }),
      "POST v1/notes": () => ok({ id: 30 }),
    });

    await createLead({ ...input, website: "" });

    expect(calls().find((c) => c.call === "POST v2/organizations")?.body).toEqual({
      name: "Acme Inc.",
    });
  });

  it("fails without creating a lead when a step before it fails", async () => {
    pipedriveReturns({
      "GET v2/organizations/search": () =>
        new Response(JSON.stringify({ success: false, error: "Rate limited" }), { status: 429 }),
    });

    await expect(createLead(input)).rejects.toThrow("Rate limited");
    expect(calls().map((c) => c.call)).not.toContain("POST v1/leads");
  });

  it("still succeeds when only the note fails, and logs it", async () => {
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    pipedriveReturns({
      "GET v2/organizations/search": () => found(11),
      "GET v2/persons/search": () => found(21),
      "POST v1/leads": () => ok({ id: LEAD_ID }),
      "POST v1/notes": () => new Response("oops", { status: 500 }),
    });

    await expect(createLead(input)).resolves.toBe(LEAD_ID);
    expect(log).toHaveBeenCalledWith(expect.stringContaining(LEAD_ID), expect.any(Error));
  });
});

describe("leadNoteHtml", () => {
  it("lists the answers with readable option labels", () => {
    const html = leadNoteHtml(input);
    expect(html).toContain("<b>Role:</b> Marketing Director");
    expect(html).toContain("<b># of employees:</b> 11–50");
    expect(html).toContain("<b>Annual revenue:</b> $1M–$5M");
    expect(html).toContain("<b>Marketing budget defined:</b> Yes");
  });

  it("skips empty answers", () => {
    expect(leadNoteHtml({ ...input, message: "", role: "" })).not.toMatch(/Message:|Role:/);
  });

  it("escapes the visitor's text and keeps their line breaks", () => {
    const html = leadNoteHtml({ ...input, message: `<img src=x onerror="alert(1)">\nline two` });
    expect(html).not.toContain("<img");
    expect(html).toContain("&#60;img src=x onerror=&#34;alert(1)&#34;&#62;<br>line two");
  });
});

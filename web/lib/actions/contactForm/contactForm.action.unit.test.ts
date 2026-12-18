/** @jest-environment node */
import { createLead } from "@/lib/pipedrive/createLead";
import { FORM_MESSAGES } from "../formAction";
import type { ContactFormInput } from "./contactForm.schema";
import { submitContactForm } from "./contactForm.action";
import { validContactInput } from "./fixtures";

jest.mock("@/lib/pipedrive/createLead");
const createLeadMock = jest.mocked(createLead);

beforeEach(() => createLeadMock.mockResolvedValue("lead-id"));

describe("submitContactForm", () => {
  it("succeeds for a valid submission", async () => {
    await expect(submitContactForm(validContactInput)).resolves.toEqual({
      ok: true,
      data: undefined,
      message: expect.stringContaining("Thanks"),
    });
  });

  it("sends the parsed data to Pipedrive", async () => {
    await submitContactForm({ ...validContactInput, name: "  John Smith  " });
    expect(createLeadMock).toHaveBeenCalledWith(expect.objectContaining({ name: "John Smith" }));
  });

  it("doesn't call Pipedrive when validation fails", async () => {
    await submitContactForm({ ...validContactInput, email: "nope" });
    expect(createLeadMock).not.toHaveBeenCalled();
  });

  it("logs a Pipedrive failure and returns a generic message", async () => {
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    createLeadMock.mockRejectedValue(new Error("GET v2/persons failed (401): Unauthorized"));

    const result = await submitContactForm(validContactInput);

    expect(result).toEqual({ ok: false, message: FORM_MESSAGES.unexpected });
    expect(JSON.stringify(result)).not.toContain("Unauthorized");
    expect(log).toHaveBeenCalled();
  });

  it("returns field errors for an invalid submission", async () => {
    await expect(
      submitContactForm({ ...validContactInput, email: "nope", phone: "" }),
    ).resolves.toEqual({
      ok: false,
      message: FORM_MESSAGES.invalid,
      fieldErrors: {
        email: ["Enter a valid email address"],
        phone: ["Enter your phone number"],
      },
    });
  });

  it("accepts a submission without the optional fields", async () => {
    const { companyName, employees, revenue, name, email, phone } = validContactInput;
    await expect(
      submitContactForm({ companyName, employees, revenue, name, email, phone }),
    ).resolves.toMatchObject({ ok: true });
  });

  // The type is only a promise: anything can be posted to a server action.
  it.each([
    ["a string", "hello"],
    ["null", null],
    ["an array", [validContactInput]],
    ["wrong value types", { ...validContactInput, phone: 1234567890 }],
  ])("rejects %s", async (_, input) => {
    await expect(submitContactForm(input as unknown as ContactFormInput)).resolves.toMatchObject({
      ok: false,
      message: FORM_MESSAGES.invalid,
    });
  });
});

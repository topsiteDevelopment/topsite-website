import { contactFormSchema } from "./contactForm.schema";
import { validContactInput } from "./fixtures";

function errorsFor(input: unknown) {
  const result = contactFormSchema.safeParse(input);
  return result.success ? {} : result.error.flatten().fieldErrors;
}

describe("contactFormSchema", () => {
  it("accepts a complete submission", () => {
    expect(contactFormSchema.safeParse(validContactInput).success).toBe(true);
  });

  it("accepts only the required fields", () => {
    const result = contactFormSchema.safeParse({
      companyName: "Acme",
      employees: "1-10",
      revenue: "50m+",
      name: "Jo",
      email: "jo@acme.com",
      phone: "519 555 0100",
    });
    expect(result.success).toBe(true);
  });

  it("trims text", () => {
    const data = contactFormSchema.parse({ ...validContactInput, name: "  John  " });
    expect(data.name).toBe("John");
  });

  it("reports every missing required field", () => {
    expect(Object.keys(errorsFor({})).sort()).toEqual(
      ["companyName", "email", "employees", "name", "phone", "revenue"].sort(),
    );
  });

  it("treats whitespace as empty", () => {
    expect(errorsFor({ ...validContactInput, companyName: "   " }).companyName).toEqual([
      "Enter your company name",
    ]);
  });

  it.each([
    ["not-an-email", "Enter a valid email address"],
    ["", "Enter your email"],
  ])("rejects email %p", (email, message) => {
    expect(errorsFor({ ...validContactInput, email }).email).toEqual([message]);
  });

  it.each(["123", "abc-defg-hijk", "1".repeat(16)])("rejects phone %p", (phone) => {
    expect(errorsFor({ ...validContactInput, phone }).phone).toEqual([
      "Enter a valid phone number, like (123) 456-7890",
    ]);
  });

  it.each(["acmeinc.com", "https://www.acme.co/about", "http://sub.acme.ca", ""])(
    "accepts website %p",
    (website) => {
      expect(errorsFor({ ...validContactInput, website }).website).toBeUndefined();
    },
  );

  it.each(["acme", "not a site", "ftp://acme.com"])("rejects website %p", (website) => {
    expect(errorsFor({ ...validContactInput, website }).website).toBeDefined();
  });

  it("rejects options that aren't in the lists", () => {
    const errors = errorsFor({
      ...validContactInput,
      employees: "lots",
      revenue: "",
      hasBudget: "maybe",
    });
    expect(errors.employees).toEqual(["Select the number of employees"]);
    expect(errors.revenue).toEqual(["Select your annual revenue"]);
    expect(errors.hasBudget).toBeDefined();
  });

  it("limits length", () => {
    expect(errorsFor({ ...validContactInput, message: "a".repeat(5001) }).message).toEqual([
      "Keep this under 5000 characters",
    ]);
  });
});

import { z } from "zod";
import { toFieldErrors } from "./formAction";

describe("toFieldErrors", () => {
  it("collects every message per path, with dot paths for nested fields", () => {
    const result = z
      .object({
        a: z.string().min(2, "short").regex(/x/, "no x"),
        address: z.object({ city: z.string().min(1, "Enter a city") }),
      })
      .safeParse({ a: "b", address: { city: "" } });

    expect(toFieldErrors(result.error!)).toEqual({
      a: ["short", "no x"],
      "address.city": ["Enter a city"],
    });
  });

  it("puts form-level issues under _form", () => {
    const result = z
      .object({ a: z.string() })
      .refine(() => false, "whole form")
      .safeParse({ a: "b" });

    expect(toFieldErrors(result.error!)).toEqual({ _form: ["whole form"] });
  });
});

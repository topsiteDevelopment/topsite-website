import { act, renderHook, waitFor } from "@testing-library/react";
import { z } from "zod";
import { FORM_MESSAGES, type FormActionResult } from "@/lib/actions/formAction";
import { applyServerErrors, SERVER_ERROR_KEY, useActionForm } from "./useActionForm";

const schema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email")),
  name: z.string().min(1, "Enter a name"),
});

function setup(
  action: (input: z.output<typeof schema>) => Promise<FormActionResult<string>>,
  options: { onSuccess?: (data: string) => void; resetOnSuccess?: boolean } = {},
) {
  return renderHook(() =>
    useActionForm({
      schema,
      action,
      defaultValues: { email: "ada@example.com", name: "Ada" },
      ...options,
    }),
  );
}

async function submit(result: {
  current: { onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void> };
}) {
  await act(() => result.current.onSubmit());
}

describe("useActionForm", () => {
  it("validates on the client and doesn't call the action when invalid", async () => {
    const action = jest.fn();
    const { result } = setup(action);

    act(() => result.current.form.setValue("email", "nope"));
    await submit(result);

    expect(action).not.toHaveBeenCalled();
    expect(result.current.form.formState.errors.email?.message).toBe("Enter a valid email");
  });

  it("sends the parsed values and reports success", async () => {
    const action = jest.fn().mockResolvedValue({ ok: true, data: "id-1", message: "Sent" });
    const onSuccess = jest.fn();
    const { result } = setup(action, { onSuccess });

    act(() => result.current.form.setValue("email", "  grace@example.com "));
    await submit(result);

    // Sends the parsed values: the email arrives trimmed.
    expect(action).toHaveBeenCalledWith({ email: "grace@example.com", name: "Ada" });
    expect(onSuccess).toHaveBeenCalledWith("id-1");
    expect(result.current.result).toEqual({ ok: true, data: "id-1", message: "Sent" });
    // Reset back to the defaults.
    expect(result.current.form.getValues("email")).toBe("ada@example.com");
  });

  it("keeps the values when resetOnSuccess is false", async () => {
    const action = jest.fn().mockResolvedValue({ ok: true, data: "" });
    const { result } = setup(action, { resetOnSuccess: false });

    act(() => result.current.form.setValue("name", "Grace"));
    await submit(result);

    expect(result.current.form.getValues("name")).toBe("Grace");
  });

  it("puts server field errors and the message onto the form", async () => {
    const action = jest.fn().mockResolvedValue({
      ok: false,
      message: "That email is taken",
      fieldErrors: { email: ["Use another email", "second message is ignored"] },
    });
    const { result } = setup(action);

    await submit(result);

    const { errors } = result.current.form.formState;
    expect(errors.email).toMatchObject({ type: "server", message: "Use another email" });
    expect(errors.root?.server?.message).toBe("That email is taken");
  });

  it("turns a thrown action into a network error instead of rejecting", async () => {
    const action = jest.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    const { result } = setup(action);

    // Would throw here if onSubmit rejected.
    await submit(result);

    expect(result.current.form.formState.errors.root?.server?.message).toBe(FORM_MESSAGES.network);
    expect(result.current.result).toEqual({ ok: false, message: FORM_MESSAGES.network });
  });

  it("clears the previous server error on the next submit", async () => {
    const action = jest
      .fn()
      .mockResolvedValueOnce({ ok: false, message: "Down" })
      .mockResolvedValueOnce({ ok: true, data: "" });
    const { result } = setup(action);

    await submit(result);
    expect(result.current.form.formState.errors.root?.server).toBeDefined();

    await submit(result);
    await waitFor(() => expect(result.current.form.formState.errors.root).toBeUndefined());
  });

  it("reports isSubmitting while the action runs", async () => {
    let resolve!: (value: FormActionResult<string>) => void;
    const action = jest.fn(() => new Promise<FormActionResult<string>>((r) => (resolve = r)));
    const { result } = setup(action);

    let pending!: Promise<void>;
    act(() => {
      pending = result.current.onSubmit();
    });
    await waitFor(() => expect(result.current.isSubmitting).toBe(true));

    await act(async () => {
      resolve({ ok: true, data: "" });
      await pending;
    });
    expect(result.current.isSubmitting).toBe(false);
  });
});

describe("applyServerErrors", () => {
  it("focuses only the first field and skips empty and form-level entries", () => {
    const setError = jest.fn();

    applyServerErrors(setError, {
      ok: false,
      message: "Fix these",
      fieldErrors: { a: ["A"], b: ["B"], c: [], _form: ["whole form"] },
    });

    expect(setError).toHaveBeenCalledWith(
      "a",
      { type: "server", message: "A" },
      { shouldFocus: true },
    );
    expect(setError).toHaveBeenCalledWith(
      "b",
      { type: "server", message: "B" },
      { shouldFocus: false },
    );
    expect(setError).not.toHaveBeenCalledWith("c", expect.anything(), expect.anything());
    expect(setError).not.toHaveBeenCalledWith("_form", expect.anything(), expect.anything());
    expect(setError).toHaveBeenCalledWith(SERVER_ERROR_KEY, {
      type: "server",
      message: "Fix these",
    });
  });
});

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FORM_MESSAGES } from "@/lib/actions/formAction";
import ContactForm from "./ContactForm";

const user = userEvent.setup();

async function pick(label: RegExp, option: string) {
  await user.click(screen.getByRole("button", { name: label }));
  await user.click(await screen.findByRole("option", { name: option }));
}

/** Fills every required field with valid values. */
async function fillRequired() {
  await user.type(screen.getByRole("textbox", { name: /Company Name/ }), "Acme Inc.");
  await pick(/Employees/, "11–50");
  await pick(/Annual Revenue/, "$1M–$5M");
  await user.type(screen.getByRole("textbox", { name: /Your Name/ }), "John Smith");
  await user.type(screen.getByRole("textbox", { name: /E-mail/ }), "johnsmith@acmeinc.com");
  await user.type(screen.getByRole("textbox", { name: /Phone Number/ }), "(123) 456-7890");
}

const submit = () => user.click(screen.getByRole("button", { name: "Submit" }));

describe("ContactForm", () => {
  it("shows the privacy note without a link when no policy page is set", () => {
    render(<ContactForm action={jest.fn()} />);
    expect(screen.getByText(/only use your details/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Privacy Policy" })).not.toBeInTheDocument();
  });

  it("renders both sections and every field", () => {
    render(<ContactForm action={jest.fn()} privacyPolicyHref="/privacy-policy" />);

    expect(screen.getByRole("heading", { name: "Organization Details" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact Info" })).toBeInTheDocument();
    for (const name of [
      /Company Name/,
      /Website/,
      /Your role/,
      /marketing goals/,
      /Your Name/,
      /E-mail/,
      /Phone Number/,
      /Message/,
    ]) {
      expect(screen.getByRole("textbox", { name })).toBeInTheDocument();
    }
    expect(screen.getByRole("radiogroup", { name: /marketing budget/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
  });

  it("shows client errors and doesn't submit an empty form", async () => {
    const action = jest.fn();
    render(<ContactForm action={action} />);

    await submit();

    expect(await screen.findByText("Enter your company name")).toBeInTheDocument();
    expect(screen.getByText("Select the number of employees")).toBeInTheDocument();
    expect(screen.getByText("Select your annual revenue")).toBeInTheDocument();
    expect(screen.getByText("Enter your name")).toBeInTheDocument();
    expect(screen.getByText("Enter your email")).toBeInTheDocument();
    expect(screen.getByText("Enter your phone number")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Company Name/ })).toHaveFocus();
    expect(action).not.toHaveBeenCalled();
  });

  it("submits valid values and shows the success message", async () => {
    const action = jest.fn().mockResolvedValue({ ok: true, data: undefined, message: "Thanks!" });
    render(<ContactForm action={action} />);

    await fillRequired();
    await user.click(screen.getByRole("radio", { name: "Yes" }));
    await submit();

    expect(await screen.findByRole("status")).toHaveTextContent("Thanks!");
    expect(action).toHaveBeenCalledWith(
      expect.objectContaining({
        companyName: "Acme Inc.",
        employees: "11-50",
        revenue: "1m-5m",
        hasBudget: "yes",
        name: "John Smith",
        email: "johnsmith@acmeinc.com",
        phone: "(123) 456-7890",
      }),
    );
    // The form resets after success.
    expect(screen.getByRole("textbox", { name: /Company Name/ })).toHaveValue("");
  });

  it("shows field and form errors returned by the server", async () => {
    const action = jest.fn().mockResolvedValue({
      ok: false,
      message: FORM_MESSAGES.invalid,
      fieldErrors: { email: ["This email is blocked"] },
    });
    render(<ContactForm action={action} />);

    await fillRequired();
    await submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(FORM_MESSAGES.invalid);
    const email = screen.getByRole("textbox", { name: /E-mail/ });
    expect(email).toHaveAccessibleDescription("This email is blocked");
    expect(email).toHaveFocus();
    // Values are kept so the visitor can fix them.
    expect(screen.getByRole("textbox", { name: /Company Name/ })).toHaveValue("Acme Inc.");
  });

  it("shows a form error when the action can't be reached", async () => {
    const action = jest.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    render(<ContactForm action={action} />);

    await fillRequired();
    await submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(FORM_MESSAGES.network);
  });

  it("disables the button while sending", async () => {
    let resolve!: (v: unknown) => void;
    const action = jest.fn(() => new Promise((r) => (resolve = r)));
    render(<ContactForm action={action as never} />);

    await fillRequired();
    await submit();

    const button = await screen.findByRole("button", { name: /Sending/ });
    expect(button).toHaveAttribute("aria-disabled", "true");

    resolve({ ok: true, data: undefined, message: "Thanks!" });
    await waitFor(() => expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument());
  });
});

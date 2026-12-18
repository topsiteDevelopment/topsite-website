import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("labels the input and shows the placeholder", () => {
    render(<TextField label="Company Name" placeholder="Acme Inc." />);
    expect(screen.getByRole("textbox", { name: "Company Name" })).toHaveAttribute(
      "placeholder",
      "Acme Inc.",
    );
  });

  it("marks required fields with an asterisk hidden from screen readers", () => {
    render(<TextField label="Company Name" isRequired />);
    const input = screen.getByRole("textbox", { name: "Company Name" });
    expect(input).toHaveAttribute("aria-required", "true");
    // aria validation: no native `required`, so the browser shows no bubble.
    expect(input).not.toHaveAttribute("required");
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("calls onChange as the visitor types", async () => {
    const onChange = jest.fn();
    render(<TextField label="Name" onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Jo");
    expect(onChange).toHaveBeenLastCalledWith("Jo");
  });

  it("shows an error message and marks the input invalid", () => {
    render(<TextField label="Email" errorMessage="Enter a valid email address" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email address");
  });

  it("shows no error when there's no message", () => {
    render(<TextField label="Email" />);
    expect(screen.getByRole("textbox", { name: "Email" })).not.toHaveAttribute("aria-invalid");
  });

  it("links the help text to the input", () => {
    render(<TextField label="Website" description="Your main domain" />);
    expect(screen.getByRole("textbox", { name: "Website" })).toHaveAccessibleDescription(
      "Your main domain",
    );
  });

  it("forwards inputRef to the input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<TextField label="Name" inputRef={ref} />);
    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Name" }));
  });

  it("can be disabled", () => {
    render(<TextField label="Name" isDisabled />);
    expect(screen.getByRole("textbox", { name: "Name" })).toBeDisabled();
  });
});

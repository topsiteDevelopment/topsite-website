import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { TextArea } from "./TextArea";

describe("TextArea", () => {
  it("renders a labelled textarea", () => {
    render(<TextArea label="Message" placeholder="Any other details" rows={4} />);
    const box = screen.getByRole("textbox", { name: "Message" });
    expect(box.tagName).toBe("TEXTAREA");
    expect(box).toHaveAttribute("rows", "4");
  });

  it("accepts multiple lines", async () => {
    const onChange = jest.fn();
    render(<TextArea label="Message" onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox", { name: "Message" }), "a{enter}b");
    expect(onChange).toHaveBeenLastCalledWith("a\nb");
  });

  it("shows an error message", () => {
    render(<TextArea label="Message" errorMessage="Too long" />);
    const box = screen.getByRole("textbox", { name: "Message" });
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(box).toHaveAccessibleDescription("Too long");
  });

  it("forwards inputRef to the textarea", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<TextArea label="Message" inputRef={ref} />);
    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Message" }));
  });
});

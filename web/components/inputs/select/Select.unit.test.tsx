import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Select } from "./Select";

const options = [
  { id: "1-10", label: "1–10" },
  { id: "11-50", label: "11–50" },
];

/** The trigger button's name includes the label and the current value. */
const trigger = () => screen.getByRole("button", { name: /Employees/ });

describe("Select", () => {
  it("shows the placeholder until something is picked", () => {
    render(<Select label="# of Employees" options={options} />);
    expect(trigger()).toHaveTextContent("Select one");
  });

  it("opens a list of options and reports the choice", async () => {
    const onChange = jest.fn();
    render(<Select label="# of Employees" options={options} onChange={onChange} />);

    await userEvent.click(trigger());
    const listbox = await screen.findByRole("listbox");
    expect(listbox).toBeInTheDocument();
    await userEvent.click(screen.getByRole("option", { name: "11–50" }));

    expect(onChange).toHaveBeenCalledWith("11-50");
    expect(trigger()).toHaveTextContent("11–50");
  });

  it("shows a controlled value", () => {
    render(<Select label="# of Employees" options={options} value="1-10" />);
    expect(trigger()).toHaveTextContent("1–10");
  });

  it("shows an error message", () => {
    render(
      <Select
        label="# of Employees"
        options={options}
        errorMessage="Select the number of employees"
      />,
    );
    expect(screen.getByText("Select the number of employees")).toBeInTheDocument();
  });

  it("marks required fields with an asterisk", () => {
    render(<Select label="# of Employees" options={options} isRequired />);
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("forwards triggerRef to the button", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Select label="# of Employees" options={options} triggerRef={ref} />);
    expect(ref.current).toBe(trigger());
  });
});

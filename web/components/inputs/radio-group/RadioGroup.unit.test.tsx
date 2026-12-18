import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { RadioGroup } from "./RadioGroup";

const options = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];
const label = "Have you defined a marketing budget?";

describe("RadioGroup", () => {
  it("renders a labelled group of radios", () => {
    render(<RadioGroup label={label} options={options} />);
    const group = screen.getByRole("radiogroup", { name: label });
    expect(group).toHaveAttribute("aria-orientation", "horizontal");
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("reports the picked value", async () => {
    const onChange = jest.fn();
    render(<RadioGroup label={label} options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "No" }));
    expect(onChange).toHaveBeenCalledWith("no");
    expect(screen.getByRole("radio", { name: "No" })).toBeChecked();
  });

  it("shows a controlled value", () => {
    render(<RadioGroup label={label} options={options} value="yes" />);
    expect(screen.getByRole("radio", { name: "Yes" })).toBeChecked();
  });

  it("shows an error message", () => {
    render(<RadioGroup label={label} options={options} errorMessage="Pick one" />);
    expect(screen.getByRole("radiogroup", { name: label })).toHaveAccessibleDescription("Pick one");
  });

  it("forwards inputRef to the first radio", () => {
    const ref = createRef<HTMLInputElement>();
    render(<RadioGroup label={label} options={options} inputRef={ref} />);
    expect(ref.current).toBe(screen.getByRole("radio", { name: "Yes" }));
  });
});

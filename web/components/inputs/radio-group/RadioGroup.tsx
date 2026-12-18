"use client";

import type { Ref } from "react";
import {
  Radio,
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
} from "react-aria-components/RadioGroup";
import { focusRing } from "@/lib/styles";
import {
  FieldDescription,
  FieldErrorMessage,
  FieldLabel,
  fieldStyles,
  type BaseFieldProps,
} from "../field/Field";

export type RadioOption = { value: string; label: string };

export type RadioGroupProps = Omit<AriaRadioGroupProps, "className" | "children"> &
  BaseFieldProps & {
    options: readonly RadioOption[];
    className?: string;
    /** Ref to the first radio's `<input>`, so a form library can focus it on error. */
    inputRef?: Ref<HTMLInputElement>;
  };

/** A set of mutually exclusive options, laid out in a row by default. */
export function RadioGroup({
  label,
  description,
  errorMessage,
  options,
  className,
  inputRef,
  isInvalid,
  orientation = "horizontal",
  validationBehavior = "aria",
  ...props
}: RadioGroupProps) {
  return (
    <AriaRadioGroup
      {...props}
      orientation={orientation}
      isInvalid={isInvalid ?? Boolean(errorMessage)}
      validationBehavior={validationBehavior}
      className={fieldStyles({ className })}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <div
        className={
          orientation === "horizontal" ? "flex flex-wrap gap-x-6 gap-y-2" : "flex flex-col gap-2"
        }
      >
        {options.map((option, index) => (
          <Radio
            key={option.value}
            value={option.value}
            inputRef={index === 0 ? inputRef : undefined}
            className="group flex cursor-pointer items-center gap-2 text-sm data-disabled:cursor-not-allowed data-disabled:opacity-50"
          >
            <span
              aria-hidden="true"
              className={focusRing({
                className:
                  "size-4.5 rounded-full border-2 border-white bg-white transition-[border-width,border-color] group-data-focus-visible:outline-2 group-data-focus-visible:outline-offset-2 group-data-focus-visible:outline-solid group-data-focus-visible:outline-ring group-data-invalid:border-accent group-data-selected:border-5 group-data-selected:border-accent",
              })}
            />
            {option.label}
          </Radio>
        ))}
      </div>
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaRadioGroup>
  );
}

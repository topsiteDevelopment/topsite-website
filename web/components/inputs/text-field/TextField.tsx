"use client";

import type { Ref } from "react";
import { Input } from "react-aria-components/Input";
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from "react-aria-components/TextField";
import {
  controlStyles,
  FieldDescription,
  FieldErrorMessage,
  FieldLabel,
  fieldStyles,
  type BaseFieldProps,
} from "../field/Field";

export type TextFieldProps = Omit<AriaTextFieldProps, "className" | "children"> &
  BaseFieldProps & {
    placeholder?: string;
    className?: string;
    /** Ref to the `<input>`, so a form library can focus it on error. */
    inputRef?: Ref<HTMLInputElement>;
  };

/** Single-line text input with label, help text and error message. */
export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  className,
  inputRef,
  isInvalid,
  validationBehavior = "aria",
  ...props
}: TextFieldProps) {
  const invalid = isInvalid ?? Boolean(errorMessage);
  return (
    <AriaTextField
      {...props}
      isInvalid={invalid}
      validationBehavior={validationBehavior}
      className={fieldStyles({ className })}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Input
        ref={inputRef}
        placeholder={placeholder}
        className={({ isInvalid }) => controlStyles({ isInvalid, className: "h-10" })}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaTextField>
  );
}

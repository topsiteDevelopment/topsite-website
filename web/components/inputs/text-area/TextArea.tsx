"use client";

import type { Ref } from "react";
import { TextArea as AriaTextArea } from "react-aria-components/TextArea";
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

export type TextAreaProps = Omit<AriaTextFieldProps, "className" | "children"> &
  BaseFieldProps & {
    placeholder?: string;
    className?: string;
    /** Visible lines before the box scrolls. Defaults to 1, growing as it's resized. */
    rows?: number;
    /** Ref to the `<textarea>`, so a form library can focus it on error. */
    inputRef?: Ref<HTMLTextAreaElement>;
  };

/** Multi-line text input with label, help text and error message. */
export function TextArea({
  label,
  description,
  errorMessage,
  placeholder,
  className,
  rows = 1,
  inputRef,
  isInvalid,
  validationBehavior = "aria",
  ...props
}: TextAreaProps) {
  return (
    <AriaTextField
      {...props}
      isInvalid={isInvalid ?? Boolean(errorMessage)}
      validationBehavior={validationBehavior}
      className={fieldStyles({ className })}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <AriaTextArea
        ref={inputRef}
        rows={rows}
        placeholder={placeholder}
        className={({ isInvalid }) =>
          controlStyles({ isInvalid, className: "min-h-10 resize-y py-2.5 leading-5" })
        }
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaTextField>
  );
}

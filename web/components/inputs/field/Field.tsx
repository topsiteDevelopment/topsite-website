"use client";

import type { ReactNode } from "react";
import { FieldError as AriaFieldError } from "react-aria-components/FieldError";
import { Label as AriaLabel, type LabelProps as AriaLabelProps } from "react-aria-components/Label";
import { Text } from "react-aria-components/Text";
import { tv } from "tailwind-variants";
import { focusRing } from "@/lib/styles";

/**
 * Shared pieces for every input in `components/inputs`: label, help text, error
 * message and the white rounded control. Each wrapper composes these so all
 * fields look and announce errors the same way.
 */

/** The white rounded box shared by text inputs, text areas and select triggers. */
export const controlStyles = tv({
  extend: focusRing,
  base: "w-full rounded-lg border border-transparent bg-white px-3 text-sm text-primary placeholder:text-slate-500 transition-[border-color,box-shadow] data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focused:outline-2 data-focused:outline-offset-2 data-focused:outline-solid data-focused:outline-ring",
  variants: {
    isInvalid: { true: "border-accent shadow-[0_0_0_1px_var(--color-accent)]" },
  },
});

export const fieldStyles = tv({ base: "flex flex-col gap-2" });

export type FieldLabelProps = AriaLabelProps & {
  /** Shows a red asterisk. Screen readers get "required" from the input itself. */
  isRequired?: boolean;
};

export function FieldLabel({ isRequired, children, className, ...props }: FieldLabelProps) {
  return (
    <AriaLabel {...props} className={`text-sm font-medium ${className ?? ""}`}>
      {children}
      {isRequired && (
        <span aria-hidden="true" className="ms-1 text-accent">
          *
        </span>
      )}
    </AriaLabel>
  );
}

export function FieldDescription({ children }: { children: ReactNode }) {
  return (
    <Text slot="description" className="text-xs opacity-80">
      {children}
    </Text>
  );
}

/**
 * Renders only while the field is invalid. Pass `children` to show an error from
 * outside React Aria (react-hook-form, the server); without them it shows React
 * Aria's own validation messages.
 */
export function FieldErrorMessage({ children }: { children?: ReactNode }) {
  return <AriaFieldError className="text-xs font-medium text-red-200">{children}</AriaFieldError>;
}

/** Props every input wrapper shares. */
export type BaseFieldProps = {
  label?: ReactNode;
  description?: ReactNode;
  /** Error to show. Its presence also marks the field invalid. */
  errorMessage?: ReactNode;
};

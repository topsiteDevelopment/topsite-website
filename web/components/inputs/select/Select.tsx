"use client";

import type { Ref } from "react";
import { ListBox, ListBoxItem } from "react-aria-components/ListBox";
import { Popover } from "react-aria-components/Popover";
import {
  Button,
  Select as AriaSelect,
  SelectValue,
  type Key,
  type SelectProps as AriaSelectProps,
} from "react-aria-components/Select";
import {
  controlStyles,
  FieldDescription,
  FieldErrorMessage,
  FieldLabel,
  fieldStyles,
  type BaseFieldProps,
} from "../field/Field";

export type SelectOption = { id: string; label: string };

export type SelectProps = Omit<
  AriaSelectProps<SelectOption, "single">,
  "className" | "children" | "items" | "selectionMode"
> &
  BaseFieldProps & {
    options: readonly SelectOption[];
    className?: string;
    /** Ref to the trigger button, so a form library can focus it on error. */
    triggerRef?: Ref<HTMLButtonElement>;
  };

export type { Key };

/** Single-choice dropdown with label, help text and error message. */
export function Select({
  label,
  description,
  errorMessage,
  options,
  className,
  triggerRef,
  isInvalid,
  placeholder = "Select one",
  validationBehavior = "aria",
  ...props
}: SelectProps) {
  return (
    <AriaSelect
      {...props}
      placeholder={placeholder}
      isInvalid={isInvalid ?? Boolean(errorMessage)}
      validationBehavior={validationBehavior}
      className={fieldStyles({ className })}
    >
      {({ isInvalid }) => (
        <>
          {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
          <Button
            ref={triggerRef}
            className={controlStyles({
              isInvalid,
              className: "flex h-10 cursor-pointer items-center justify-between gap-2 text-left",
            })}
          >
            <SelectValue className="truncate data-placeholder:text-slate-500" />
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
          <Popover className="w-(--trigger-width) overflow-auto rounded-lg bg-white p-1 text-sm text-primary shadow-lg ring-1 ring-black/10">
            <ListBox items={options} className="outline-hidden">
              {(option) => (
                <ListBoxItem
                  id={option.id}
                  className="cursor-pointer rounded-md px-3 py-2 outline-hidden data-focused:bg-muted data-selected:font-semibold"
                >
                  {option.label}
                </ListBoxItem>
              )}
            </ListBox>
          </Popover>
        </>
      )}
    </AriaSelect>
  );
}

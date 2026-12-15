"use client";

import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { buttonStyles, type ButtonSize, type ButtonVariant } from "@/lib/styles";

export type ButtonProps = AriaButtonProps & {
  /** Colour of the button. Defaults to "primary". */
  variant?: ButtonVariant;
  /** Height, padding and text size. Defaults to "md". */
  size?: ButtonSize;
};

/**
 * React Aria `Button` for actions on the page: submitting a form, opening a
 * dialog, toggling something. For navigation to another page use `Link` with a
 * button variant instead, so it renders a real `<a>`.
 */
export function Button({ variant, size, ...props }: ButtonProps) {
  return (
    <AriaButton
      {...props}
      className={composeRenderProps(props.className, (className) =>
        buttonStyles({ variant, size, className }),
      )}
    />
  );
}

"use client";

import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from "react-aria-components/Link";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import {
  buttonStyles,
  linkStyles,
  navLinkStyles,
  type ButtonSize,
  type ButtonVariant,
} from "@/lib/styles";

/** `next/link` navigation options passed through to Next.js. */
type NextNavigationProps = Pick<NextLinkProps, "prefetch" | "replace" | "scroll">;

export type LinkProps = AriaLinkProps &
  NextNavigationProps & {
    /** "inline" for links in running text, "nav" for menu items, or a button variant. */
    variant?: "inline" | "nav" | ButtonVariant;
    /** Button size. Only applies when `variant` is a button variant. Defaults to "md". */
    size?: ButtonSize;
  };


export function Link({
  prefetch,
  replace,
  scroll,
  variant = "inline",
  size,
  ...props
}: LinkProps) {
  return (
    <AriaLink
      {...props}
      render={(domProps) =>
        "href" in domProps && domProps.href != null ? (
          <NextLink
            {...domProps}
            href={domProps.href}
            prefetch={prefetch}
            replace={replace}
            scroll={scroll}
          />
        ) : (
          <span {...domProps} />
        )
      }
      className={composeRenderProps(props.className, (className) =>
        variant === "inline"
          ? linkStyles({ className })
          : variant === "nav"
            ? navLinkStyles({ className })
            : buttonStyles({ variant, size, className }),
      )}
    />
  );
}

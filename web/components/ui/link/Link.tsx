"use client";

import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from "react-aria-components/Link";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { buttonStyles, linkStyles, type ButtonSize, type ButtonVariant } from "@/lib/styles";

/** `next/link` navigation options passed through to Next.js. */
type NextNavigationProps = Pick<NextLinkProps, "prefetch" | "replace" | "scroll">;

export type LinkProps = AriaLinkProps &
  NextNavigationProps & {
    /**
     * How the link looks. "inline" (the default) is an underlined text link that
     * takes the colour of the text around it; the other values make it look like
     * a `Button` of that variant.
     */
    variant?: "inline" | ButtonVariant;
    /** Button size. Only applies when `variant` is a button variant. Defaults to "md". */
    size?: ButtonSize;
  };

/**
 * React Aria `Link` that navigates through Next.js. Links with an `href` render
 * `next/link`, which gives client-side navigation and prefetching; `prefetch`,
 * `replace` and `scroll` are forwarded to it. Links without an `href` render a
 * `<span role="link">` and use `onPress`.
 *
 * Use this, not `Button`, for anything that goes to another page, even when it
 * should look like a button: pass `variant="primary"` (or another button variant).
 */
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
          : buttonStyles({ variant, size, className }),
      )}
    />
  );
}

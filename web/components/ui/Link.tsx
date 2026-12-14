"use client";

import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from "react-aria-components/Link";
import { composeRenderProps } from "react-aria-components/composeRenderProps";

/** `next/link` navigation options passed through to Next.js. */
type NextNavigationProps = Pick<NextLinkProps, "prefetch" | "replace" | "scroll">;

export type LinkProps = AriaLinkProps & NextNavigationProps;

/**
 * React Aria `Link` that navigates through Next.js. Links with an `href` render
 * `next/link`, which gives client-side navigation and prefetching; `prefetch`,
 * `replace` and `scroll` are forwarded to it. Links without an `href` render a
 * `<span role="link">` and use `onPress`.
 */
export function Link({ prefetch, replace, scroll, ...props }: LinkProps) {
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
      className={composeRenderProps(
        props.className,
        (className) =>
          `rounded-sm font-medium text-zinc-950 underline underline-offset-4 outline-none transition-colors hover:text-zinc-600 data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-zinc-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-zinc-400 data-[disabled]:no-underline dark:text-zinc-50 dark:hover:text-zinc-300 dark:data-[focus-visible]:outline-zinc-50 ${className ?? ""}`,
      )}
    />
  );
}

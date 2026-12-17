import type { MouseEvent } from "react";

/**
 * A click handler for a menu panel whose links are server-rendered `children`:
 * calls `close` when a link inside it is clicked. Those links can't take an
 * `onPress`, so the panel listens instead.
 *
 * Attach it with `onClickCapture`, not `onClick`: React Aria's Link stops the
 * click from bubbling, so only the capture phase sees it.
 */
export function closeOnLinkClick(close: () => void) {
  return (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) close();
  };
}

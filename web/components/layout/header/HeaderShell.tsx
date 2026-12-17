"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export interface HeaderShellProps {
  /** Pages whose hero runs up under the header: there it starts glassy over the photo. */
  overlayPaths?: readonly string[];
  children: ReactNode;
}

/** How far down the page (px) the header turns solid. */
const SCROLL_THRESHOLD = 8;

/**
 * The header's <header> element. Client only to know two things: the page
 * (from the URL) and whether it's scrolled. Everything inside is server-rendered.
 *
 * On an overlay page at the top it's glassy, with white text; anywhere else,
 * or once scrolled, it's solid white. It sets `data-overlay` so the children
 * can switch too (the logo swaps to the white version).
 */
export function HeaderShell({ overlayPaths = [], children }: HeaderShellProps) {
  const pathname = usePathname();
  const onOverlayPage = overlayPaths.includes(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!onOverlayPage) return;
    // Passive, and React skips the render when the value hasn't changed,
    // so this only re-renders when crossing the threshold.
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    update(); // A reload partway down the page starts solid.
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onOverlayPage]);

  const overlay = onOverlayPage && !scrolled;

  return (
    <header
      data-overlay={overlay || undefined}
      className={`group/header sticky top-0 z-20 border-b transition-colors duration-300 ${
        overlay
          ? // White focus ring, so keyboard focus shows on the photo.
            "border-white/20 bg-navy/20 text-white backdrop-blur-md [--ring:var(--primary-foreground)]"
          : "border-border bg-background"
      }`}
    >
      {children}
    </header>
  );
}

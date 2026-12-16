"use client";

import { useId, useState, type MouseEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button/Button";

export interface MobileMenuProps {
  /** The panel's contents, rendered on the server. */
  children: ReactNode;
}

/**
 * The "Menu" button and the panel it shows on small screens. Client only for
 * the open/closed state; the panel's contents are server-rendered `children`.
 * Closes when a link inside is clicked.
 */
export function MobileMenu({ children }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Children are server-rendered, so they can't take an onPress; listen for a
  // click on any link inside instead. Capture phase, because React Aria's Link
  // stops the click from bubbling.
  const closeOnLinkClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) setOpen(false);
  };

  return (
    <>
      <div className="md:hidden">
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={open}
          aria-controls={panelId}
          onPress={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>
      {/* Not interactive itself: it only listens for clicks on the links inside. */}
      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        onClickCapture={closeOnLinkClick}
        className="absolute inset-x-0 top-full border-b border-border bg-background px-6 pb-6 shadow-lg md:hidden"
      >
        {children}
      </nav>
    </>
  );
}

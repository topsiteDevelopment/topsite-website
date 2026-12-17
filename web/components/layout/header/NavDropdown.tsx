"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Button as AriaButton } from "react-aria-components/Button";
import { Dialog, DialogTrigger } from "react-aria-components/Dialog";
import { Popover } from "react-aria-components/Popover";
import { navLinkStyles } from "@/lib/styles";
import { closeOnLinkClick } from "./closeOnLinkClick";

export interface NavDropdownProps {
  /** Button text and the dropdown's accessible name, e.g. "Services". Plain text, no stega. */
  label: string;
  /** The hrefs inside, so the button can show when you're on one of them. */
  hrefs: string[];
  /** The links, rendered on the server. */
  children: ReactNode;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Desktop dropdown for a menu group. Client only for its open/closed state;
 * the links come in as server-rendered `children`. Closes on Escape, outside
 * click, or clicking a link.
 */
export function NavDropdown({ label, hrefs, children }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const containsCurrent = hrefs.includes(pathname);

  return (
    <DialogTrigger isOpen={open} onOpenChange={setOpen}>
      <AriaButton
        className={navLinkStyles({
          className: `flex cursor-pointer items-center gap-1 ${containsCurrent ? "underline" : ""}`,
        })}
      >
        {label}
        <Chevron open={open} />
      </AriaButton>
      <Popover
        placement="bottom start"
        offset={12}
        className="min-w-52 rounded-lg border border-border bg-background p-2 shadow-lg"
      >
        <Dialog aria-label={label} className="outline-hidden">
          {/* Not interactive itself: it only listens for clicks on the links inside. */}
          <div onClickCapture={closeOnLinkClick(() => setOpen(false))}>{children}</div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

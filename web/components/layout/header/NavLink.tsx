"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/ui/link/Link";

export interface NavLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * A menu link, marked `aria-current="page"` when it's the page you're on. The
 * only reason it's a client component: reading the URL (`usePathname`).
 *
 * `prefetch` loads the linked page's cached content, not just the shared App
 * Shell, so pages that read their URL (/services/[slug]) open instantly.
 */
export function NavLink({ href, className, children }: NavLinkProps) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      variant="nav"
      prefetch
      aria-current={href === pathname ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}

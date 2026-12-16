import { Link } from "@/components/ui/link/Link";
import type { FooterMenu, NavLinkData, SiteSettings } from "../types";

export interface SiteFooterProps {
  settings: SiteSettings | null;
  menu: FooterMenu | null;
}

/** Keeps links that still have a page to go to. */
function withHref<T extends NavLinkData>(links: T[] | null | undefined): T[] {
  return (links ?? []).filter((link) => link.href);
}

/**
 * Site footer: link columns with headings, then the site name and small links.
 * Links use `prefetch` (see HeaderNav); it starts when they scroll into view.
 */
export function SiteFooter({ settings, menu }: SiteFooterProps) {
  const columns = (menu?.columns ?? [])
    .map((column) => ({ ...column, links: withHref(column.links) }))
    .filter((column) => column.links.length);
  const legal = withHref(menu?.legal);

  return (
    <footer className="bg-primary text-primary-foreground [--ring:var(--primary-foreground)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-12 lg:py-16">
        {columns.length > 0 && (
          <nav aria-label="Footer">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {columns.map((column) => (
                <div key={column._key}>
                  <h2 className="text-sm font-semibold text-powder">{column.label}</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {column.links.map((link) => (
                      <li key={link._key}>
                        <Link href={link.href ?? undefined} variant="nav" prefetch>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        )}

        <div className="flex flex-col gap-4 border-t border-primary-foreground/20 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          {settings?.title && <p>© {settings.title}</p>}
          {legal.length > 0 && (
            <ul aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
              {legal.map((link) => (
                <li key={link._key}>
                  <Link href={link.href ?? undefined} variant="nav" prefetch>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}

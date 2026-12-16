import { stegaClean } from "@sanity/client/stega";
import { Link } from "@/components/ui/link/Link";
import type { HeaderItem, HeaderMenu } from "../types";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { NavLink } from "./NavLink";

export interface HeaderNavProps {
  items: HeaderMenu["items"];
  cta: HeaderMenu["cta"];
}

type VisibleLink = { _key: string; label: string | null; href: string };
type VisibleItem =
  | (VisibleLink & { _type: "navLink" })
  | { _key: string; _type: "navGroup"; label: string | null; links: VisibleLink[] };

/** Drops links whose page is gone (null `href`) and groups left with no links. */
function visibleItems(items: HeaderNavProps["items"]): VisibleItem[] {
  return (items ?? []).flatMap<VisibleItem>((item: HeaderItem) => {
    if (item._type === "navLink") {
      return item.href ? [{ ...item, href: item.href }] : [];
    }
    const links = (item.links ?? []).flatMap((link) =>
      link.href ? [{ _key: link._key, label: link.label, href: link.href }] : [],
    );
    return links.length ? [{ _key: item._key, _type: "navGroup", label: item.label, links }] : [];
  });
}

/**
 * The header's menu: a row of links and dropdowns from md up, and a "Menu"
 * button that shows the same items as a list on smaller screens.
 *
 * A server component: the lists, labels and button are rendered here. Only the
 * pieces that need the browser are client components: `NavLink` (reads the URL
 * to mark the current page), `NavDropdown` and `MobileMenu` (open/closed state).
 */
export function HeaderNav({ items, cta }: HeaderNavProps) {
  const visible = visibleItems(items);

  const ctaLink = cta?.href ? (
    <Link
      className="rounded-tl-none rounded-br-none rounded-bl-lg rounded-tr-lg"
      href={cta.href}
      variant={stegaClean(cta.variant) ?? "primary"}
      size="sm"
      prefetch
    >
      {cta.label}
    </Link>
  ) : null;

  if (!visible.length && !ctaLink) return null;

  return (
    <>
      {/* Desktop */}
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        <ul className="flex items-center gap-8">
          {visible.map((item) => (
            <li key={item._key}>
              {item._type === "navLink" ? (
                <NavLink href={item.href}>{item.label}</NavLink>
              ) : (
                <NavDropdown
                  label={stegaClean(item.label) ?? ""}
                  hrefs={item.links.map((link) => link.href)}
                >
                  <ul className="flex flex-col">
                    {item.links.map((link) => (
                      <li key={link._key}>
                        <NavLink href={link.href} className="block px-3 py-2">
                          {link.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </NavDropdown>
              )}
            </li>
          ))}
        </ul>
        {ctaLink}
      </nav>

      {/* Mobile: the same items as one list, groups as headed sub-lists. */}
      <MobileMenu>
        <ul className="flex flex-col gap-1">
          {visible.map((item) =>
            item._type === "navLink" ? (
              <li key={item._key}>
                <NavLink href={item.href} className="block py-2">
                  {item.label}
                </NavLink>
              </li>
            ) : (
              <li key={item._key} className="py-2">
                <p className="text-sm font-semibold text-primary">{item.label}</p>
                <ul className="mt-1 flex flex-col border-l border-border pl-4">
                  {item.links.map((link) => (
                    <li key={link._key}>
                      <NavLink href={link.href} className="block py-2">
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>
        {ctaLink && <div className="mt-4">{ctaLink}</div>}
      </MobileMenu>
    </>
  );
}

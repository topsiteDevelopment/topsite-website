import { useId } from "react";
import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";
import type { FooterMenu, NavLinkData, SiteSettings } from "../types";

export interface SiteFooterProps {
  settings: SiteSettings | null;
  menu: FooterMenu | null;
  /** The year in the copyright line. Passed in, so the component stays pure (and stories stable). */
  year: number;
}

/** Keeps links that still have a page to go to. */
function withHref<T extends NavLinkData>(links: T[] | null | undefined): T[] {
  return (links ?? []).filter((link) => link.href);
}

/** "519-837-3878" → "tel:5198373878": digits (and a leading +) only. */
function telHref(phone: string) {
  return `tel:${stegaClean(phone).replace(/[^\d+]/g, "")}`;
}

/**
 * Site footer: the logo, contact info and the footer menu side by side, then
 * the sub menu and the copyright line. Every part is optional, so the footer
 * still holds together before Site settings and Menus are filled in.
 * Links use `prefetch` (see HeaderNav); it starts when they scroll into view.
 */
export function SiteFooter({ settings, menu, year }: SiteFooterProps) {
  const menuHeadingId = useId();
  const name = settings?.title ?? "Home";
  // The secondary logo is made for this footer; fall back to the main one.
  const logo = [settings?.secondaryLogo, settings?.logo].find((image) => image?.asset) ?? null;

  const contact = settings?.contactInfo;
  const cityLine = [
    [contact?.city, contact?.province].filter(Boolean).join(", "),
    contact?.postalCode,
  ]
    .filter(Boolean)
    .join(" ");
  const hasAddress = Boolean(contact?.streetAddress || cityLine);
  const hasContact = Boolean(hasAddress || contact?.phone || contact?.email);

  const menuLinks = withHref(menu?.menu?.links);
  const subMenu = withHref(menu?.subMenu);
  const copyrightName = settings?.legalName ?? settings?.title;

  return (
    <footer className="border-t-8 border-primary bg-mist text-primary">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 pt-16 pb-8 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[auto_1fr_1fr] lg:gap-x-24">
          <Link href="/" variant="nav" className="w-fit self-start">
            {logo ? (
              // Fixed box; the logo keeps its proportions inside it, aligned left.
              <span className="relative block h-36 w-40 lg:h-44 lg:w-48">
                <Image
                  src={urlFor(logo).height(352).fit("max").url()}
                  alt={logo.alt ?? name}
                  fill
                  sizes="192px"
                  className="object-contain object-top-left"
                />
              </span>
            ) : (
              <span className="text-3xl font-bold">{name}</span>
            )}
          </Link>

          {hasContact && (
            <div>
              <h2 className="text-2xl font-semibold">Contact Info</h2>
              <address className="mt-6 flex flex-col gap-6 text-lg not-italic">
                {hasAddress && (
                  <p className="leading-relaxed">
                    <strong className="block font-bold">{contact?.name ?? settings?.title}</strong>
                    {contact?.streetAddress && (
                      <span className="block">
                        {contact.streetAddress}
                        {cityLine && ","}
                      </span>
                    )}
                    {cityLine && <span className="block">{cityLine}</span>}
                  </p>
                )}
                {(contact?.phone || contact?.email) && (
                  <ul className="flex flex-col gap-2 font-medium">
                    {contact?.phone && (
                      <li>
                        <Link href={telHref(contact.phone)} variant="nav">
                          {contact.phone}
                        </Link>
                      </li>
                    )}
                    {contact?.email && (
                      <li>
                        <Link href={`mailto:${stegaClean(contact.email)}`} variant="nav">
                          {contact.email}
                        </Link>
                      </li>
                    )}
                  </ul>
                )}
              </address>
            </div>
          )}

          {menuLinks.length > 0 && (
            <nav aria-labelledby={menuHeadingId}>
              <h2 id={menuHeadingId} className="text-2xl font-semibold">
                {menu?.menu?.label}
              </h2>
              <ul className="mt-6 grid grid-cols-2 gap-x-10 gap-y-4 text-lg sm:grid-cols-[repeat(3,max-content)]">
                {menuLinks.map((link) => (
                  <li key={link._key}>
                    <Link
                      href={link.href ?? undefined}
                      variant="nav"
                      prefetch
                      className="text-steel-dark"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          {subMenu.length > 0 && (
            <nav aria-label="Footer">
              <ul className="flex flex-wrap justify-center divide-x divide-primary/15 text-lg font-medium">
                {subMenu.map((link) => (
                  <li key={link._key} className="px-6 py-1">
                    <Link href={link.href ?? undefined} variant="nav" prefetch>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {copyrightName && (
            <p className="text-sm">
              Copyright © {year} {copyrightName}. All Rights Reserved.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

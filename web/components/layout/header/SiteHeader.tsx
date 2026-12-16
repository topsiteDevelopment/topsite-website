import Image from "next/image";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";
import type { HeaderMenu, SiteSettings } from "../types";
import { HeaderNav } from "./HeaderNav";

export interface SiteHeaderProps {
  settings: SiteSettings | null;
  menu: HeaderMenu | null;
}

/** Site header: logo (or site name) linking home, then the main menu. */
export function SiteHeader({ settings, menu }: SiteHeaderProps) {
  const name = settings?.title ?? "Home";
  const logo = settings?.logo?.asset ? settings.logo : null;

  return (
    <header className=" z-10 border-b border-border bg-background sticky top-0">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6">
        <Link href="/" variant="nav" className="shrink-0">
          {logo ? (
            // Fixed box; the logo keeps its proportions inside it, aligned left.
            <span className="relative block h-10 w-40">
              <Image
                src={urlFor(logo).height(80).fit("max").url()}
                alt={logo.alt ?? name}
                fill
                sizes="160px"
                className="object-contain object-left"
                preload
              />
            </span>
          ) : (
            <span className="text-xl font-bold">{name}</span>
          )}
        </Link>
        <HeaderNav items={menu?.items ?? null} cta={menu?.cta ?? null} />
      </div>
    </header>
  );
}

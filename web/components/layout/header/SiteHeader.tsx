import Image from "next/image";
import { Link } from "@/components/ui/link/Link";
import { urlFor } from "@/sanity/image";
import type { HeaderMenu, SiteSettings } from "../types";
import { HeaderNav } from "./HeaderNav";
import { HeaderShell } from "./HeaderShell";

export interface SiteHeaderProps {
  settings: SiteSettings | null;
  menu: HeaderMenu | null;
  /** Pages whose hero runs up under the header, so it starts glassy there (see `HeaderShell`). */
  overlayPaths?: readonly string[];
}

type Logo = NonNullable<SiteSettings["logo"]>;

function LogoImage({
  logo,
  name,
  className,
  preload = false,
}: {
  logo: Logo;
  name: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={urlFor(logo).height(80).fit("max").url()}
      alt={logo.alt ?? name}
      fill
      sizes="160px"
      className={`object-contain object-left ${className ?? ""}`}
      preload={preload}
      // Not lazy: whichever logo is hidden at first may be shown the moment you scroll.
      loading={preload ? undefined : "eager"}
    />
  );
}

/**
 * Site header: logo (or site name) linking home, then the main menu. Over a
 * photo (an overlay page, at the top) it shows the white logo, if one is set.
 */
export function SiteHeader({ settings, menu, overlayPaths }: SiteHeaderProps) {
  const name = settings?.title ?? "Home";
  const logo = settings?.logo?.asset ? settings.logo : null;
  const lightLogo = settings?.lightLogo?.asset ? settings.lightLogo : null;

  return (
    <HeaderShell overlayPaths={overlayPaths}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6">
        <Link href="/" variant="nav" className="shrink-0">
          {logo ? (
            // Fixed box; the logo keeps its proportions inside it, aligned left.
            // Both logos are rendered; CSS shows one (`hidden` also hides it from screen readers).
            <span className="relative block h-10 w-40">
              <LogoImage
                logo={logo}
                name={name}
                preload
                className={lightLogo ? "group-data-overlay/header:hidden" : undefined}
              />
              {lightLogo && (
                <LogoImage
                  logo={lightLogo}
                  name={name}
                  className="hidden group-data-overlay/header:block"
                />
              )}
            </span>
          ) : (
            <span className="text-xl font-bold">{name}</span>
          )}
        </Link>
        <HeaderNav items={menu?.items ?? null} cta={menu?.cta ?? null} />
      </div>
    </HeaderShell>
  );
}

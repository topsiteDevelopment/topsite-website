"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "react-aria-components/I18nProvider";
import { LOCALE } from "@/lib/locale";

/**
 * Pins React Aria to a fixed locale so server and client render identically.
 * Without it, React Aria falls back to the browser's language on the client,
 * which would cause hydration mismatches for non-English visitors.
 *
 * The locale is a constant, not read from `headers()`, so the root layout stays
 * fully static and Cache Components can prerender the shell.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <I18nProvider locale={LOCALE}>{children}</I18nProvider>;
}

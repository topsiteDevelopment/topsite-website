import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LOCALE } from "@/lib/locale";
import { Providers } from "./providers";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { LazyDisableDraftMode } from "@/components/sanity/LazyDisableDraftMode";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import { getDynamicFetchOptions, SanityLive, sanityFetchMetadata } from "@/sanity/live";
import { buildIcons } from "@/sanity/metadata";
import { SITE_SETTINGS_QUERY } from "@/sanity/queries";
import { SpeedInsights } from "@vercel/speed-insights/next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Site-wide defaults from Site settings. Pages set only their own part of the
// title; "| <site title>" is added here once. The favicon is set here too.
export async function generateMetadata(): Promise<Metadata> {
  const { perspective } = await getDynamicFetchOptions();
  const { data } = await sanityFetchMetadata({ query: SITE_SETTINGS_QUERY, perspective });
  const siteTitle = data?.title ?? "Topsite";
  return {
    title: { template: `%s | ${siteTitle}`, default: siteTitle },
    description: data?.description ?? undefined,
    icons: buildIcons(data?.favicon),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html lang={LOCALE} dir="ltr" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Header />
          {/* Grows to fill short pages, so the footer stays at the bottom. */}
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </Providers>
        <SanityLive includeDrafts={isDraftMode} />
        {isDraftMode && (
          <>
            <VisualEditing />
            <LazyDisableDraftMode />
          </>
        )}
        {/* Its script is served only on Vercel; elsewhere (local, Lighthouse CI)
            it 404s and logs a console error. Vercel sets VERCEL=1. */}
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}

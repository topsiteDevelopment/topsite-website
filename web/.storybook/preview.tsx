import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { Geist, Geist_Mono } from "next/font/google";
import "../app/globals.css";
import { Providers } from "../app/providers";

// Mirrors app/layout.tsx so stories get the same font variables, base classes and React Aria locale.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-full flex flex-col`}
      >
        <Providers>
          <Story />
        </Providers>
      </div>
    ),
  ],
  parameters: {
    // Components render at their natural size in the middle of the canvas.
    // Full-width pieces (sections, page layouts) set layout: 'fullscreen' in their own meta.
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        background: { name: "background", value: "var(--background)" },
        foreground: { name: "foreground", value: "var(--foreground)" },
      },
    },
  },
  initialGlobals: { backgrounds: { value: "background" } },
});

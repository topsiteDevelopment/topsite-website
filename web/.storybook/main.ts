import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  "stories": [
    // Docs pages (e.g. components/Introduction.mdx) come first in the sidebar.
    "../components/**/*.mdx",
    "../app/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../components/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  "staticDirs": [
    "../public"
  ],
  // Next.js processes Tailwind through a Turbopack loader; Storybook's Vite
  // builder needs the Tailwind Vite plugin to compile app/globals.css.
  async viteFinal(config) {
    const { default: tailwindcss } = await import('@tailwindcss/vite');
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
});

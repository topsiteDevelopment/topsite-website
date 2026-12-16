import { createRequire } from "node:module";
import path from "node:path";

import { defineConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";

import { playwright } from "@vitest/browser-playwright";

const require = createRequire(import.meta.url);

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") }),
        ],
        test: {
          name: "storybook",
          // vite-plugin-storybook-nextjs aliases `react` to Next's bundled React as a
          // prefix in tests, so `react/compiler-runtime` (imported by @portabletext/react)
          // becomes `.../react/index.js/compiler-runtime` and fails. Point it at Next's
          // own copy, so it stays the same React instance. Listed before the plugin's
          // aliases, so it wins. (Object form: an array here breaks the merge with them.)
          alias: {
            "react/compiler-runtime":
              require.resolve("next/dist/compiled/react/compiler-runtime.js"),
          },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});

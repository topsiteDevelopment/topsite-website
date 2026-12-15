import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "gn40jzoy",
    dataset: "production",
  },
  deployment: {
    appId: "s2l0qsy9ikd0my87id3ezkyr",
    autoUpdates: true,
  },
  typegen: {
    enabled: true,
    path: "../web/{app,components,lib,sanity}/**/*.{ts,tsx}",
    schema: "schema.json",
    generates: "../web/sanity.types.ts",
    overloadClientMethods: true,
  },
});

import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const homePageSingleton = defineSingleton({
  documentId: "homePage",
  schemaType: "homePage",
});

export default defineConfig({
  name: "default",
  title: "Topsite Website",

  projectId: "gn40jzoy",
  dataset: "production",

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: [homePageSingleton],
  },
});

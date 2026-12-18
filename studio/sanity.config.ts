import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { presentationTool } from "sanity/presentation";
import { resolve } from "./presentation/resolve";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";
import { media } from "sanity-plugin-media";

const homePageSingleton = defineSingleton({
  documentId: "homePage",
  schemaType: "homePage",
});

const contactPageSingleton = defineSingleton({
  documentId: "contactPage",
  schemaType: "contactPage",
});

const siteSettingsSingleton = defineSingleton({
  documentId: "siteSettings",
  schemaType: "siteSettings",
});

const menusSingleton = defineSingleton({
  documentId: "menus",
  schemaType: "menus",
});

export default defineConfig({
  name: "default",
  title: "Topsite Website",

  projectId: "gn40jzoy",
  dataset: "production",

  plugins: [
    structureTool({ structure }),
    media(),
    presentationTool({
      resolve,
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000",
        previewMode: { enable: "/api/draft-mode/enable" },
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: [homePageSingleton, contactPageSingleton, siteSettingsSingleton, menusSingleton],
  },
});

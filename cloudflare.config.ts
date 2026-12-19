import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "resalet-khair-preview",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-19",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      GEMINI_API_KEY: bindings.secret(),
    },
  }),
});

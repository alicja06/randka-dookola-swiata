import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isMobileBuild = process.env.BUILD_TARGET === "mobile";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    ...(isMobileBuild
      ? {
          prerender: {
            enabled: true,
            concurrency: 1,
            crawlLinks: false,
            retryCount: 0,
            failOnError: true,
          },
        }
      : {}),
  },
  ...(isMobileBuild ? { nitro: false } : {}),
});

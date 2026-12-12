import { defineConfig } from "vite";
import {
  BuildAngularPlugin,
  AngularLinkerPlugin,
  ProvideStandaloneFilesPlugin,
  GlobalStylesPlugin,
} from "./plugins.ts";
import * as path from "path";

const standaloneFiles = [
  { filePath: "src/sw.js", fileType: "text/javascript", route: "/sw.js" },
  {
    filePath: "src/manifest.webmanifest",
    fileType: "application/manifest+json",
    route: "/manifest.webmanifest",
  },
];
const serverUrlMapping = {
  staging: "https://api-staging.send-hug.com",
  production: "https://api.send-hug.com",
};

export default defineConfig(({ mode }) => ({
  plugins: [
    AngularLinkerPlugin(),
    BuildAngularPlugin(),
    ProvideStandaloneFilesPlugin(standaloneFiles, serverUrlMapping, mode),
    GlobalStylesPlugin("src/styles", "styles.less"),
  ],
  server: {
    port: 3000,
    watch: {
      ignored: ["**/coverage/**"],
    },
  },
  optimizeDeps: {
    exclude: ["/__web-dev-server__web-socket.js", "@web/test-runner-core"],
  },
  css: {
    preprocessorOptions: {
      less: {
        additionalData: '@import "@/styles/styles.less";',
      },
    },
  },
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("polyfill.js") || id.includes("zone.js")) {
            return "polyfills";
          } else if (id.includes("node_modules")) {
            return "vendor";
          }
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@app": path.resolve(import.meta.dirname, "./src/app"),
      "@admin": path.resolve(import.meta.dirname, "./src/app/admin"),
      "@forms": path.resolve(import.meta.dirname, "./src/app/components/forms"),
      "@common": path.resolve(import.meta.dirname, "./src/app/components/common"),
      "@routes": path.resolve(import.meta.dirname, "./src/app/routes"),
      "@tests": path.resolve(import.meta.dirname, "./src/tests"),
    },
  },
}));

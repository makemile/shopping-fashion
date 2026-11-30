import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  base: "/",
  resolve: {
    alias: {
      "@components": path.resolve(__dirname, "./src/components"),
      "@Pages": path.resolve(__dirname, "./src/Pages"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@svg": path.resolve(__dirname, "./src/components/svg"),
      "@ui": path.resolve(__dirname, "./src/components/ui"),
      "@app-types": path.resolve(__dirname, "./src/app-types"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@images": path.resolve(__dirname, "./src/images"),
      "@context": path.resolve(__dirname, "./src/context"),
      "@routes": path.resolve(__dirname, "./src/routes"),
      "@helper": path.resolve(__dirname, "./src/helper"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
  },
});

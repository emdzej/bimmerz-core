import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  base: "./",
  plugins: [svelte()],
  // The kit is Svelte source: esbuild pre-bundling can't run the Svelte compiler on it.
  optimizeDeps: { exclude: ["@emdzej/bimmerz-ui"] },
});

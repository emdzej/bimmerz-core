import type { Config } from "tailwindcss";
import preset from "@emdzej/bimmerz-theme";

export default {
  presets: [preset],
  content: ["./index.html", "./src/**/*.{ts,svelte}", "../../packages/ui/src/**/*.{ts,svelte}"],
} satisfies Config;

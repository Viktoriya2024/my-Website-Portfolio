import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import seoPlugin from "./seo-plugin.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), seoPlugin(env)],
  };
});

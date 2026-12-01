import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Static build, relative base — the same artifact works from a GitHub Pages subpath
 * (/funguychocolate-style/) and from any subdirectory of a normal vhost.
 */
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "dist", sourcemap: false },
});

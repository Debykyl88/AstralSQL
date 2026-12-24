import { realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Resolve Windows junctions/symlinks. Vite otherwise mixes the junction path with
// the real path, which breaks production builds and dependency optimization.
const root = realpathSync(path.dirname(fileURLToPath(import.meta.url)));
process.chdir(root);

export default defineConfig({
  root,
  base: "./",
  plugins: [react()],
  clearScreen: false,
  envPrefix: ["VITE_", "TAURI_ENV_"],
  build: { target: "es2022" },
  server: { port: 1420, strictPort: true },
  worker: { format: "es" },
});

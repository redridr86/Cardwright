import { writeFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { BUILD_NUMBER } from "./src/lib/build.ts";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

function stampBuild(): Plugin {
  return {
    name: "cardwright-build-stamp",
    apply: "build",
    closeBundle() {
      writeFileSync(here("./dist-desktop/build.txt"), `${BUILD_NUMBER}\n`);
    },
  };
}

export default defineConfig({
  root: here("./desktop"),
  publicDir: false,
  plugins: [tailwindcss(), react(), stampBuild()],
  resolve: {
    alias: { "@": here("./src") },
  },
  base: "./",
  build: {
    outDir: here("./dist-desktop"),
    emptyOutDir: true,
  },
});

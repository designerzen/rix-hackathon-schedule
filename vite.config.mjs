import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "copy-page-assets",
      closeBundle() {
        const source = resolve("assets");

        if (existsSync(source)) {
          cpSync(source, resolve("dist", "assets"), { recursive: true });
        }
      }
    }
  ]
});

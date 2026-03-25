import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite'
import { resolve } from "path";
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  publicDir: "public",
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        content: resolve(__dirname, "src/content/content.ts"),
        background: resolve(__dirname, "src/background/background.ts"),
      },  
      output: {
        entryFileNames: (chunkInfo) => {
          // Keep content and background scripts in root of dist/
          if (chunkInfo.name === "content" || chunkInfo.name === "background") {
            return "[name].js";
          }
          return "assets/[name]-[hash].js";
        },
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          return "assets/[name]-[hash].[ext]";
        },
      },
    },
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// https://vitejs.dev/config
export default defineConfig({
  define: {
    global: "window",
  },
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    allowNodeBuiltins: ["pouchdb-browser", "pouchdb-utils"],
  },
  resolve: {
    alias: {
      "@src": path.resolve(__dirname, "./src"),
      "@": path.resolve(__dirname, "./src/app"),
    },
  },
});

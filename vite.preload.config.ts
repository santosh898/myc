import { defineConfig } from "vite";
import path from "node:path";

// https://vitejs.dev/config
export default defineConfig({
  optimizeDeps: {
    allowNodeBuiltins: ["pouchdb-browser", "pouchdb-utils"],
  },
  resolve: {
    alias: {
      "@src": path.resolve(__dirname, "./src"),
    },
  },
});

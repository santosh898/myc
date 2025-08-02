import { defineConfig } from "vite";

// https://vitejs.dev/config
export default defineConfig({
  optimizeDeps: {
    allowNodeBuiltins: ["pouchdb-browser", "pouchdb-utils"],
  },
});

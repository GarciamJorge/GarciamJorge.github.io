import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes every asset path relative, so the same build works at
// https://<username>.github.io/ AND at https://<username>.github.io/<repo>/
// without editing this file. (This site has no client-side router, which is
// the case where a relative base can cause trouble.)
export default defineConfig({
  plugins: [react()],
  base: "./",
});

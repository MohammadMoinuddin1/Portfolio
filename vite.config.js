import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: When deploying to GitHub Pages at
// https://<username>.github.io/<repo-name>/ set base to '/<repo-name>/'.
// If deploying to a custom domain or a <username>.github.io *user* site
// (repo literally named <username>.github.io), keep base as '/'.
export default defineConfig({
  base: "/Portfolio/",
  plugins: [react()],
});

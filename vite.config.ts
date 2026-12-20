import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site URL for canonical/OG tags. Override with VITE_SITE_URL in .env or your host; defaults to the live domain
// so the build never ships a literal %VITE_SITE_URL%.
process.env.VITE_SITE_URL ||= "https://aveniruni.com";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
  },
});

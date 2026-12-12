import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site URL for canonical/OG tags. Set VITE_SITE_URL in .env or your host; on Vercel it falls back to the
// project's production domain, so the build never ships a literal %VITE_SITE_URL%.
process.env.VITE_SITE_URL ||= process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://www.example.com";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
  },
});

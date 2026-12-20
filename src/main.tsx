import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { normalizePath } from "./App";
import { initAnalytics } from "./lib/analytics";
import "./index.css";

const container = document.getElementById("root")!;
const path = normalizePath(window.location.pathname);
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

// Every page (and the 404 page) is prerendered at build time (see scripts/prerender.mjs), so hydrate it.
// The dev server serves an empty #root, so render fresh there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  container.textContent = "";
  createRoot(container).render(app);
}

initAnalytics();

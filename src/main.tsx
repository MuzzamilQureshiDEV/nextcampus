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

// The home page is prerendered at build time (see scripts/prerender.mjs), so hydrate it.
// Other routes are served the same HTML, so render them fresh.
if (path === "/" && container.hasChildNodes()) {
  hydrateRoot(container, app, {
    // #419 = a Suspense boundary the server intentionally left for the client (our lazy below-the-fold
    // chunk). It's expected, not a bug, so keep the console clean and report anything else.
    onRecoverableError(error) {
      if (!String((error as Error)?.message).includes("419")) console.error(error);
    },
  });
} else {
  container.textContent = "";
  createRoot(container).render(app);
}

initAnalytics();

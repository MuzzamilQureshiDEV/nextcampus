import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Used at build time only: renders the home page to static HTML for an instant first paint. */
export function render() {
  return renderToString(
    <StrictMode>
      <App path="/" />
    </StrictMode>,
  );
}

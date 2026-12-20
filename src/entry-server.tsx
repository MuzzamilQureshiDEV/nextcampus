import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { Writable } from "node:stream";
import App from "./App";

export { PAGES, NOT_FOUND } from "./seo";

/**
 * Used at build time only: renders one page to static HTML (see scripts/prerender.mjs).
 * Waits for every lazy chunk (onAllReady), so the HTML holds the whole page for search engines and an instant first paint.
 */
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _enc, done) {
        html += chunk.toString();
        done();
      },
      final(done) {
        resolve(html);
        done();
      },
    });
    const stream = renderToPipeableStream(
      <StrictMode>
        <App path={path} />
      </StrictMode>,
      {
        onAllReady: () => stream.pipe(sink),
        onShellError: reject,
        onError: (err) => reject(err),
      },
    );
  });
}

/* Google Analytics 4 + Meta Pixel, enabled only when their env IDs are set.
   Scripts load after the page is idle so they never compete with first paint. */

type Fn = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Fn;
    fbq?: Fn & { callMethod?: Fn; queue?: unknown[]; push?: Fn; loaded?: boolean; version?: string };
    _fbq?: unknown;
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGA(id: string) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

function loadPixel(id: string) {
  if (window.fbq) return;
  const n: NonNullable<Window["fbq"]> = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue!.push(args);
  };
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  window._fbq = n;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  n("init", id);
  n("track", "PageView");
}

export function initAnalytics() {
  const ga = import.meta.env.VITE_GA_ID;
  const pixel = import.meta.env.VITE_META_PIXEL_ID;
  if (!ga && !pixel) return;
  const run = () => {
    if (ga) loadGA(ga);
    if (pixel) loadPixel(pixel);
  };
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 2500);
  if (document.readyState === "complete") idle(run);
  else window.addEventListener("load", () => idle(run), { once: true });
}

/** track("generate_lead") when the form is submitted, track("contact_whatsapp") on WhatsApp clicks. */
export function track(event: "generate_lead" | "contact_whatsapp", params: Record<string, unknown> = {}) {
  window.gtag?.("event", event, params);
  window.fbq?.("track", event === "generate_lead" ? "Lead" : "Contact");
}

import { useEffect } from "react";

export type PageMeta = { title: string; description: string; noindex?: boolean };

/**
 * One source of truth for every page's <title> and meta description.
 * scripts/prerender.mjs writes these into each page's static HTML (what search engines and link previews read);
 * usePageMeta keeps them in step in the dev server, where every route is served the same index.html.
 */
export const PAGES: Record<string, PageMeta> = {
  "/": {
    title: "Avenir Uni | Study in Malaysia from Pakistan: University Admissions & Visa",
    description:
      "Expert guidance for Pakistani students who want to study in Malaysia: university and course selection, offer letter, EMGS student visa, accommodation and pre-departure guidance.",
  },
  "/about": {
    title: "About Us | Avenir Uni: Study in Malaysia from Pakistan",
    description:
      "Meet Avenir Uni, founded by Muzzamil A Qureshi and Syed Mehdi Nisar. We help Pakistani students get admission to Malaysian universities, from application to EMGS visa.",
  },
  "/services": {
    title: "Our Services | Avenir Uni: Study in Malaysia from Pakistan",
    description:
      "Assessment, university applications, scholarships, accommodation, EMGS visa, travel and progress reports for parents. Avenir Uni supports Pakistani students at every step of studying in Malaysia.",
  },
  "/why-malaysia": {
    title: "Why Study in Malaysia? | Avenir Uni for Pakistani Students",
    description:
      "Why Pakistani students choose Malaysia: English-taught degrees, affordable living, halal food, intakes almost every month and part-time work. Estimate your monthly budget and find your next intake.",
  },
  "/privacy": {
    title: "Privacy Policy | Avenir Uni",
    description: "How Avenir Uni collects, uses and protects the information you share through this website.",
  },
};

export const NOT_FOUND: PageMeta = {
  title: "Page not found | Avenir Uni",
  description: "The page you're looking for doesn't exist or has moved.",
  noindex: true,
};

/** Sets the document title, description and robots tag for client-side renders. */
export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (meta.noindex && !robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      robots.content = "noindex";
      document.head.appendChild(robots);
    }
  }, [meta]);
}

/** Serializes JSON-LD for an inline <script>, escaping "<" so content can never close the tag. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

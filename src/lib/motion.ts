import type { Transition } from "motion/react";

/** Fast, snappy spring used across the site (settles in ~300ms). */
export const spring: Transition = { type: "spring", stiffness: 450, damping: 32 };
export const springSoft: Transition = { type: "spring", stiffness: 400, damping: 35 };

/** Section headings & cards: fade up 12px when scrolled into view (once). */
export const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: springSoft,
} as const;

export const fadeUpDelayed = (i: number) => ({
  ...fadeUp,
  transition: { ...springSoft, delay: Math.min(i * 0.05, 0.25) },
});

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");

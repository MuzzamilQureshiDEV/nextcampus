import { animateValue, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";

type Props = { to: number; suffix?: string; duration?: number; className?: string };

const format = (v: number, suffix: string) => Math.round(v).toLocaleString("en-US") + suffix;

/**
 * Counts 0 → `to` once it scrolls into view (ease-out, ~1.2s).
 * Writes straight to the DOM (no React re-render per frame) and reserves its final width
 * with tabular numbers so nothing jitters. Screen readers get the final value.
 */
export function Counter({ to, suffix = "", duration = 1.2, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const final = format(to, suffix);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (prefersReducedMotion()) {
      el.textContent = final;
      return;
    }
    const controls = animateValue({
      keyframes: [0, to],
      duration: duration * 1000, // low-level animateValue takes milliseconds
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v, suffix);
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, duration, final]);

  return (
    <span className={className}>
      <span
        ref={ref}
        aria-hidden="true"
        className="inline-block tabular-nums"
        style={{ minWidth: `${final.length}ch` }}
      >
        {format(0, suffix)}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}

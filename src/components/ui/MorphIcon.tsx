import { m } from "motion/react";
import { spring } from "../../lib/motion";

/** One stroke of the icon: `a` is the resting path, `b` the active path. Both must share the same commands. */
export type MorphPath = { a: string; b: string; fadeOut?: boolean };

type Props = {
  paths: MorphPath[];
  active: boolean;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

/** Tweens each SVG path's `d` between two states with a spring. */
export function MorphIcon({ paths, active, size = 24, strokeWidth = 2, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths.map((p, i) => (
        <m.path
          key={i}
          initial={false}
          animate={{ d: active ? p.b : p.a, opacity: active && p.fadeOut ? 0 : 1 }}
          transition={spring}
        />
      ))}
    </svg>
  );
}

export const ICONS = {
  /** ☰ ↔ ✕ */
  menu: [
    { a: "M4 7 L20 7", b: "M6 6 L18 18" },
    { a: "M4 12 L20 12", b: "M12 12 L12 12", fadeOut: true },
    { a: "M4 17 L20 17", b: "M6 18 L18 6" },
  ],
  /** + ↔ − */
  plusMinus: [
    { a: "M5 12 L19 12", b: "M5 12 L19 12" },
    { a: "M12 5 L12 19", b: "M12 12 L12 12", fadeOut: true },
  ],
  /** → ↔ ✓ */
  arrowCheck: [
    { a: "M5 12 L19 12", b: "M5 12.5 L9.5 17" },
    { a: "M13 6 L19 12 L13 18", b: "M9.5 17 L19 7 L19 7" },
  ],
} satisfies Record<string, MorphPath[]>;

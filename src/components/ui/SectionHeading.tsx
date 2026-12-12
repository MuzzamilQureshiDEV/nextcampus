import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp } from "../../lib/motion";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
};

export function SectionHeading({ eyebrow, title, intro, id, tone = "light", align = "center" }: Props) {
  const dark = tone === "dark";
  return (
    <m.div {...fadeUp} className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className={`text-xs font-extrabold tracking-[0.16em] uppercase ${dark ? "text-teal-light" : "text-teal-dark"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-base sm:text-lg ${dark ? "text-mist" : "text-ink"}`}>{intro}</p>}
    </m.div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

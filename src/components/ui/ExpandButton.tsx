import { m } from "motion/react";
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { spring } from "../../lib/motion";

type Tone = "whatsapp" | "dark" | "light";

const tones: Record<Tone, string> = {
  whatsapp: "bg-whatsapp text-navy shadow-lift",
  dark: "bg-white/10 text-white hover:bg-white/15",
  light: "bg-white text-navy shadow-soft border border-navy/10",
};

type Props = {
  icon: ReactNode;
  label: string;
  tone?: Tone;
  size?: number;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
};

/**
 * Circular icon button that springs open to reveal its label on hover AND keyboard focus (:focus-visible).
 * The accessible name always comes from aria-label, so screen readers get it whether expanded or not.
 */
export function ExpandButton({ icon, label, tone = "dark", size = 48, href, external, onClick, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [labelW, setLabelW] = useState(0);

  useEffect(() => {
    const measure = () => labelRef.current && setLabelW(labelRef.current.offsetWidth);
    measure();
    document.fonts?.ready.then(measure);
  }, [label]);

  const common = {
    "aria-label": label,
    className: `relative inline-flex items-center overflow-hidden rounded-full ${tones[tone]} ${className}`,
    style: { height: size },
    initial: false,
    animate: { width: open ? size + labelW : size },
    transition: spring,
    whileTap: { scale: 0.96 },
    onHoverStart: () => setOpen(true),
    onHoverEnd: () => setOpen(false),
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(":focus-visible")) setOpen(true);
    },
    onBlur: () => setOpen(false),
    onClick,
  };

  const inner = (
    <>
      <span className="grid shrink-0 place-items-center" style={{ width: size, height: size }}>
        {icon}
      </span>
      <m.span
        ref={labelRef}
        aria-hidden="true"
        className="shrink-0 whitespace-nowrap pr-5 text-sm font-bold"
        initial={false}
        animate={{ opacity: open ? 1 : 0, x: open ? 0 : -8 }}
        transition={spring}
      >
        {label}
      </m.span>
    </>
  );

  if (href) {
    return (
      <m.a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...common}>
        {inner}
      </m.a>
    );
  }
  return (
    <m.button type="button" {...common}>
      {inner}
    </m.button>
  );
}

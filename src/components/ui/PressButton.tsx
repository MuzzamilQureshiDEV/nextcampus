import { m, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { spring } from "../../lib/motion";

type Variant = "primary" | "navy" | "teal" | "outline" | "outline-light" | "ghost" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap " +
  "transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70";

const variants: Record<Variant, string> = {
  primary: "bg-yellow text-navy shadow-cta hover:bg-[#ffc414]",
  navy: "bg-navy text-white shadow-soft hover:bg-navy-2",
  teal: "bg-teal-dark text-white",
  outline: "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-surface",
  "outline-light": "border border-white/25 text-white hover:bg-white/10",
  ghost: "text-navy hover:bg-navy/5",
  whatsapp: "bg-whatsapp text-navy hover:bg-[#3ae077]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-base",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type ButtonProps = Common & Omit<HTMLMotionProps<"button">, keyof Common> & { href?: undefined };
type LinkProps = Common & Omit<HTMLMotionProps<"a">, keyof Common> & { href: string };

/** Every button / link-button: springy hover (1.03) and press (0.96). Primary also drops its shadow on press. */
export function PressButton(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className = "", children, ...rest } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const press = {
    whileHover: { scale: 1.03 },
    whileTap:
      variant === "primary"
        ? { scale: 0.96, boxShadow: "0 2px 6px -2px rgba(245,183,0,0.5)" }
        : { scale: 0.96 },
    transition: spring,
  };

  if (typeof rest.href === "string") {
    return (
      <m.a className={cls} {...press} {...(rest as Omit<LinkProps, keyof Common>)}>
        {children}
      </m.a>
    );
  }
  const { type = "button", ...buttonRest } = rest as Omit<ButtonProps, keyof Common>;
  return (
    <m.button type={type} className={cls} {...press} {...buttonRest}>
      {children}
    </m.button>
  );
}

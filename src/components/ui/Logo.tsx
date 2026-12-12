/**
 * Inline logo (no network request, recolours instantly when the navbar turns solid).
 * Icon paths match /public/brand/nextcampus-icon.svg; wordmark is "Next" 800 + "Campus" 500 teal.
 */
type Props = { tone?: "dark" | "light"; className?: string };

const palette = {
  dark: { roof: "#0B2545", base: "#13315C", arrow: "#0E8C8C", next: "#0B2545", campus: "#0E8C8C" },
  light: { roof: "#FFFFFF", base: "#C9D6E8", arrow: "#3FD1C4", next: "#FFFFFF", campus: "#3FD1C4" },
};

const t = { transition: "fill .25s, stroke .25s, color .25s" };

export function Logo({ tone = "dark", className = "" }: Props) {
  const c = palette[tone];
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 88 88" className="h-9 w-9" aria-hidden="true" focusable="false">
        <path d="M20 46 V60 Q44 74 68 60 V46 L44 56 Z" style={{ ...t, fill: c.base }} />
        <polygon points="44,22 84,38 44,54 4,38" style={{ ...t, fill: c.roof }} />
        <path d="M80 39 V58" stroke="#F5B700" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path
          d="M44 38 V6 M32 18 L44 6 L56 18"
          style={{ ...t, stroke: c.arrow }}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.3rem] leading-none tracking-tight">
        <span className="font-extrabold" style={{ ...t, color: c.next }}>
          Next
        </span>
        <span className="font-medium" style={{ ...t, color: c.campus }}>
          Campus
        </span>
      </span>
    </span>
  );
}

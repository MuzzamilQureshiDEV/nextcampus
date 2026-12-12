import { LayoutGroup, m } from "motion/react";
import { useId, useRef, type KeyboardEvent } from "react";
import { spring } from "../../lib/motion";

export type TabItem = { id: string; label: string };

type Props = {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** "tabs" → role=tablist (with panels); "radio" → role=radiogroup (form segmented control) */
  mode?: "tabs" | "radio";
  variant?: "pill" | "segmented" | "chips";
  idPrefix: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  className?: string;
};

const styles = {
  pill: {
    list: "inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-soft no-scrollbar",
    item: "min-h-11 shrink-0 rounded-full px-4 text-sm font-bold sm:px-5",
    indicator: "absolute inset-0 rounded-full bg-navy",
  },
  segmented: {
    list: "flex flex-wrap gap-2",
    item: "min-h-11 rounded-full border px-4 text-sm font-bold",
    indicator: "absolute -inset-px rounded-full bg-navy",
  },
  /** Like segmented, but tighter on desktop so a row of 5 fits in a form column. */
  chips: {
    list: "flex flex-wrap gap-2 md:gap-1.5",
    item: "min-h-11 rounded-full border px-3.5 text-sm font-bold md:min-h-9 md:px-3 md:text-[13px]",
    indicator: "absolute -inset-px rounded-full bg-navy",
  },
};

/**
 * One shared indicator (layoutId="tab-indicator") that springs its position AND width to the active item.
 * Each instance gets its own LayoutGroup so several on one page never collide.
 * Keyboard: ←/→/↑/↓ move and select, Home/End jump.
 */
export function AnimatedTabs({
  items,
  value,
  onChange,
  mode = "tabs",
  variant = "pill",
  idPrefix,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  className = "",
}: Props) {
  const group = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = styles[variant];
  const activeIdx = items.findIndex((i) => i.id === value);

  const select = (i: number) => {
    onChange(items[i].id);
    const el = refs.current[i];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const n = items.length;
    const cur = activeIdx < 0 ? 0 : activeIdx;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (cur + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (cur - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
  };

  return (
    <LayoutGroup id={group}>
      <m.div
        layoutScroll
        role={mode === "tabs" ? "tablist" : "radiogroup"}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        onKeyDown={onKeyDown}
        className={`${s.list} ${className}`}
      >
        {items.map((item, i) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              id={`${idPrefix}-tab-${item.id}`}
              role={mode === "tabs" ? "tab" : "radio"}
              aria-selected={mode === "tabs" ? active : undefined}
              aria-checked={mode === "radio" ? active : undefined}
              aria-controls={mode === "tabs" ? `${idPrefix}-panel-${item.id}` : undefined}
              tabIndex={active || (activeIdx < 0 && i === 0) ? 0 : -1}
              onClick={() => onChange(item.id)}
              className={`relative transition-colors duration-200 ${s.item} ${
                active
                  ? "border-transparent text-white"
                  : "border-navy/15 text-ink hover:border-navy/30 hover:text-navy"
              }`}
            >
              {active && <m.span layoutId="tab-indicator" className={s.indicator} transition={spring} />}
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </m.div>
    </LayoutGroup>
  );
}

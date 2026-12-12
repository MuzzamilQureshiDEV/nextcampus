import { m } from "motion/react";
import { X, Plus } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { scrollBehavior, spring } from "../../lib/motion";

type Props = {
  id: string;
  title: string;
  subtitle: ReactNode;
  media: ReactNode;
  details: ReactNode;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

/**
 * Grid card that grows in place (layout animation) to show details; siblings reflow smoothly.
 * The media/title/subtitle share layoutIds between the collapsed and expanded views.
 * Close with ✕, Esc or a click outside. Focus is trapped while open and returns to the card on close.
 */
export function ExpandingCard({ id, title, subtitle, media, details, open, onOpen, onClose }: Props) {
  const cardRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        triggerRef.current?.focus({ preventScroll: true });
      }
      return;
    }
    wasOpen.current = true;
    const card = cardRef.current!;
    closeRef.current?.focus({ preventScroll: true });
    const t = window.setTimeout(() => card.scrollIntoView({ block: "nearest", behavior: scrollBehavior() }), 120);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const els = Array.from(card.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      const activeEl = document.activeElement;
      if (!card.contains(activeEl)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && activeEl === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!card.contains(e.target as Node)) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, onClose]);

  return (
    <m.li
      ref={cardRef}
      layout
      transition={spring}
      style={{ borderRadius: 24 }}
      role={open ? "dialog" : undefined}
      aria-modal={open || undefined}
      aria-labelledby={open ? `${id}-title` : undefined}
      className={`relative overflow-hidden border bg-white ${
        open ? "z-[45] col-span-full border-teal/30 shadow-lift" : "border-navy/8 shadow-soft hover:shadow-lift"
      } transition-shadow duration-300`}
    >
      {open ? (
        <div className="p-5 sm:p-7">
          <div className="flex items-start gap-4">
            <m.div layoutId={`${id}-media`} transition={spring} className="shrink-0">
              {media}
            </m.div>
            <div className="min-w-0 flex-1 pt-1">
              <h3 id={`${id}-title`} className="text-lg font-extrabold text-navy sm:text-xl">
                <m.span layoutId={`${id}-name`} transition={spring} className="block">
                  {title}
                </m.span>
              </h3>
              <m.div layoutId={`${id}-sub`} transition={spring} className="mt-1 text-sm text-ink">
                {subtitle}
              </m.div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-navy transition-colors hover:bg-navy/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <m.div
            id={`${id}-details`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.08 }}
          >
            {details}
          </m.div>
        </div>
      ) : (
        <h3>
          <button
            ref={triggerRef}
            type="button"
            onClick={onOpen}
            aria-expanded={false}
            aria-controls={`${id}-details`}
            className="flex min-h-24 w-full items-center gap-4 p-5 text-left"
          >
            <m.span layoutId={`${id}-media`} transition={spring} className="shrink-0">
              {media}
            </m.span>
            <span className="min-w-0 flex-1">
              <m.span layoutId={`${id}-name`} transition={spring} className="block font-bold text-navy">
                {title}
              </m.span>
              <m.span layoutId={`${id}-sub`} transition={spring} className="mt-0.5 block text-sm text-ink">
                {subtitle}
              </m.span>
            </span>
            <m.span
              layout="position"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-teal-dark"
            >
              <Plus className="h-4.5 w-4.5" aria-hidden="true" />
              <span className="sr-only">View details</span>
            </m.span>
          </button>
        </h3>
      )}
    </m.li>
  );
}

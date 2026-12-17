import { AnimatePresence, LayoutGroup, m, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAV } from "../config";
import { Logo } from "../components/ui/Logo";
import { MorphIcon, ICONS } from "../components/ui/MorphIcon";
import { PressButton } from "../components/ui/PressButton";
import { WhatsAppIcon } from "../components/ui/BrandIcons";
import { spring } from "../lib/motion";
import { waLink } from "../lib/whatsapp";
import { track } from "../lib/analytics";

const NAV_IDS: string[] = NAV.filter((n) => !n.href).map((n) => n.id);

/** Highlights the nav link of the section crossing the middle of the viewport. */
function useScrollSpy(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(NAV_IDS.includes(e.target.id) ? e.target.id : null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const attach = () => {
      document.querySelectorAll("main section, footer").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
      if (NAV_IDS.every((id) => document.getElementById(id))) mo.disconnect();
    };
    // Below-the-fold sections are lazy, so keep attaching until they've all mounted.
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });
    attach();
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [enabled]);
  return active;
}

export function Navbar({ onHome, path = "/" }: { onHome: boolean; path?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 16));
  useEffect(() => setScrolled(window.scrollY > 16), []);
  const spy = useScrollSpy(onHome);
  const active = NAV.find((n) => n.href === path)?.id ?? spy;
  const linkHref = (l: (typeof NAV)[number]) => l.href ?? `${prefix}#${l.id}`;

  const solid = scrolled || open || !onHome;
  const prefix = onHome ? "" : "/";

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${solid ? "" : "dark-surface"}`}>
      {/* Background layer: fades in and shrinks (transform only) on scroll */}
      <m.div
        aria-hidden="true"
        className="absolute inset-0 origin-top border-b border-navy/5 bg-white/90 shadow-[0_8px_24px_-16px_rgba(11,37,69,0.3)] backdrop-blur-md"
        initial={false}
        animate={{ opacity: solid ? 1 : 0, scaleY: scrolled ? 0.86 : 1 }}
        transition={spring}
      />
      <m.nav
        aria-label="Main"
        className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        initial={false}
        animate={{ y: scrolled ? -5 : 0 }}
        transition={spring}
      >
        <a href={onHome ? "#top" : "/"} aria-label="Avenir Uni home" className="rounded-lg">
          <m.span
            className="block origin-left"
            initial={false}
            animate={{ scale: scrolled ? 0.92 : 1 }}
            transition={spring}
          >
            <Logo tone={solid ? "dark" : "light"} />
          </m.span>
        </a>

        <LayoutGroup id="nav">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className={l.xlOnly ? "hidden xl:block" : undefined}>
                  <a
                    href={linkHref(l)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3 py-2.5 whitespace-nowrap xl:px-4 text-sm font-bold transition-colors ${
                      solid ? "text-navy/75 hover:text-navy" : "text-white/80 hover:text-white"
                    } ${isActive ? (solid ? "!text-navy" : "!text-white") : ""}`}
                  >
                    {isActive && (
                      <m.span
                        layoutId="tab-indicator"
                        className={`absolute inset-0 rounded-full ${solid ? "bg-navy/[0.07]" : "bg-white/12"}`}
                        transition={spring}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <PressButton href={`${prefix}#consultation`}>Book Consultation</PressButton>
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              solid ? "text-navy hover:bg-navy/5" : "text-white hover:bg-white/10"
            }`}
          >
            <MorphIcon paths={ICONS.menu} active={open} />
          </button>
        </div>
      </m.nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full px-3 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={spring}
          >
            <div className="rounded-3xl border border-navy/5 bg-white p-3 shadow-lift">
              <ul>
                {NAV.map((l, i) => (
                  <li key={l.id}>
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={linkHref(l)}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center rounded-2xl px-4 text-base font-bold text-navy transition-colors hover:bg-surface"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 grid gap-2 border-t border-navy/5 p-1 pt-3">
                <PressButton href={`${prefix}#consultation`} size="lg" onClick={() => setOpen(false)}>
                  Book Consultation
                </PressButton>
                <PressButton
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  onClick={() => track("contact_whatsapp", { location: "mobile_menu" })}
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </PressButton>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

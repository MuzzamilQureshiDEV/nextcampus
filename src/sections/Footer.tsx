import { ArrowUp, Clock, Mail, MapPin } from "lucide-react";
import { NAV, site, socials } from "../config";
import { ExpandButton } from "../components/ui/ExpandButton";
import { Logo } from "../components/ui/Logo";
import { SocialIcon, WhatsAppIcon } from "../components/ui/BrandIcons";
import { scrollBehavior } from "../lib/motion";
import { waLink } from "../lib/whatsapp";
import { track } from "../lib/analytics";

export default function Footer({ onHome = true }: { onHome?: boolean }) {
  const prefix = onHome ? "" : "/";
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    (document.getElementById("top") ?? document.getElementById("main"))?.focus({ preventScroll: true });
  };

  return (
    <footer id="contact" className="dark-surface scroll-mt-20 bg-navy text-mist">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:px-8 lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm leading-relaxed">{site.bio}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.key}>
                <ExpandButton href={s.href} external label={s.label} size={44} icon={<SocialIcon name={s.key} />} />
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-extrabold tracking-[0.14em] text-white uppercase">Quick links</h2>
          <ul className="mt-4 space-y-1">
            {[{ id: "consultation", label: "Consultation" } as (typeof NAV)[number], { id: "programs", label: "Programs" }, ...NAV].map((l) => (
              <li key={l.id}>
                <a href={l.href ?? `${prefix}#${l.id}`} className="inline-flex min-h-10 items-center transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/privacy" className="inline-flex min-h-10 items-center transition-colors hover:text-white">
                Privacy Policy
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-extrabold tracking-[0.14em] text-white uppercase">Contact</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("contact_whatsapp", { location: "footer" })}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" />
                <span>
                  <span className="block text-sm text-mist/80">WhatsApp</span>
                  <span className="font-bold text-white">{site.whatsappDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition-colors hover:text-white">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-mist/80">Email</span>
                  <span className="font-bold text-white">{site.email}</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" aria-hidden="true" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                <address className="not-italic">{site.address}</address>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-light" aria-hidden="true" />
              <span>
                <span className="block text-sm text-mist/80">Office hours</span>
                <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
                  {site.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt>{h.days}</dt>
                      <dd className="font-bold text-white">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-start justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ExpandButton label="Back to top" size={44} onClick={toTop} icon={<ArrowUp className="h-5 w-5" aria-hidden="true" />} />
        </div>
      </div>
    </footer>
  );
}

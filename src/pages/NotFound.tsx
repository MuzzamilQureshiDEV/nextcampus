import { ArrowRight } from "lucide-react";
import { PressButton } from "../components/ui/PressButton";
import { waLink } from "../lib/whatsapp";
import { NOT_FOUND, usePageMeta } from "../seo";

const LINKS = [
  { href: "/why-malaysia", label: "Why study in Malaysia", note: "Costs, intakes and student life" },
  { href: "/services", label: "Our services", note: "From application to EMGS visa" },
  { href: "/#universities", label: "Partner universities", note: "Programs, fees and intakes" },
  { href: "/about", label: "About Avenir Uni", note: "Who we are and how we work" },
];

export default function NotFound() {
  usePageMeta(NOT_FOUND);

  return (
    <section className="bg-white px-4 pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-extrabold tracking-[0.16em] text-teal-dark uppercase">Error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-balance text-navy sm:text-5xl">
          This page took a wrong turn
        </h1>
        <p className="mt-4 text-lg">The page you're looking for doesn't exist or has moved. These might help:</p>

        <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-surface p-5 transition-colors hover:border-teal/40 hover:bg-white"
              >
                <span>
                  <span className="block font-bold text-navy">{l.label}</span>
                  <span className="mt-1 block text-sm">{l.note}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-teal transition-transform group-hover:translate-x-1"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <PressButton href="/" size="lg">
            Back to home
          </PressButton>
          <PressButton href={waLink()} target="_blank" rel="noopener noreferrer" size="lg" variant="outline">
            Ask us on WhatsApp
          </PressButton>
        </div>
      </div>
    </section>
  );
}

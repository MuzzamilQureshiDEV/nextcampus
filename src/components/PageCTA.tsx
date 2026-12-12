import { ArrowRight } from "lucide-react";
import { m } from "motion/react";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { PressButton } from "./ui/PressButton";
import { track } from "../lib/analytics";
import { fadeUp } from "../lib/motion";
import { waLink } from "../lib/whatsapp";

/** Yellow call-to-action band used at the bottom of inner pages. */
export function PageCTA({ id, location }: { id: string; location: string }) {
  return (
    <section aria-labelledby={id} className="on-yellow bg-yellow py-16 sm:py-20">
      <m.div
        {...fadeUp}
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 id={id} className="text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Ready to plan your studies in Malaysia?
          </h2>
          <p className="mt-3 text-lg text-navy/85">Book a free consultation and get a clear plan for your next step.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <PressButton href="/#consultation" variant="navy" size="lg">
            Free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PressButton>
          <PressButton
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            className="!border-navy/25 !bg-transparent hover:!bg-navy/5"
            onClick={() => track("contact_whatsapp", { location })}
          >
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </PressButton>
        </div>
      </m.div>
    </section>
  );
}

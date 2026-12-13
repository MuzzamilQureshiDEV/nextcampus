import { m } from "motion/react";
import { PressButton } from "../components/ui/PressButton";
import { WhatsAppIcon } from "../components/ui/BrandIcons";
import { fadeUp } from "../lib/motion";
import { waLink } from "../lib/whatsapp";
import { track } from "../lib/analytics";

export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="on-yellow bg-yellow py-16 sm:py-20">
      <m.div {...fadeUp} className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Book a consultation. Talk to us today.
          </h2>
          <p className="mt-3 text-lg text-navy/85">
            Tell us your grades and goals. We'll show you where you can study in Malaysia.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <PressButton
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="navy"
            size="lg"
            onClick={() => track("contact_whatsapp", { location: "cta_band" })}
          >
            <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> Chat on WhatsApp
          </PressButton>
          <PressButton href="#consultation" variant="outline" size="lg" className="!border-navy/25 !bg-transparent hover:!bg-navy/5">
            Fill in the form
          </PressButton>
        </div>
      </m.div>
    </section>
  );
}

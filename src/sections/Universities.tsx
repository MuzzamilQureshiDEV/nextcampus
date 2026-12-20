import { ArrowRight, MapPin } from "lucide-react";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { useCallback, useState } from "react";
import { ExpandingCard } from "../components/ui/ExpandingCard";
import { PressButton } from "../components/ui/PressButton";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { universities, type University } from "../data/universities";
import { prefill } from "../lib/prefill";

/** "ALFA University College (AUC)" -> "AUC"; otherwise the first letters of the main words. */
const initials = (name: string) =>
  name.match(/\(([A-Z]{2,5})\)/)?.[1] ??
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 3)
    .map((w) => w[0])
    .join("");

function UniLogo({ u }: { u: University }) {
  return u.logo ? (
    <img src={u.logo} alt="" width={64} height={64} loading="lazy" decoding="async" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
  ) : (
    <span
      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-navy text-sm font-extrabold tracking-wide text-white"
      aria-hidden="true"
    >
      {initials(u.name)}
    </span>
  );
}

function Details({ u, onAsk }: { u: University; onAsk: () => void }) {
  return (
    <>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-3 lg:col-span-1">
          <h4 className="text-xs font-extrabold tracking-[0.14em] text-teal-dark uppercase">Popular programs</h4>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {u.popularPrograms.map((p) => (
              <li key={p} className="rounded-full bg-surface px-3 py-1.5 text-sm font-bold text-navy">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-extrabold tracking-[0.14em] text-teal-dark uppercase">Fee range</h4>
          <p className="mt-2.5 font-bold text-navy">{u.feeRange}</p>
        </div>
        <div>
          <h4 className="text-xs font-extrabold tracking-[0.14em] text-teal-dark uppercase">Intakes</h4>
          <p className="mt-2.5 font-bold text-navy">{u.intakes}</p>
        </div>
      </div>
      <div className="mt-7">
        <PressButton onClick={onAsk}>
          Ask about this university <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PressButton>
      </div>
    </>
  );
}

export default function Universities() {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);

  return (
    <section id="universities" aria-labelledby="unis-title" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="unis-title"
          eyebrow="Partner universities"
          title="Universities we work with"
          intro="Tap a university to see popular programs, fees and intakes, then ask us about it in one click."
        />
        <LayoutGroup id="universities">
          <ul className="mt-12 grid grid-flow-row-dense gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {universities.map((u) => (
              <ExpandingCard
                key={u.id}
                id={u.id}
                title={u.name}
                media={<UniLogo u={u} />}
                subtitle={
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {u.city}
                  </span>
                }
                open={openId === u.id}
                onOpen={() => setOpenId(u.id)}
                onClose={close}
                details={
                  <Details
                    u={u}
                    onAsk={() => {
                      close();
                      prefill.emit(u.name);
                    }}
                  />
                }
              />
            ))}
          </ul>
        </LayoutGroup>
      </Container>

      {/* Dimmed backdrop on mobile while a card is expanded */}
      <AnimatePresence>
        {openId && (
          <m.div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-navy/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

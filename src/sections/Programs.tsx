import { CalendarDays, Check, Languages, Timer, ArrowRight } from "lucide-react";
import { m } from "motion/react";
import { useState } from "react";
import { AnimatedTabs } from "../components/ui/AnimatedTabs";
import { PressButton } from "../components/ui/PressButton";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { programs } from "../data/programs";
import { springSoft } from "../lib/motion";

export default function Programs() {
  const [active, setActive] = useState(programs[2].id);
  const p = programs.find((x) => x.id === active)!;

  const facts = [
    { icon: Timer, label: "Typical duration", value: p.duration },
    { icon: CalendarDays, label: "Intakes", value: p.intakes },
    { icon: Languages, label: "English", value: p.english },
  ];

  return (
    <section id="programs" aria-labelledby="programs-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="programs-title"
          eyebrow="Programs"
          title="Find the right level for you"
          intro="From Foundation straight after Matric to a PhD. Pick a level to see what you need."
        />

        <div className="mt-10 flex justify-center">
          <AnimatedTabs
            idPrefix="programs"
            ariaLabel="Program levels"
            items={programs.map(({ id, label }) => ({ id, label }))}
            value={active}
            onChange={setActive}
            className="bg-surface shadow-none"
          />
        </div>

        <m.div
          key={p.id}
          id={`programs-panel-${p.id}`}
          role="tabpanel"
          aria-labelledby={`programs-tab-${p.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springSoft}
          className="mx-auto mt-8 max-w-5xl rounded-3xl border border-navy/8 bg-white p-6 shadow-soft sm:p-9"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <h3 className="text-2xl font-extrabold text-navy">{p.label}</h3>
              <p className="mt-2 leading-relaxed">{p.summary}</p>
              <h4 className="mt-6 text-xs font-extrabold tracking-[0.14em] text-teal-dark uppercase">Entry requirements</h4>
              <ul className="mt-3 space-y-2.5">
                {p.requirements.map((r) => (
                  <li key={r} className="flex gap-3 text-navy">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal/10 text-teal">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 rounded-2xl bg-surface p-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold tracking-wide text-ink uppercase">{label}</p>
                    <p className="mt-0.5 font-bold text-navy">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-navy/8 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm">Requirements vary by university. We confirm yours in a free consultation.</p>
            <PressButton href="#consultation" variant="navy">
              Check my eligibility <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PressButton>
          </div>
        </m.div>
      </Container>
    </section>
  );
}

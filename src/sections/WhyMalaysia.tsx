import { m } from "motion/react";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { whyMalaysia } from "../data/content";
import { fadeUpDelayed } from "../lib/motion";

export default function WhyMalaysia() {
  return (
    <section id="why-malaysia" aria-labelledby="why-title" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="why-title"
          eyebrow="Why Malaysia"
          title="World-class degrees, closer to home"
          intro="Malaysia is one of the most popular study destinations for Pakistani students, and for good reason."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {whyMalaysia.map(({ icon: Icon, title, text }, i) => (
            <m.li key={title} {...fadeUpDelayed(i)} className="rounded-3xl bg-white p-6 shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 leading-relaxed">{text}</p>
            </m.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

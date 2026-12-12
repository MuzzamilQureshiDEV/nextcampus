import { m } from "motion/react";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { services } from "../data/content";
import { fadeUpDelayed, spring } from "../lib/motion";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Everything you need, in one place"
          intro="One team handles your whole journey, so nothing falls through the cracks."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {services.map(({ icon: Icon, title, text }, i) => (
            <m.li
              key={title}
              {...fadeUpDelayed(i)}
              whileHover={{ y: -4, transition: spring }}
              className="group rounded-3xl border border-navy/8 bg-white p-6 transition-shadow duration-300 hover:shadow-lift sm:p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-teal-light transition-colors duration-300 group-hover:bg-teal-dark group-hover:text-white">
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

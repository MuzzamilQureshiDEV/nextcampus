import { m, useScroll } from "motion/react";
import { useRef } from "react";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { steps } from "../data/content";
import { fadeUpDelayed } from "../lib/motion";

export default function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  // The teal line draws itself as you scroll through the steps.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="dark-surface scroll-mt-20 bg-navy py-20 text-white sm:py-28"
    >
      <Container>
        <SectionHeading
          id="how-title"
          tone="dark"
          eyebrow="How it works"
          title="From first chat to first day on campus"
          intro="Five clear steps. We're with you at every one."
        />
        <div className="relative mx-auto mt-14 max-w-2xl">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[23px] w-0.5 rounded-full bg-white/10" />
          <m.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[23px] w-0.5 origin-top rounded-full bg-teal-light"
            style={{ scaleY: scrollYProgress }}
          />
          <ol ref={listRef} className="relative">
          {steps.map((s, i) => (
            <m.li key={s.title} {...fadeUpDelayed(0)} className="relative pb-10 pl-18 last:pb-0">
              <span className="absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full border-2 border-teal-light bg-navy text-lg font-extrabold text-teal-light">
                {i + 1}
              </span>
              <h3 className="pt-2.5 text-lg font-bold text-white sm:text-xl">{s.title}</h3>
              <p className="mt-1.5 leading-relaxed text-mist">{s.text}</p>
            </m.li>
          ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

import { Check } from "lucide-react";
import { m } from "motion/react";
import { useEffect } from "react";
import { PageCTA } from "../components/PageCTA";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { steps } from "../data/content";
import { serviceDetails } from "../data/servicesPage";
import { site } from "../config";
import { fadeUp, fadeUpDelayed } from "../lib/motion";

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | NextCampus: Study in Malaysia from Pakistan";
    const desc = document.querySelector('meta[name="description"]');
    const prev = desc?.getAttribute("content");
    desc?.setAttribute(
      "content",
      "Assessment, university applications, scholarships, accommodation, EMGS visa, travel and progress reports for parents. NextCampus supports Pakistani students at every step of studying in Malaysia.",
    );
    return () => {
      if (prev) desc?.setAttribute("content", prev);
    };
  }, []);

  return (
    <>
      {/* Intro */}
      <section className="dark-surface bg-navy text-white">
        <Container className="pt-32 pb-16 sm:pt-40 sm:pb-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-xs font-extrabold tracking-[0.16em] text-teal-light">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow" aria-hidden="true" />
            OUR SERVICES
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-6xl">
            All-round support, <span className="text-teal-light">start to finish.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            Professional counselling and consultation for Pakistani students. As a local representative of universities
            and colleges in Malaysia, {site.name} takes care of every step, from choosing a course to arriving on campus.
          </p>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services-list-title" className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="services-list-title"
            eyebrow="What we do"
            title="Everything you need to study in Malaysia"
            intro="One team handles your whole journey, so you always know who to ask and what happens next."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {serviceDetails.map((s, i) => (
              <m.article
                key={s.title}
                {...fadeUpDelayed(i % 3)}
                className="flex flex-col rounded-3xl bg-white p-6 shadow-soft sm:p-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy">{s.title}</h3>
                <p className="mt-3 leading-relaxed">{s.text}</p>
                <ul className="mt-5 space-y-2 border-t border-mist/60 pt-5 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={3} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </m.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <m.div {...fadeUp} className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-extrabold tracking-[0.16em] text-teal-dark uppercase">Our process</p>
            <h2 id="process-title" className="mt-3 text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
              From first call to first class
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Here's how it works with {site.name}. The consultation is free, and we stay with you until you've
              settled in.
            </p>
          </m.div>
          <ol className="relative space-y-4">
            {steps.map((step, i) => (
              <m.li key={step.title} {...fadeUpDelayed(i % 3)} className="flex gap-5 rounded-3xl bg-surface p-5 sm:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-lg font-extrabold text-yellow">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-1">{step.text}</p>
                </div>
              </m.li>
            ))}
          </ol>
        </Container>
      </section>

      <PageCTA id="services-cta" location="services_cta" />
    </>
  );
}

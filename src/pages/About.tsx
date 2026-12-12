import { Check } from "lucide-react";
import { m } from "motion/react";
import { useEffect } from "react";
import { PageCTA } from "../components/PageCTA";
import { Counter } from "../components/ui/Counter";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { aboutSections, leaders, values, type Leader } from "../data/about";
import { stats } from "../data/stats";
import { site } from "../config";
import { fadeUp, fadeUpDelayed } from "../lib/motion";

const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => w.length > 1)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

function LeaderCard({ leader, i }: { leader: Leader; i: number }) {
  return (
    <m.article {...fadeUpDelayed(i)} className="flex flex-col gap-6 rounded-3xl bg-white p-6 shadow-soft sm:flex-row sm:p-8">
      {leader.photo ? (
        <img
          src={leader.photo}
          alt={leader.name}
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
          className="h-28 w-28 shrink-0 rounded-3xl object-cover sm:h-32 sm:w-32"
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-navy text-3xl font-extrabold text-teal-light sm:h-32 sm:w-32"
        >
          {initials(leader.name)}
        </span>
      )}
      <div>
        <h3 className="text-xl font-extrabold text-navy">{leader.name}</h3>
        <p className="mt-1 text-sm font-bold tracking-wide text-teal-dark uppercase">{leader.role}</p>
        <p className="mt-4 leading-relaxed">{leader.bio}</p>
      </div>
    </m.article>
  );
}

export default function About() {
  useEffect(() => {
    document.title = "About Us | NextCampus: Study in Malaysia from Pakistan";
    const desc = document.querySelector('meta[name="description"]');
    const prev = desc?.getAttribute("content");
    desc?.setAttribute(
      "content",
      "Meet NextCampus, founded by Muzzamil A Qureshi and Syed Mehdi Nisar. We help Pakistani students get admission to Malaysian universities, from application to EMGS visa.",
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
            ABOUT US
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-6xl">
            Helping Pakistani students find their <span className="text-teal-light">next campus.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {site.name} is a study-abroad consultancy focused on one destination: Malaysia. We guide students and their
            families through every step, from choosing a university to landing on campus, with a team that knows the
            Malaysian system inside out.
          </p>
        </Container>
        <div className="border-t border-white/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse items-center text-center">
                <dt className="mt-1 text-sm text-mist">{s.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section aria-labelledby="who-title" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <m.div {...fadeUp}>
            <p className="text-xs font-extrabold tracking-[0.16em] text-teal-dark uppercase">Who we are</p>
            <h2 id="who-title" className="mt-3 text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
              About {site.name}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>
                We are a consulting and student-recruitment team for Pakistani students who want to study in Malaysia.
                Our advisors combine local knowledge of Pakistan's education system with hands-on experience of
                Malaysian universities and their admissions processes.
              </p>
              <p>
                For more than a decade we have helped students and families make one of the biggest decisions of
                their lives with clear, honest guidance and no confusion about what comes next.
              </p>
            </div>
          </m.div>
          <ul className="flex flex-col gap-4 self-center">
            {values.map((v, i) => (
              <m.li key={v.title} {...fadeUpDelayed(i)} className="flex gap-4 rounded-3xl bg-surface p-5 sm:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-teal/10 text-teal">
                  <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-navy">{v.title}</h3>
                  <p className="mt-1">{v.text}</p>
                </div>
              </m.li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founders */}
      <section aria-labelledby="leaders-title" className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="leaders-title"
            eyebrow="Leadership"
            title="Founders and leading partners"
            intro="NextCampus is led by its two founders, who stay personally involved in guiding students."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 lg:mt-14">
            {leaders.map((l, i) => (
              <LeaderCard key={l.name} leader={l} i={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Partnerships, representation, commitment */}
      {aboutSections.map((s, i) => (
        <section
          key={s.title}
          aria-labelledby={`about-s${i}`}
          className={`py-20 sm:py-24 ${i % 2 ? "bg-surface" : "bg-white"}`}
        >
          <Container className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <m.div {...fadeUp}>
              <p className="text-xs font-extrabold tracking-[0.16em] text-teal-dark uppercase">{s.eyebrow}</p>
              <h2 id={`about-s${i}`} className="mt-3 text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
                {s.title}
              </h2>
            </m.div>
            <m.div {...fadeUpDelayed(1)} className="space-y-4 text-lg leading-relaxed lg:pt-8">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </m.div>
          </Container>
        </section>
      ))}

      <PageCTA id="about-cta" location="about_cta" />
    </>
  );
}

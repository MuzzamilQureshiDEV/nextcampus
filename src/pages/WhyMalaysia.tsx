import { animateValue, AnimatePresence, m } from "motion/react";
import { ArrowRight, Briefcase, CalendarDays, Check, GraduationCap, ShoppingBasket } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PageCTA } from "../components/PageCTA";
import { AnimatedTabs } from "../components/ui/AnimatedTabs";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { INTAKE_MONTHS } from "../data/intakes";
import {
  basket,
  glance,
  heroWords,
  malaysiaFaqs,
  marquee,
  monthlyCosts,
  reasons,
  work,
  type Reason,
} from "../data/whyMalaysiaPage";
import { fadeUp, fadeUpDelayed, prefersReducedMotion, spring } from "../lib/motion";
import FAQ from "../sections/FAQ";

/* ---------- Hero: rotating word ---------- */

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % heroWords.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block h-[1.12em] overflow-hidden text-yellow">
      <span className="sr-only">{heroWords.join(" ")}</span>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={heroWords[i]}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={spring}
        >
          {heroWords[i]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

function Marquee() {
  const chips = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {marquee.map((t) => (
        <li
          key={t}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold whitespace-nowrap text-mist"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal-light" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {chips(false)}
        {chips(true)}
      </div>
    </div>
  );
}

/* ---------- Bento reasons ---------- */

const toneStyles: Record<Reason["tone"], { card: string; icon: string; title: string; text: string }> = {
  navy: {
    card: "dark-surface bg-navy text-white",
    icon: "bg-white/10 text-teal-light",
    title: "text-white",
    text: "text-mist",
  },
  teal: {
    card: "bg-teal-dark text-white",
    icon: "bg-white/15 text-white",
    title: "text-white",
    text: "text-white/90",
  },
  light: {
    card: "bg-white shadow-soft",
    icon: "bg-teal/10 text-teal",
    title: "text-navy",
    text: "text-ink",
  },
};

function ReasonTile({ r, i }: { r: Reason; i: number }) {
  const t = toneStyles[r.tone];
  return (
    <m.article
      {...fadeUpDelayed(i % 3)}
      whileHover={{ y: -4 }}
      className={`group relative isolate overflow-hidden rounded-3xl p-6 sm:p-8 ${t.card} ${r.wide ? "lg:col-span-2" : ""}`}
    >
      {r.tone !== "light" && (
        <span
          aria-hidden="true"
          className="absolute -top-16 -right-16 -z-10 h-48 w-48 rounded-full bg-teal-light/20 blur-3xl transition-transform duration-500 group-hover:scale-125"
        />
      )}
      <span className={`grid h-12 w-12 place-items-center rounded-2xl ${t.icon}`}>
        <r.icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className={`mt-6 text-xl font-extrabold sm:text-2xl ${t.title}`}>{r.title}</h3>
      <p className={`mt-3 max-w-xl leading-relaxed ${t.text}`}>{r.text}</p>
    </m.article>
  );
}

/* ---------- Budget calculator ---------- */

const fmt = (n: number) => n.toLocaleString("en-US");

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || prev.current === value) return;
    if (prefersReducedMotion()) {
      el.textContent = fmt(value);
      prev.current = value;
      return;
    }
    const c = animateValue({
      keyframes: [prev.current, value],
      duration: 600,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt(Math.round(v));
      },
    });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {fmt(value)}
    </span>
  );
}

const lifestyles = [
  { id: "budget", label: "Student budget" },
  { id: "comfort", label: "Comfortable" },
];

function BudgetCalculator() {
  const [style, setStyle] = useState("budget");
  const pick = (c: (typeof monthlyCosts)[number]) => (style === "budget" ? c.min : c.max);
  const total = monthlyCosts.reduce((s, c) => s + pick(c), 0);
  const maxItem = Math.max(...monthlyCosts.map((c) => c.max));

  return (
    <m.div {...fadeUp} className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="lifestyle-label" className="font-bold text-navy">
          Pick your lifestyle
        </p>
        <AnimatedTabs
          items={lifestyles}
          value={style}
          onChange={setStyle}
          mode="radio"
          idPrefix="lifestyle"
          ariaLabelledBy="lifestyle-label"
          className="!bg-surface !shadow-none"
        />
      </div>

      <ul className="mt-8 space-y-5">
        {monthlyCosts.map((c) => (
          <li key={c.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-bold text-navy">
                {c.label} <span className="text-sm font-medium text-ink">· {c.note}</span>
              </span>
              <span className="shrink-0 font-extrabold text-navy">
                RM <AnimatedNumber value={pick(c)} />
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface">
              <m.div
                className="h-full origin-left rounded-full bg-gradient-to-r from-teal to-teal-light"
                initial={false}
                animate={{ scaleX: pick(c) / maxItem }}
                transition={spring}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-1 rounded-2xl bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <span className="text-mist">Estimated monthly living cost</span>
        <span className="text-3xl font-extrabold sm:text-4xl" aria-live="polite">
          ~RM <AnimatedNumber value={total} />
          <span className="text-base font-bold text-mist"> / month</span>
        </span>
      </div>
      <p className="mt-3 text-sm">
        Rough estimates in RM (Malaysian Ringgit), not including tuition. Prices vary by city. We'll give you a detailed breakdown for your
        university.
      </p>
    </m.div>
  );
}

/* ---------- Intake calendar ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function IntakeCalendar() {
  // Computed after mount so it always reflects the visitor's current date.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(new Date().getMonth()), []);

  // Next intake at least 3 months away, and the 3–6-month application window before it.
  let next = -1;
  if (now !== null) {
    for (let k = 3; k <= 15 && next < 0; k++) if (INTAKE_MONTHS.includes(((now + k) % 12) + 1)) next = (now + k) % 12;
  }
  const inWindow = (mo: number) => {
    if (next < 0) return false;
    const d = (next - mo + 12) % 12;
    return d >= 3 && d <= 6;
  };

  return (
    <m.div {...fadeUp} className="dark-surface flex flex-col rounded-3xl bg-navy p-6 text-white sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-teal-light">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-extrabold">Intake calendar</h3>
      </div>
      <ol className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-6">
        {MONTHS.map((label, mo) => {
          const intake = INTAKE_MONTHS.includes(mo + 1);
          const apply = !intake && inWindow(mo);
          return (
            <li
              key={label}
              className={`relative flex h-16 flex-col items-center justify-center rounded-2xl text-sm font-bold transition-colors ${
                intake
                  ? "bg-yellow text-navy"
                  : apply
                    ? "bg-teal-light/20 text-teal-light"
                    : "bg-white/[0.06] text-mist"
              } ${mo === next ? "ring-2 ring-yellow ring-offset-2 ring-offset-navy" : ""}`}
            >
              {label}
              {intake && <span className="text-[11px] font-extrabold tracking-wide uppercase">Intake</span>}
              {mo === now && <span className="text-[11px] font-bold text-white/70">Today</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-yellow" aria-hidden="true" /> Intake month
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-teal-light/40" aria-hidden="true" /> Best time to apply
        </span>
      </div>
      <p className="mt-5 min-h-[3rem] text-lg leading-snug" aria-live="polite">
        {next >= 0 && (
          <>
            Aiming for <strong className="text-yellow">{FULL[next]}</strong>? Start your application now so there's time
            for your offer letter and visa.
          </>
        )}
      </p>
      <a
        href="/#consultation"
        className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-yellow px-6 font-bold text-navy shadow-cta transition-transform hover:-translate-y-0.5 active:scale-[0.97] lg:mt-auto"
      >
        Check my intake for free <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </m.div>
  );
}

/* ---------- Page ---------- */

export default function WhyMalaysia() {
  useEffect(() => {
    document.title = "Why Study in Malaysia? | NextCampus for Pakistani Students";
    const desc = document.querySelector('meta[name="description"]');
    const prev = desc?.getAttribute("content");
    desc?.setAttribute(
      "content",
      "Why Pakistani students choose Malaysia: English-taught degrees, affordable living, halal food, three intakes a year and part-time work. Estimate your monthly budget and find your next intake.",
    );
    return () => {
      if (prev) desc?.setAttribute("content", prev);
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="dark-surface relative isolate overflow-hidden bg-navy text-white">
        <span
          aria-hidden="true"
          className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-teal/30 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 -z-10 h-[22rem] w-[22rem] rounded-full bg-yellow/10 blur-3xl"
        />
        <Container className="pt-32 pb-10 sm:pt-40">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-xs font-extrabold tracking-[0.16em] text-teal-light">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow" aria-hidden="true" />
            WHY MALAYSIA
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Study somewhere
            <RotatingWord />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            Malaysia has become a favourite study destination in Asia, and for Pakistani students it's an easy
            choice: quality degrees in English, at a price that makes sense, in a country that feels familiar.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {glance.map((g, i) => (
              <m.div
                key={g.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: 0.1 + i * 0.06 }}
                className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur sm:p-5"
              >
                <dt className="mt-1 text-sm leading-snug text-mist">{g.label}</dt>
                <dd className="text-2xl font-extrabold text-white sm:text-3xl">{g.value}</dd>
              </m.div>
            ))}
          </dl>
        </Container>
        <Marquee />
      </section>

      {/* Reasons */}
      <section aria-labelledby="reasons-title" className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="reasons-title"
            eyebrow="Why study in Malaysia"
            title="Seven reasons students love it"
            intro="From world-class campuses to halal food on every corner, here's why Malaysia keeps topping Pakistani students' shortlists."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <ReasonTile key={r.title} r={r} i={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Cost of living */}
      <section aria-labelledby="cost-title" className="bg-white py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <m.div {...fadeUp}>
            <p className="text-xs font-extrabold tracking-[0.16em] text-teal-dark uppercase">Cost of living</p>
            <h2 id="cost-title" className="mt-3 text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
              Friendly on your wallet
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Everyday life in Malaysia costs less than in most study destinations. Switch between lifestyles to see what
              a typical month looks like.
            </p>
            <div className="mt-8 rounded-3xl bg-surface p-6">
              <p className="flex items-center gap-2 font-bold text-navy">
                <ShoppingBasket className="h-5 w-5 text-teal" aria-hidden="true" /> Supermarket check
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {basket.map((b) => (
                  <li key={b.item} className="rounded-2xl bg-white p-3">
                    <span className="block text-lg font-extrabold text-navy">{b.price}</span>
                    <span className="text-sm">{b.item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs">Approximate prices in RM (Malaysian Ringgit).</p>
            </div>
          </m.div>
          <BudgetCalculator />
        </Container>
      </section>

      {/* Intakes & work */}
      <section aria-labelledby="plan-title" className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="plan-title"
            eyebrow="Plan ahead"
            title="Intakes, work and life after graduation"
            intro="Three chances a year to start, and the option to earn while you study."
          />
          <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-2">
            <IntakeCalendar />
            <div className="grid gap-5">
              {work.map((w, i) => (
                <m.div key={w.title} {...fadeUpDelayed(i + 1)} className="rounded-3xl bg-white p-6 shadow-soft sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal/10 text-teal">
                      {i === 0 ? (
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <h3 className="text-xl font-extrabold text-navy">{w.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {w.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-teal" strokeWidth={3} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FAQ items={malaysiaFaqs} id="malaysia-faq" eyebrow="FAQ about Malaysia" title="Your Malaysia questions, answered" />

      <PageCTA id="why-cta" location="why_malaysia_cta" />
    </>
  );
}

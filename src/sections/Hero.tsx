import { ArrowRight, Check } from "lucide-react";
import { stats } from "../data/stats";
import { lazy, Suspense } from "react";

// The form (with its validation libraries) is its own chunk: the prerendered HTML shows it instantly,
// and it becomes interactive a moment later without weighing down the main bundle.
const ConsultationForm = lazy(() => import("./ConsultationForm").then((m) => ({ default: m.ConsultationForm })));

const ticks = ["Expert consultation", "Offer letter support", "EMGS visa guidance"];

// Students, universities and years. Static numbers so the prerendered HTML is final on first paint.
const trust = stats.filter((s) => !s.label.toLowerCase().includes("visa"));

/** Renders instantly (no entrance animation) so the headline and form are the first paint. */
export function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      className="dark-surface relative isolate overflow-hidden bg-navy text-white outline-none"
    >
      {/* Background: soft glow + fine grid, all decorative */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-teal/25 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-[-8rem] h-[28rem] w-[28rem] rounded-full bg-navy-2 blur-[100px]" />
        <div className="absolute top-1/3 left-1/3 h-56 w-56 rounded-full bg-yellow/[0.07] blur-[90px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_70%)] bg-[size:56px_56px]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-28 pb-14 sm:px-6 sm:pt-32 lg:min-h-[min(100svh,860px)] lg:grid-cols-[1fr_minmax(0,31rem)] lg:gap-14 lg:px-8 lg:pt-28 lg:pb-16 xl:gap-20">
        {/* Copy */}
        <div>
          <a
            href="/why-malaysia"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1 pr-3 pl-1 text-sm font-bold text-mist backdrop-blur transition-colors hover:border-white/20 hover:text-white"
          >
            <span className="rounded-full bg-yellow px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-navy">
              STUDY IN MALAYSIA
            </span>
            Why Malaysia?
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>

          <h1 className="mt-6 text-[2.5rem] leading-[1.04] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
            Your next campus is in{" "}
            <span className="relative whitespace-nowrap">
              <span className="bg-gradient-to-r from-teal-light to-[#8BE8DE] bg-clip-text text-transparent">
                Malaysia.
              </span>
              <svg
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-3 w-full text-yellow sm:-bottom-3 sm:h-4"
              >
                <path d="M3 11 C 80 3, 200 3, 297 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
            Admission to top Malaysian universities for Pakistani students, from choosing a course to your EMGS visa.
          </p>

          <ul className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6" aria-label="What you get">
            {ticks.map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-[0.95rem] font-bold text-white">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-light/15 text-teal-light">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <dl className="mt-10 hidden max-w-lg grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur sm:grid">
            {trust.map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-5 py-4">
                <dt className="mt-0.5 text-xs leading-snug text-mist">{s.label}</dt>
                <dd className="text-2xl font-extrabold text-white">
                  {s.value}
                  <span className="text-teal-light">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Form */}
        <div className="relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-gradient-to-br from-teal-light/30 via-white/5 to-yellow/20 blur-xl"
          />
          <Suspense fallback={<div className="min-h-[36rem] rounded-[1.75rem] bg-white" aria-hidden="true" />}>
            <ConsultationForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

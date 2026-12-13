import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ChevronDown, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useAnimate } from "motion/react-mini";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import * as z from "zod/mini";
import { AnimatedTabs } from "../components/ui/AnimatedTabs";
import { WhatsAppIcon } from "../components/ui/BrandIcons";
import { ICONS, MorphIcon } from "../components/ui/MorphIcon";
import { PressButton } from "../components/ui/PressButton";
import { nextIntakes } from "../data/intakes";
import { programLevelOptions } from "../data/programs";
import { track } from "../lib/analytics";
import { prefersReducedMotion, scrollBehavior, spring } from "../lib/motion";
import { prefill } from "../lib/prefill";
import { submitLead } from "../lib/submit";
import { waLink } from "../lib/whatsapp";

const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Other"];
const QUALIFICATIONS = [
  { id: "matric", label: "Matric" },
  { id: "fsc", label: "FSc/ICS" },
  { id: "alevels", label: "A-Levels" },
  { id: "bachelors", label: "Bachelor's" },
  { id: "masters", label: "Master's" },
];

// Accepts 03xx xxxxxxx or +92 3xx xxxxxxx (spaces / dashes allowed)
const PK_MOBILE = /^(?:\+92|0092|0)3\d{9}$/;
const normalizePhone = (v: string) => v.replace(/[\s()-]/g, "");

// zod/mini: same validation as classic zod at a fraction of the bundle size.
const required = (message: string) => z.string().check(z.trim(), z.minLength(1, message));
const schema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Please enter your full name."), z.maxLength(80, "That name looks too long.")),
  phone: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Please enter your WhatsApp number."),
      z.refine((v) => PK_MOBILE.test(normalizePhone(v)), "Use a Pakistani mobile number, e.g. 0300 1234567 or +92 300 1234567."),
    ),
  city: required("Please choose your city."),
  qualification: required("Please choose your last qualification."),
  level: required("Please choose a program level."),
  intake: required("Please choose an intake."),
  message: z.string().check(z.maxLength(1000, "Please keep your message under 1000 characters.")),
  consent: z.boolean().check(z.refine((v) => v, "Please agree so we can contact you on WhatsApp.")),
  nc_trap_x7: z.string(), // honeypot, should stay empty (name must not look like anything browsers autofill)
});
type Lead = z.infer<typeof schema>;
type Status = "idle" | "loading" | "success" | "error";

const labelOf = (list: { id?: string; value?: string; label: string }[], key: string) =>
  list.find((o) => (o.id ?? o.value) === key)?.label ?? key;

const inputCls = (invalid: boolean) =>
  "block w-full min-h-12 md:min-h-11 rounded-xl border bg-white px-4 text-base text-navy placeholder:text-ink/70 " +
  "transition-[border-color,box-shadow] duration-200 focus:border-teal focus:ring-4 focus:ring-teal/15 focus-visible:outline-none " +
  (invalid ? "border-red-600" : "border-navy/15 hover:border-navy/30");

function Field({
  id,
  label,
  error,
  shake,
  children,
  optional,
  className = "",
}: {
  id: string;
  label: ReactNode;
  error?: string;
  shake: number;
  children: ReactNode;
  optional?: boolean;
  className?: string;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  // Subtle shake on the invalid field each time validation fails.
  useEffect(() => {
    if (!shake || !error || prefersReducedMotion() || !scope.current) return;
    animate(
      scope.current,
      { transform: ["translateX(0)", "translateX(-6px)", "translateX(6px)", "translateX(-4px)", "translateX(4px)", "translateX(0)"] },
      { duration: 0.32, ease: "easeOut" },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shake]);

  return (
    <div ref={scope} className={className}>
      {label !== null && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-navy">
          {label}
          {optional && <span className="font-medium text-ink"> (optional)</span>}
        </label>
      )}
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <m.p
            key="err"
            id={`${id}-error`}
            className="mt-1.5 text-sm font-medium text-red-700"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={spring}
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const Chevron = () => (
  <ChevronDown
    aria-hidden="true"
    className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-ink"
  />
);

const isMobileViewport = () => window.matchMedia("(max-width: 767px)").matches;

export function ConsultationForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [shake, setShake] = useState(0);
  const [intakes, setIntakes] = useState<string[]>([]);
  const [aboutUni, setAboutUni] = useState<string | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const [step2Scope, animateStep2] = useAnimate<HTMLDivElement>();
  const [step1Scope, animateStep1] = useAnimate<HTMLDivElement>();

  const {
    register,
    handleSubmit,
    control,
    trigger,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<Lead>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      qualification: "fsc",
      level: "",
      intake: "",
      message: "",
      consent: false,
      nc_trap_x7: "",
    },
  });

  // Computed on the client so prerendered HTML never shows stale intakes.
  useEffect(() => setIntakes(nextIntakes(3)), []);

  // "Ask about this university" on a university card.
  useEffect(
    () =>
      prefill.subscribe((uni) => {
        setAboutUni(uni);
        setValue("message", `I'd like to know more about ${uni}: programs, fees and intakes.`);
        setShowMessage(true);
        setStep(1);
        document.getElementById("consultation")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        window.setTimeout(() => document.getElementById("cf-name")?.focus({ preventScroll: true }), 450);
      }),
    [setValue],
  );

  const slideIn = (which: 1 | 2) => {
    if (prefersReducedMotion()) return;
    const el = which === 2 ? step2Scope.current : step1Scope.current;
    const animateFn = which === 2 ? animateStep2 : animateStep1;
    const from = which === 2 ? 16 : -16;
    if (el) animateFn(el, { opacity: [0, 1], transform: [`translateX(${from}px)`, "translateX(0)"] }, { duration: 0.25, ease: [0.16, 1, 0.3, 1] });
  };

  // Bring the top of the card (title + progress) into view below the fixed navbar when the step changes.
  const scrollFormToTop = () => {
    const card = document.getElementById("consultation");
    if (!card) return;
    const navOffset = 84;
    const top = card.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(top, 0), behavior: scrollBehavior() });
  };

  const goNext = async () => {
    const ok = await trigger(["name", "phone"], { shouldFocus: true });
    if (!ok) {
      setShake((s) => s + 1);
      return;
    }
    setStep(2);
    requestAnimationFrame(() => {
      slideIn(2);
      scrollFormToTop();
      document.getElementById("cf-city")?.focus({ preventScroll: true });
    });
  };

  const goBack = () => {
    setStep(1);
    requestAnimationFrame(() => {
      slideIn(1);
      scrollFormToTop();
      document.getElementById("cf-name")?.focus({ preventScroll: true });
    });
  };

  const onValid = async (data: Lead) => {
    if (data.nc_trap_x7) {
      setStatus("success"); // bot filled the honeypot: pretend it worked
      return;
    }
    setStatus("loading");
    try {
      await submitLead({
        name: data.name.trim(),
        whatsapp: normalizePhone(data.phone),
        city: data.city,
        qualification: labelOf(QUALIFICATIONS, data.qualification),
        programLevel: labelOf(programLevelOptions, data.level),
        intake: data.intake,
        message: data.message.trim(),
        university: aboutUni ?? "",
        consentWhatsApp: "yes",
        page: window.location.href,
        submittedAt: new Date().toISOString(),
      });
      setStatus("success");
      track("generate_lead", { program_level: data.level, city: data.city });
    } catch (err) {
      console.error("[NextCampus] Could not send the consultation form:", err);
      setStatus("error");
    }
  };

  const onInvalid = (errs: FieldErrors<Lead>) => {
    setShake((s) => s + 1);
    if (errs.name || errs.phone) setStep(1);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (step === 1 && isMobileViewport()) {
      e.preventDefault();
      void goNext();
      return;
    }
    void handleSubmit(onValid, onInvalid)(e);
  };

  const sendOnWhatsApp = () => {
    const v = getValues();
    const lines = ["Hi NextCampus! I'd like a free consultation about studying in Malaysia.", ""];
    const add = (k: string, val?: string) => val && val.trim() && lines.push(`${k}: ${val.trim()}`);
    add("Name", v.name);
    add("WhatsApp", v.phone);
    add("City", v.city);
    add("Last qualification", v.qualification && labelOf(QUALIFICATIONS, v.qualification));
    add("Program level", v.level && labelOf(programLevelOptions, v.level));
    add("Preferred intake", v.intake);
    add("University", aboutUni ?? "");
    add("Message", v.message);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    track("contact_whatsapp", { location: "hero_form" });
  };

  const aria = (name: keyof Lead) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
  });

  const submitLabel = {
    // Shorter on narrow phones, where the button shares the row with the Back button.
    idle: (
      <>
        <span className="min-[440px]:hidden">Send my details</span>
        <span className="hidden min-[440px]:inline">Get my free consultation</span>
      </>
    ),
    loading: "Sending…",
    success: "We'll WhatsApp you soon!",
    error: "Try again",
  }[status];

  const done = status === "success";

  return (
    <div
      id="consultation"
      className="scroll-mt-24 rounded-[1.75rem] bg-white p-5 text-ink shadow-lift ring-1 ring-white/20 sm:p-6"
    >
      <div className="mb-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-navy">Get your free consultation</h2>
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-teal/10 px-2.5 py-1 text-xs font-bold text-teal-dark sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" aria-hidden="true" />
            100% free
          </span>
        </div>
        <p className="mt-1 text-sm">Tell us a little about you and we'll reply on WhatsApp.</p>
        {aboutUni && (
          <p className="mt-3 inline-flex max-w-full items-center gap-1 rounded-full bg-teal/10 py-1 pr-1 pl-3 text-sm font-bold text-teal-dark">
            <span className="truncate">Asking about: {aboutUni}</span>
            <button
              type="button"
              onClick={() => {
                setAboutUni(null);
                setValue("message", "");
              }}
              aria-label="Clear selected university"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full hover:bg-teal/15"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </p>
        )}
      </div>

      {/* Mobile-only progress (2 steps) */}
      <div className="mb-5 md:hidden">
        <div className="flex items-center justify-between text-xs font-bold text-navy">
          <span>Step {step} of 2</span>
          <span className="text-ink">{step === 1 ? "Your contact" : "Your study plans"}</span>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-label="Form progress"
          aria-valuemin={1}
          aria-valuemax={2}
          aria-valuenow={step}
        >
          <m.div
            className="h-full origin-left rounded-full bg-teal"
            initial={false}
            animate={{ scaleX: step / 2 }}
            transition={spring}
          />
        </div>
      </div>

      <form noValidate onSubmit={onSubmit}>
        {/* Honeypot: hidden from people and assistive tech */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px opacity-0"
          {...register("nc_trap_x7")}
        />

        {/* STEP 1: name + WhatsApp (always visible on md+) */}
        <div ref={step1Scope} className={step === 1 ? "" : "hidden md:block"}>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-3.5">
            <Field id="cf-name" label="Full name" error={errors.name?.message} shake={shake}>
              <input
                id="cf-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={inputCls(!!errors.name)}
                {...aria("name")}
                {...register("name")}
              />
            </Field>
            <Field id="cf-phone" label="WhatsApp number" error={errors.phone?.message} shake={shake}>
              <input
                id="cf-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0300 1234567"
                className={inputCls(!!errors.phone)}
                {...aria("phone")}
                {...register("phone")}
              />
            </Field>
          </div>
          <PressButton variant="navy" size="lg" className="mt-5 w-full md:hidden" onClick={() => void goNext()}>
            Next: your study plans
          </PressButton>
        </div>

        {/* STEP 2: details (always visible on md+) */}
        <div ref={step2Scope} className={step === 2 ? "space-y-4" : "hidden md:mt-3.5 md:block md:space-y-3.5"}>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-3.5">
            <Field id="cf-city" label="City" error={errors.city?.message} shake={shake}>
              <div className="relative">
                <select id="cf-city" className={`${inputCls(!!errors.city)} appearance-none pr-10`} {...aria("city")} {...register("city")}>
                  <option value="" disabled>
                    Select your city
                  </option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <Chevron />
              </div>
            </Field>
            <Field id="cf-intake" label="Preferred intake" error={errors.intake?.message} shake={shake}>
              <div className="relative">
                <select
                  id="cf-intake"
                  className={`${inputCls(!!errors.intake)} appearance-none pr-10`}
                  {...aria("intake")}
                  {...register("intake")}
                >
                  <option value="" disabled>
                    Select intake
                  </option>
                  {intakes.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <Chevron />
              </div>
            </Field>
          </div>

          <div>
            <p id="cf-qual-label" className="mb-1.5 block text-sm font-bold text-navy">
              Last qualification
            </p>
            <Controller
              name="qualification"
              control={control}
              render={({ field }) => (
                <AnimatedTabs
                  mode="radio"
                  variant="chips"
                  idPrefix="cf-qual"
                  ariaLabelledBy="cf-qual-label"
                  items={QUALIFICATIONS}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          <Field id="cf-level" label="Interested program level" error={errors.level?.message} shake={shake}>
            <div className="relative">
              <select id="cf-level" className={`${inputCls(!!errors.level)} appearance-none pr-10`} {...aria("level")} {...register("level")}>
                <option value="" disabled>
                  Select program level
                </option>
                {programLevelOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
          </Field>

          {showMessage ? (
            <Field id="cf-message" label="Message" optional error={errors.message?.message} shake={shake}>
              <textarea
                id="cf-message"
                rows={3}
                placeholder="Anything we should know? e.g. budget, preferred city or course"
                className={`${inputCls(!!errors.message)} resize-y py-3`}
                {...aria("message")}
                {...register("message")}
              />
            </Field>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowMessage(true);
                requestAnimationFrame(() => document.getElementById("cf-message")?.focus());
              }}
              className="-my-1 min-h-11 rounded-lg text-sm font-bold text-teal-dark underline-offset-4 hover:underline"
            >
              + Add a message (optional)
            </button>
          )}

          <Field id="cf-consent" label={null} error={errors.consent?.message} shake={shake}>
            <label htmlFor="cf-consent-input" className="-mt-1.5 flex min-h-11 cursor-pointer items-center gap-3">
              <input
                id="cf-consent-input"
                type="checkbox"
                className="h-5 w-5 shrink-0 cursor-pointer accent-teal"
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? "cf-consent-error" : undefined}
                {...register("consent")}
              />
              <span className="text-sm text-navy">
                I agree to be contacted on WhatsApp and to the{" "}
                <a href="/privacy" className="font-bold text-teal-dark underline underline-offset-2">
                  privacy policy
                </a>
                .
              </span>
            </label>
          </Field>

          <div className="flex gap-3">
            <PressButton variant="outline" size="lg" className="px-4 md:hidden" onClick={goBack} aria-label="Back to step 1">
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </PressButton>
            <PressButton
              type={done ? "button" : "submit"}
              variant={done ? "teal" : "primary"}
              size="lg"
              className="min-w-0 flex-1"
              disabled={status === "loading"}
              aria-disabled={done || undefined}
            >
              <span>{submitLabel}</span>
              {status === "loading" ? (
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : (
                <MorphIcon paths={ICONS.arrowCheck} active={done} size={20} strokeWidth={2.5} />
              )}
            </PressButton>
          </div>

          <p className="sr-only" aria-live="polite">
            {status === "loading" && "Sending your details."}
            {status === "success" && "Thank you. We'll contact you on WhatsApp soon."}
            {status === "error" && "Sorry, we couldn't send your details."}
          </p>
          {status === "error" && (
            <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-medium text-red-800">
                Sorry, we couldn't send your details just now. Your answers are saved here, so send them to us on
                WhatsApp in one tap:
              </p>
              <PressButton variant="outline" size="lg" className="mt-3 w-full !border-[#128C4B]/30" onClick={sendOnWhatsApp}>
                <WhatsAppIcon className="h-5 w-5 text-[#128C4B]" /> Send my details on WhatsApp
              </PressButton>
            </div>
          )}
          {done && (
            <p className="text-sm font-bold text-teal-dark">Thank you! A NextCampus advisor will message you on WhatsApp.</p>
          )}
        </div>
      </form>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 border-t border-navy/10 pt-4 text-sm">
        Prefer chatting?
        <button
          type="button"
          onClick={sendOnWhatsApp}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 font-bold text-[#128C4B] underline-offset-4 hover:underline"
        >
          <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
        </button>
      </p>
    </div>
  );
}

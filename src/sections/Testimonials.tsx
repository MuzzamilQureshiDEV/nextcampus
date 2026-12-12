import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PressButton } from "../components/ui/PressButton";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { testimonials } from "../data/content";
import { scrollBehavior } from "../lib/motion";

/** Native scroll-snap slider: swipe on mobile, buttons / dots / arrow keys everywhere. No autoplay. */
export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const n = testimonials.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const card = el.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth + 20 : el.clientWidth;
      setIndex(Math.min(n - 1, Math.round(el.scrollLeft / step)));
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: scrollBehavior() });
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="testimonials-title"
            align="left"
            eyebrow="Student stories"
            title="Hear it from our students"
          />
          <div className="flex gap-2">
            <PressButton variant="outline" className="w-11 !px-0" aria-label="Previous testimonial" disabled={!canPrev} onClick={() => goTo(Math.max(0, index - 1))}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </PressButton>
            <PressButton variant="outline" className="w-11 !px-0" aria-label="Next testimonial" disabled={!canNext} onClick={() => goTo(Math.min(n - 1, index + 1))}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </PressButton>
          </div>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="Student testimonials" className="mt-10">
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Testimonials, scroll horizontally"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") goTo(Math.min(n - 1, index + 1));
              if (e.key === "ArrowLeft") goTo(Math.max(0, index - 1));
            }}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0"
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                className="w-[85%] shrink-0 snap-start rounded-3xl bg-white p-6 shadow-soft sm:w-[calc(50%-10px)] sm:p-8 lg:w-[calc(33.333%-14px)]"
              >
                <Quote className="h-8 w-8 text-teal" aria-hidden="true" />
                <blockquote className="mt-4 text-lg leading-relaxed text-navy">{t.quote}</blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy/5 font-extrabold text-navy" aria-hidden="true">
                    ?
                  </span>
                  <div>
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-sm">{t.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-1 sm:hidden">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
                className="grid h-11 w-11 place-items-center"
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-navy" : "w-2 bg-navy/20"}`} />
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Testimonial {index + 1} of {n}
          </p>
        </div>
      </Container>
    </section>
  );
}

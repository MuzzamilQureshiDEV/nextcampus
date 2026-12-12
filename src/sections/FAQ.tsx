import { useEffect, useState } from "react";
import { ICONS, MorphIcon } from "../components/ui/MorphIcon";
import { Container, SectionHeading } from "../components/ui/SectionHeading";
import { faqs } from "../data/content";

type Props = {
  items?: { q: string; a: string }[];
  id?: string;
  eyebrow?: string;
  title?: string;
  className?: string;
};

export default function FAQ({
  items = faqs,
  id = "faq",
  eyebrow = "FAQ",
  title = "Questions students ask us",
  className = "bg-white",
}: Props) {
  const [open, setOpen] = useState<number | null>(0);

  // FAQPage structured data for rich results, generated from the same content.
  useEffect(() => {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
    document.head.appendChild(s);
    return () => s.remove();
  }, [items]);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <Container className="max-w-3xl">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        <div className="mt-10 border-t border-navy/10">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-navy/10">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-bold text-navy sm:text-lg"
                  >
                    <span>{f.q}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        isOpen ? "bg-navy text-white" : "bg-surface text-teal-dark"
                      }`}
                    >
                      <MorphIcon paths={ICONS.plusMinus} active={isOpen} size={18} strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${i}`}
                  role="region"
                  aria-labelledby={`${id}-q-${i}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 pb-5 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
